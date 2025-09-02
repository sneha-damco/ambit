import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom'; 
import { bindActionCreators } from 'redux';
import { actionCreators } from '../../store';
import { showErrorToast, showSuccessToast } from '../../store/action-creators';
import { Avatar } from '@mui/material';
import { extractTimeUTC } from '../../utils/extractTime';
import { QueryType } from '../../pages/Chatbot/constants';
import parse from 'html-react-parser';
import { BotImg, ChatLoaderGif } from '../../assets/img';
import InputV1 from '../../components/Input/Input';
import EditLLMIcon from '../../assets/svg/EditLLMIcon';
import Button from '../../components/Button';
import useSearchFields from '../../hooks/useSearchFields';
import PersonIcon from '../../assets/svg/PersonIcon';
import { RootState } from '../../store/store';
import ReactMarkdown from 'react-markdown';

export type Query = {
  _id: string;
  content: string;
  conversation_id?: string;
  created_at?: string;
  recipient?: string;
  sender: string;
  session_id?: string;
  type?: string;
  updated_at: string;
  username?: string;
  reference?: string;
};

const EditChatScreen = () => {
  const [editingMessages, setEditingMessages] = useState<{ [id: string]: string }>({});
  const { chat_id } = useParams();
  const profileImage = useSelector((state: RootState) => state.profile.profileImage);
  const navigate = useNavigate(); // Add navigation hook

  const dispatch = useDispatch();
  const { loadSelectedReviewChatAction, updateSelectedChatAction, getReviewChatsAction } = bindActionCreators(
    actionCreators,
    dispatch
  );

  const { selectedReviewChats, chatResponseLoading } = useSelector((s: any) => s?.chat);
  const { result, searchQuery, onChange } = useSearchFields({ originalArr: selectedReviewChats ?? [] });

  const textareaRefs = useRef<{ [id: string]: HTMLTextAreaElement | null }>({});

  const scrollableDivRef = useRef<any>(null);

  const handleScrollBottom = () => {
    const scrollableDiv = scrollableDivRef.current;

    if (scrollableDiv) {
      scrollableDiv.scrollTop = scrollableDiv.scrollHeight;
    }
  };

  useEffect(() => {
    handleScrollBottom();
  }, [chatResponseLoading, result]);

  useEffect(() => {
    if (chat_id) loadSelectedReviewChatAction(chat_id);
  }, [chat_id]);

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ event, fields: ['content'] });
  };

  const handleEditClick = (id: string, content: string) => {
    setEditingMessages((prev) => ({ ...prev, [id]: content }));
  };

  const mirrorRefs = useRef<{ [id: string]: HTMLDivElement | null }>({});

  const adjustTextareaHeightAndWidth = () => {
    Object.entries(textareaRefs.current).forEach(([id, textarea]) => {
      const mirror = mirrorRefs.current[id];
      if (!textarea || !mirror) return;

      mirror.textContent = editingMessages[id] + '\u200b'; // invisible char to prevent collapse

      // Match height and width
      const mirrorHeight = mirror.offsetHeight;
      const mirrorWidth = mirror.offsetWidth;

      textarea.style.height = `${mirrorHeight}px`;
      textarea.style.width = `${mirrorWidth + 10}px`; // +10px buffer
    });
  };
  useEffect(() => {
    adjustTextareaHeightAndWidth();
  }, [editingMessages]);

  useEffect(() => {
    window.addEventListener('resize', adjustTextareaHeightAndWidth);
    return () => window.removeEventListener('resize', adjustTextareaHeightAndWidth);
  }, []);

  const handleEditChange = (id: string, value: string) => {
    setEditingMessages((prev) => ({ ...prev, [id]: value }));
  };

  const handleCancelAll = () => {
    setEditingMessages({});
    navigate('/chat-review');
  };

  const handleSaveAll = async () => {
    if (!chat_id || Object.keys(editingMessages).length === 0) return;

    const updates = Object.entries(editingMessages).map(([id, content]) => ({
      query_id: id.split('-')[0],
      response: content,
    }));

    try {
      await updateSelectedChatAction(chat_id, updates);
      await loadSelectedReviewChatAction(chat_id);
      setEditingMessages({});
      dispatch(showSuccessToast('Responses updated successfully.'));

      // Navigate to chat-review page and get updated status
      navigate('/chat-review');
      await getReviewChatsAction();
    } catch (err) {
      console.error('Bulk save failed:', err);
      dispatch(showErrorToast('Failed to update responses.'));
    }
  };

  return (
    <div className='px-40 pb-10 flex flex-col gap-20 w-full h-full bg-gradient-to-b from-gray-200 to-gray-100'>
      <div className='flex flex-col gap-14 overflow-auto pr-10 pt-20 flex-grow'>
        <div className='flex flex-col gap-4'>
          <InputV1
            className='!border-searchInputBorder'
            value={searchQuery}
            onChange={handleSearch}
            type='search'
            placeholder='Search'
          />
        </div>
        <div className='border-t border-gray-400'></div>

        <div className='flex-grow flex flex-col px-20 pb-10 gap-20 overflow-hidden'>
          <div className='flex flex-col gap-14 pr-10 pl-5 pt-20 overflow-auto flex-grow ' ref={scrollableDivRef}>
            {!searchQuery && result?.length === 0 && !chatResponseLoading ? (
              <h1 className='text-14 italic text-grayText'>Fetching available queries</h1>
            ) : (
              result?.map((item: Query) => {
                console.log('item....', item);
                const userStyle = 'rounded-tr-none border-userQueryBorder bg-[#084C64] text-white';
                const botStyle = 'rounded-tl-none border-botQueryBorder bg-white';
                const isEditing = editingMessages[item._id] !== undefined;

                return (
                  <div key={item._id} className='flex flex-col gap-36'>
                    {item?.sender?.toLowerCase() === QueryType.BOT && (
                      <div className={`flex gap-8 items-start`}>
                        <img src={BotImg} alt='bot_img' className='w-8 h-8 rounded-full mt-[20px]' />
                        <div className='max-w-[80%] flex flex-col gap-4'>
                          <h1 className='text-13 font-400 text-queryTime'>{extractTimeUTC(item.updated_at)}</h1>

                          {isEditing ? (
                            <>
                              <textarea
                                ref={(el) => {
                                  textareaRefs.current[item._id] = el;
                                }}
                                value={editingMessages[item._id]}
                                onChange={(e) => {
                                  handleEditChange(item._id, e.target.value);
                                  adjustTextareaHeightAndWidth();
                                }}
                                className='text-14 font-400 p-14 resize-none overflow-hidden w-auto bg-white border-1 rounded-8 whitespace-pre-wrap break-words'
                                style={{
                                  fontFamily: 'inherit',
                                  fontSize: '14px',
                                  fontWeight: 400,
                                  lineHeight: '1.5',
                                }}
                              />
                              <div
                                ref={(el) => {
                                  mirrorRefs.current[item._id] = el;
                                }}
                                className='invisible absolute whitespace-pre-wrap break-words text-14 font-400 leading-[1.5] px-[14px] py-[14px]'
                                style={{
                                  position: 'absolute',
                                  visibility: 'hidden',
                                  whiteSpace: 'pre-wrap',
                                  wordBreak: 'break-word',
                                  fontSize: '14px',
                                  fontWeight: 400,
                                  lineHeight: '1.5',
                                  fontFamily: 'inherit',
                                  width: 'fit-content',
                                  maxWidth: '70%',
                                }}
                              >
                                {editingMessages[item._id]}&#8203;
                              </div>
                            </>
                          ) : (
                            <h1 className={`rounded-8 border-1 p-14 text-14 font-400 ${botStyle}`}>
                              <div className='prose max-w-none'>
                                <ReactMarkdown>{item?.content || ''}</ReactMarkdown>
                              </div>
                            </h1>
                          )}

                          {!isEditing && (
                            <div
                              onClick={() => handleEditClick(item._id, item.content)}
                              className='cursor-pointer w-fit p-1 hover:bg-gray-200 rounded'
                            >
                              <EditLLMIcon />
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {item?.sender?.toLowerCase() === QueryType.USER && (
                      <div className='flex flex-col gap-2 items-end'>
                        <div className='flex gap-8 items-start justify-end'>
                          <div className='flex flex-col items-end'>
                            {item.created_at && (
                              <h1 className='text-13 font-500 text-queryTime'>{extractTimeUTC(item.created_at)}</h1>
                            )}
                            <div
                              className={`text-14 font-400 rounded-8 border-1 p-14 min-w-fit max-w-[80%] ${userStyle}`}
                            >
                              {parse(item.content)}
                            </div>
                          </div>
                          <Avatar
                            src={profileImage || undefined}
                            alt='user_img'
                            sx={{
                              width: 32,
                              height: 32,
                              borderRadius: '50%',
                              marginTop: '20px',
                              bgcolor: '#ffffff', // optional: white bg for contrast
                            }}
                          >
                            {!profileImage && (
                              <PersonIcon /> // gray-400 + optional size
                            )}
                          </Avatar>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}

            {chatResponseLoading && (
              <div className='flex gap-8 items-start'>
                <img src={BotImg} alt='user_img' />
                <div className='rounded-tl-none border-botQueryBorder bg-white rounded-8 border-1 p-10'>
                  <img src={ChatLoaderGif} alt='chat_loader' />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Save/Cancel buttons only if edits exist */}
      {Object.keys(editingMessages).length > 0 && (
        <div className='pt-16 mt-30 border-t border-gray-400 flex items-center justify-end space-x-4 text-14x mt-auto'>
          <Button title='Cancel' onClick={handleCancelAll} className='bg-[#004A8F] hover:bg-[#084C64] text-black' />
          <Button title='Save' onClick={handleSaveAll} className='bg-[#004A8F] hover:bg-[#084C64] text-white' />
        </div>
      )}
    </div>
  );
};

export default EditChatScreen;
