import { useDispatch, useSelector } from 'react-redux';
import { ChatHistoryIcon, DeleteIcon, NewChatIcon } from '../../assets/svg';
import Button from '../Button';
import { handleDeleteChat, handleSetChatQueries, handleSetChats } from '../../store/action-creators';
import { NEW_CHAT } from '../../constants/StoreConstants';
import { CircularProgress } from '@mui/material';
import { useEffect, useState } from 'react';
import { convertDateTime } from '../../utils/formatDate';
import content from '../../utils/content.json';
import type { AppDispatch } from '../../store/store'; // adjust path as needed
import { useNavigate, useParams } from 'react-router-dom';
import DeleteChatModal from '../modals/deleteChatModal/DeleteChatModal';

export type Chat = {
  _id: any;
  conversation_summary: string;
  created_at: string;
  description: string;
};

const SidebarChats = () => {
  const [hoverId, setHoverId] = useState('');
  const dispatch = useDispatch<AppDispatch>();
  const [deleteModalState, setDeleteModalState] = useState({
    isOpen: false,
    chatToDelete: null as Chat | null,
  });


  const {
    sidebarChats: chats,
    selectedConversationId,
    sidebarChatsLoading,
    chatResponseLoading,
    chatQueriesLoading,
  } = useSelector((s: any) => s?.chat);

  const disableNewChatBtn = sidebarChatsLoading || chatResponseLoading || chatQueriesLoading;

  const navigate = useNavigate();

  useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) {
        // Page was not loaded from bfcache; it's a fresh load
        if (window.location.pathname === '/') {
          dispatch({ type: 'RESET_CHAT_QUERIES' });
          navigate('/', { replace: true });
        }
      }
    };

    window.addEventListener('pageshow', handlePageShow);

    return () => {
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, [dispatch, navigate]);

  const { chat_id } = useParams();
  useEffect(() => {
    // Only redirect if currently on `/chat/null` AND chat_id is now valid
    if (chat_id === 'new' && selectedConversationId && selectedConversationId !== 'null') {
      navigate(`/chat/${selectedConversationId}`, { replace: true });
    }
  }, [chat_id, selectedConversationId]);

  useEffect(() => {
    if (chat_id && chat_id !== 'new' && chat_id !== 'null') {
      dispatch(handleSetChatQueries(chat_id));
    } else {
      dispatch({ type: 'NEW_CHAT' });
    }
  }, [chat_id, dispatch]);

  useEffect(() => {
    dispatch(handleSetChats()); // Dispatch action to fetch chats
  }, [dispatch]);

  const handleDeleteClick = (e: React.MouseEvent<HTMLDivElement, MouseEvent>, chat: Chat) => {
    e.stopPropagation();
    setDeleteModalState({
      isOpen: true,
      chatToDelete: chat,
    });
  };

  const handleDeleteConfirm = () => {
    if (deleteModalState.chatToDelete) {
      const chat = deleteModalState.chatToDelete;

      if (chat?._id) {
        // Call API only if chat ID exists
        dispatch(handleDeleteChat(chat._id));
      } else {
        // Just remove the new chat locally from Redux
        dispatch({ type: 'DELETE_TEMP_CHAT' });
      }
    }

    setDeleteModalState({
      isOpen: false,
      chatToDelete: null,
    });
  };

  const handleDeleteCancel = () => {
    setDeleteModalState({
      isOpen: false,
      chatToDelete: null,
    });
  };

  return (
    <div className='p-16 flex flex-col gap-10 shadow-sidebarChatsShadow border-l-1 border-themeBorder min-w-[320px] z-10'>
      <div className='flex flex-col gap-30'>
        <div className='flex flex-col gap-4'>
          <h1 className='text-20 font-600'>GRADELINK ASSIST</h1>
          <span className='text-[9px] leading-[1px] tracking-tighter'>{content?.navbar_subtitle}</span>
        </div>

        <Button
          title='New Chat'
          onClick={() => {
            dispatch({ type: NEW_CHAT });
            // dispatch(handleSetChatQueries(null));
            navigate('/chat/new', { state: { focusInput: true } }); // or just don't navigate with ID yet
          }}
          startIcon={NewChatIcon}
          className='!justify-center gap-10 text-white bg-[#4873C7] hover:bg-[#3862A0]'
          disabled={disableNewChatBtn}
        />
      </div>

      <div className='pt-20 flex flex-col gap-14 h-full'>
        <h1 className='text-16 font-600 text-sidebarHeading'>Recent Conversations</h1>
        <div
          style={{
            height: '-webkit-fill-available',
          }}
          className='overflow-auto flex flex-col gap-14 pr-10 max-h-[72%]'
        >
          {sidebarChatsLoading ? (
            <div className='flex justify-center'>
              <CircularProgress size={25} />
            </div>
          ) : chats?.length === 0 ? (
            <h1 className='text-14 italic text-grayText'>No chat available</h1>
          ) : (
            [...chats]
              .sort((a: Chat, b: Chat) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
              .map((chat: Chat) => (
                // console.log("chitchat ++++",chat),
                <div
                  onMouseEnter={() => setHoverId(chat?._id)}
                  onMouseLeave={() => setHoverId('')}
                  key={chat?._id}
                  onClick={() => {
                    console.log('chat clicked is', chat);
                    const isNewChat = !chat?._id || chat._id === 'new';

                    if (isNewChat) {
                      dispatch(handleSetChatQueries(null));
                      navigate('/chat/new');
                      return;
                    }
                    dispatch(handleSetChatQueries(chat?._id));
                    navigate(`/chat/${chat?._id}`); // ← Navigate on click
                  }}
                  className={`relative rounded-4 rounded-bl-none border-1 border-sidebarChatBorder py-12 px-10 flex gap-10 hover:bg-sidebarChatHoverBg ${
                    selectedConversationId === chat?._id ? 'bg-blue-100 hover:bg-blue-50' : 'hover:bg-blue-50'
                  } cursor-pointer max-w-[400px]`}
                >
                  <div>
                    <ChatHistoryIcon
                      className={`${
                        selectedConversationId === chat?._id ? 'fill-queryIconFill' : 'fill-chatIconGrayFill'
                      }`}
                    />
                  </div>
                  <div className='flex flex-col gap-4'>
                    <h1 className='text-13 font-600 text-sidebarChatTitle line-clamp-2'>{chat?.description}</h1>
                    <h3 className='text-10 font-400 text-sidebarChatSubTitle'>{convertDateTime(chat?.created_at)}</h3>
                  </div>
                  {hoverId === chat?._id && (
                    <div className='z-[999] absolute right-0 top-0 h-full w-full flex justify-end'>
                      <div
                        onClick={(e: React.MouseEvent<HTMLDivElement, MouseEvent>) => handleDeleteClick(e, chat)}
                        className='h-full flex items-center hover:scale-105 cursor-pointer mr-4'
                      >
                        <DeleteIcon className='fill-queryIconFill' />
                      </div>
                    </div>
                  )}
                </div>
              ))
          )}
        </div>
      </div>
      <DeleteChatModal
        isOpen={deleteModalState.isOpen}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        chatTitle={deleteModalState.chatToDelete?.description || ''}
      />
    </div>
  );
};

export default SidebarChats;
