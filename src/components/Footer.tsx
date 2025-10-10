import { useCallback, useEffect, useRef, useState } from 'react';
import { DamcoLogo } from '../assets/img';
import InputV1 from './Input/Input';
import { useDispatch, useSelector } from 'react-redux';
import { ADD_QUERY, TOGGLE_RESPONSE_LOADING } from '../constants/StoreConstants';
import { Query } from '../pages/Chatbot';
import { getCurrentDateTimeString } from '../utils/convertToPythonDate';
import { emitWithConnectionCheck, reconnectSocket, addSocketListener, removeSocketListener } from '../socket';
import { MESSAGE } from '../constants/SocketConstants';
import { v4 as uuidv4 } from 'uuid';
import { handleAskQuery } from '../store/action-creators/chatAction';
import { useLocation, useParams } from 'react-router-dom';
import { RootState } from '../store/store';
import { log } from 'node:console';

const Footer = () => {
  const {
    selectedConversationId,
    chatResponseLoading,
    isChatEnded,
    // chatQueries: queries,
  } = useSelector((s: any) => s?.chat);
  const [query, setQuery] = useState('');
  const dispatch = useDispatch();
  const token = localStorage.getItem('token');
  let fetchRoles: any = {};
  let username = 'unknown_user';

  // try {
  //   if (token) {
  //     const base64Url = token.split('.')[1];
  //     const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  //     // fetchRoles = JSON.parse(atob(base64));
  //     username = fetchRoles.sub || 'unknown_user'; // Use 'sub' field from token as username
  //   }
  // } catch (err) {
  //   console.warn('Invalid token or decoding error:', err);
  // }

  const selectedLabel = useSelector((state: RootState) => state.llm);
  const selectedLLMs = useSelector((state: RootState) => state.llm.llms);
  const llmsArray = Array.isArray(selectedLLMs) ? selectedLLMs : [];

  const selectedModel =
    llmsArray.find((llm: any) => llm.label === selectedLabel.selectedModel)?.model ?? 'gemini-2.5-pro-preview-03-25';

  const { chat_id } = useParams();
  const effectiveChatId = chat_id === 'new' ? null : selectedConversationId || chat_id;

  const location = useLocation();

  const handleQueryChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    const _query = e.target.value;
    setQuery(_query);
  };

  useEffect(() => {
    setQuery('');
  }, [chat_id]);

  useEffect(() => {
    const initializeSocket = async () => {
      try {
        await reconnectSocket();
      } catch (error) {
        console.error('Failed to initialize socket:', error);
      }
    };

    initializeSocket();
  }, []);

  const handleSubmitQuery = useCallback(
    async (_query: string) => {
      if (!_query.trim()) return;

      const chatId = chat_id || null;
      const currentTime = getCurrentDateTimeString();

      const userQuery: Query = {
        id: uuidv4(),
        content: _query,
        created_at: currentTime,
        recipient: 'bot',
        sender: 'user',
        session_id: effectiveChatId,
        type: '',
        updated_at: currentTime,
        username: username, // Use username from token
        query: _query,
        response: '',
        chat_id: effectiveChatId || null,
      };

      dispatch({ type: ADD_QUERY, payload: userQuery });
      // Fix: Use correct action type
      dispatch({ type: TOGGLE_RESPONSE_LOADING, payload: true });

      const data = {
        user_id: 'admin_user', // Use username from token
        llm: 'gpt-4.1',
        question: _query,
        chat_id: effectiveChatId,
      };

      try {
        // Use the improved emit function with proper error handling
        await emitWithConnectionCheck('question', data);
        console.log("question gng ------------",data);
        
        await emitWithConnectionCheck(MESSAGE, { message: _query, chatId: chatId || uuidv4() });

        setQuery('');
      } catch (error) {
        dispatch({ type: TOGGLE_RESPONSE_LOADING, payload: false });
      }
    },
    [dispatch, effectiveChatId, selectedModel, username, selectedConversationId, chat_id]
  );

  useEffect(() => {
    const handleBotResponse = (data: any) => {

      console.log("response from bot 🕵️‍♀️",data);
      
      if (selectedConversationId || chat_id) {
        (dispatch as any)(handleAskQuery(data));
      } else {
        console.log('chat_id not defined yet. Skipping handleAskQuery.');
      }
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    };

    // Use the safe listener functions
    addSocketListener('response', handleBotResponse);

    return () => {
      removeSocketListener('response', handleBotResponse);
    };
  }, [chat_id, selectedConversationId, dispatch]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    const _query = e.currentTarget.value;
    if (!_query) return;
    if (e.key === 'Enter' && _query.trim()) {
      e.preventDefault();
      handleSubmitQuery(_query);
    }
  };

  useEffect(() => {
    // Focus input when it's a new chat (either from navigation or page reload)
    if ((location.state?.focusInput || chat_id === 'new') && inputRef.current) {
      inputRef.current.focus();
    }
  }, [location.state, chat_id]);

  const isChatPath = location.pathname.startsWith('/chat/') || location.pathname === '/chat';
  const isNewChat = chat_id === 'new';
  const hasActiveChat = selectedConversationId && selectedConversationId.length > 0;
  const ischatMainScreen = location.pathname === '/';

  const inputRef = useRef<HTMLInputElement | null>(null);


  
  return (
    <div className='p-16 flex flex-col gap-10 bg-[#FFF5F5] shadow-footerShadow'>
      {isChatPath && (hasActiveChat || isNewChat) && (
        <div className='flex gap-16'>
          <InputV1
            ref={inputRef}
            type='queryInput'
            onKeyDown={handleKeyDown}
            value={query}
            onChange={handleQueryChange}
            placeholder='Type your query here'
            className='h-[46px]  border-none'
            disabled={chatResponseLoading || isChatEnded}
            handleSubmitQuery={handleSubmitQuery}
          />
        </div>
      )}

      <div className='flex justify-between items-end'>
        {!ischatMainScreen && (
          <div className='flex gap-6 items-end'>
            <div className='text-center text-12 text-footerText mt-4'>
              Copyright © {new Date().getFullYear()}{' '}
              <a
                href='https://www.damcogroup.com/'
                target='_blank'
                rel='noopener noreferrer'
                className='text-blue-500 hover:underline'
              >
                Damco Solutions
              </a>
              . All rights reserved.
            </div>
          </div>
        )}
        {ischatMainScreen ? (
          <div className='flex flex-row items-center justify-center w-full gap-x-2.5'>
            <h1 className='text-[14px] font-bold text-gray-500 whitespace-nowrap flex items-center'>Powered by</h1>
            <img src={DamcoLogo} alt='damco_logo' className='h-[20px] object-contain mt-[-3px]' />
          </div>
        ) : (
          <div className='flex gap-2 items-end'>
            <h1 className='text-xs font-normal text-footerText'>Powered by</h1>
            <img src={DamcoLogo} alt='damco_logo' />
          </div>
        )}
      </div>
    </div>
  );
};

export default Footer;
