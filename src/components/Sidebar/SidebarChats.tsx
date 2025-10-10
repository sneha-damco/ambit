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

type ChatDate = string | { $date: string };

export type Chat = {
  _id: any;
  conversation_summary: string;
  created_at: string;
  updated_at:ChatDate;
  description: ChatDate;
};

const SidebarChats = () => {
  const [hoverId, setHoverId] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isChatSectionCollapsed, setIsChatSectionCollapsed] = useState(false);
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
    if (isDeleting) return; // Prevent multiple clicks during deletion

    setDeleteModalState({
      isOpen: true,
      chatToDelete: chat,
    });
  };

  const handleDeleteConfirm = async () => {
    if (deleteModalState.chatToDelete) {
      const chat = deleteModalState.chatToDelete;

      setIsDeleting(true);
      try {
        if (chat?._id) {
          await dispatch(handleDeleteChat(chat._id));
        } else {
          dispatch({ type: 'DELETE_TEMP_CHAT' });
        }
      } finally {
        setIsDeleting(false);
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
console.log("chat now is",chats);
const getDateValue = (date: ChatDate): string => {
  return typeof date === "string" ? date : date.$date;
};
  return (
    <div className='flex flex-col gap-10'>
      <div className='flex flex-col gap-30'>
        <div className='flex flex-col gap-4'>
          {/* <h1 className='text-20 font-600 pl-18 pt-18 '>AMBIT ASSIST</h1> */}
          <img
    src='/AMBIT-AI-Logo3.jpg'
    alt='AMBIT AI Logo'
    className='w-[180px] h-auto pl-18 pt-18' // You can adjust width/height as needed
  />
          {/* <span className='text-[9px] leading-[1px] pl-18 tracking-tighter'>{content?.navbar_subtitle}</span> */}
        </div>
        <Button
          title='New Chat'
          onClick={() => {
            dispatch({ type: NEW_CHAT });
            // dispatch(handleSetChatQueries(null));
            navigate('/chat/new', { state: { focusInput: true } }); // or just don't navigate with ID yet
          }}
          startIcon={NewChatIcon}
          className='!justify-center gap-10 text-white bg-[#f30402] hover:bg-[#f30402] !disabled:bg-[#f30402] !disabled:opacity-100 mx-12 focus:outline-none focus:ring-0'
          disabled={disableNewChatBtn}
        />
      </div>

      <div className='pt-20 flex flex-col gap-14 h-full'>
        <div className='flex items-center justify-between'>
          <h1 className='text-16 font-600 text-sidebarHeading pl-10'>Recent Conversations</h1>
          {/* Hide/show button for all screen sizes */}
          {/* <button
            onClick={() => setIsChatSectionCollapsed(!isChatSectionCollapsed)}
            className='p-1 hover:bg-gray-100 rounded transition-colors flex items-center gap-1'
            title={isChatSectionCollapsed ? 'Show conversations' : 'Hide conversations'}
          >
            <span className='text-xs text-gray-600 hidden md:inline'>
              {isChatSectionCollapsed ? 'Show' : 'Hide'}
            </span>
            <svg 
              className={`w-4 h-4 transition-transform duration-200 ${isChatSectionCollapsed ? 'rotate-180' : ''}`}
              fill='none' 
              stroke='currentColor' 
              viewBox='0 0 24 24'
            >
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 9l-7 7-7-7' />
            </svg>
          </button> */}
        </div>
        <div
          style={{
            height: 'calc(100vh - 350px)',
            minHeight: '420px',
            margin:'10px'
          }}
          className={`sidebar-conversations overflow-y-auto flex flex-col gap-14 pr-10 transition-all duration-300 ${
            isChatSectionCollapsed ? 'hidden' : 'block'
          }`}
        >
          {sidebarChatsLoading ? (
            <div className='flex justify-center'>
              <div className='animate-spin rounded-full h-10 w-10 border-b-2 border-blue-700'></div>
            </div>
          ) : chats?.length === 0 ? (
            <h1 className='text-14 italic text-grayText'>No chat available</h1>
          ) : (
            <>
              {[...chats]
                .sort(
  (a: Chat, b: Chat) =>
    new Date(getDateValue(b.updated_at)).getTime() -
      new Date(getDateValue(a.updated_at)).getTime()
)               .map((chat: Chat) => (
  <div 
                    onMouseEnter={() => setHoverId(chat?._id)}
                    onMouseLeave={() => setHoverId('')}
                    key={chat?._id}
                    onClick={() => {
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
                      <h1 className='text-13 font-600 text-sidebarChatTitle line-clamp-2'>{typeof chat.description === "string" ? chat.description : chat.description.$date}</h1>
                      <h3 className='text-10 font-400 text-sidebarChatSubTitle'>{convertDateTime(getDateValue(chat.updated_at))}</h3>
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
                ))}
              
              {/* Scroll indicator when there are many conversations */}
              {chats.length > 5 && (
                <div className='flex justify-center py-2'>
                  <div className='w-8 h-1 bg-gray-300 rounded-full'></div>
                </div>
              )}
            </>
          )}
        </div>
        
        {/* Show clickable message when conversations are collapsed */}
        {isChatSectionCollapsed && (
          <div 
            onClick={() => setIsChatSectionCollapsed(false)}
            className='flex items-center justify-center py-8 text-gray-500 text-sm border border-gray-200 rounded-lg mx-2 cursor-pointer hover:bg-gray-50 transition-colors'
            title='Click to show conversations'
          >
            <div className='flex items-center gap-2'>
              <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 9l-7 7-7-7' />
              </svg>
              <span>Conversations hidden - Click to show</span>
            </div>
          </div>
        )}
      </div>
      <DeleteChatModal
        isOpen={deleteModalState.isOpen}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        chatTitle={deleteModalState.chatToDelete ? getDateValue(deleteModalState.chatToDelete.description) : ''}
      />
    </div>
  );
};

export default SidebarChats;
