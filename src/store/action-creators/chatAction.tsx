import { bindActionCreators, Dispatch } from 'redux';
import {
  deleteChat,
  getAllReviewChats,
  handleGetChatQueries,
  handleGetChats,
  loadSelectedReviewChat,
  updateSelectedChat,
} from '../APICalls';
import {
  ADD_RESPONSE,
  DELETE_CHAT,
  GET_ALL_REVIEW_CHATS,
  TOGGLE_CHAT_QUERIES_LOADING,
  TOGGLE_SIDEBAR_CHATS_LOADING,
  UPDATE_REVIEW_CHAT,
  RESET_CHAT_QUERIES,
} from '../../constants/StoreConstants';
import { addToast } from './statusAction';
import { actionCreators } from '..';
import { v4 as uuidv4 } from 'uuid';
import { Query } from '../../pages/Chatbot';


interface PendingQuery {
  query: Query;
  timestamp: number;
  chatId: string;
}
const chatQueriesCache = new Map<string, any>();

const loadingChats = new Set<string>();


export const handleSetChats: any = () => {
  return async (dispatch: Dispatch) => {
    dispatch({ type: TOGGLE_SIDEBAR_CHATS_LOADING, payload: true });
    await handleGetChats(dispatch);
  };
};


export const updateChatQueriesCache = (chatId: string, queries: any[]) => {
  if (chatId && queries) {
    chatQueriesCache.set(chatId, queries);
    console.log('🔄 Updated cache for chat:', chatId);
  }
};

export const clearChatQueriesCache = () => {
  chatQueriesCache.clear();
  console.log('🗑️ Cleared chat queries cache');
};


export const clearChatQueriesCacheForChat = (chatId: string) => {
  chatQueriesCache.delete(chatId);
  console.log('️ Cleared cache for chat:', chatId);
};

export const handleAskQuery = (response: any) => {
  return (dispatch: Dispatch, getState: any) => {
    console.log("response in handleAskQuery", response);

    const activeChatId = getState().chat.activeChatId;

    const chat_id = response?.chat_id || activeChatId;

    const formattedResponse = {
      id: response?.id || uuidv4(),
      content: response?.content || response?.response || 'No content',
      sender: 'bot',
      created_at: response?.created_at || new Date().toISOString(),
      updated_at: response?.updated_at || new Date().toISOString(),
      conversation_id: response?.chat_id, // Set conversation_id correctly
      chat_id: chat_id, // Ensure chat_id is always set
      reference: response?.reference || '',
    };

    console.log("formatted response", formattedResponse);

    dispatch({
      type: ADD_RESPONSE,
      payload: formattedResponse,
    });

    dispatch(handleSetChats());
  };
};

export const handleDeleteChat = (conversationId: string) => {
  return async (dispatch: Dispatch, getState: any) => {
    dispatch({ type: TOGGLE_CHAT_QUERIES_LOADING, payload: true });

    const success = await deleteChat(dispatch, conversationId);

    if (success) {

      clearChatQueriesCacheForChat(conversationId);

      dispatch({ type: DELETE_CHAT, payload: conversationId });

      const state = getState();
      const { sidebarChats, selectedConversationId } = state.chat;


      const currentPath = window.location.pathname;

      if (sidebarChats.length === 0) {

        window.history.pushState(null, '', '/');

        dispatch({ type: RESET_CHAT_QUERIES });
      } else if (currentPath === '/') {

        dispatch({ type: RESET_CHAT_QUERIES });
      } else if (selectedConversationId && selectedConversationId !== conversationId) {

        window.history.pushState(null, '', `/chat/${selectedConversationId}`);

        dispatch(handleSetChatQueries(selectedConversationId) as any);
      } else if (sidebarChats.length > 0) {

        const firstChatId = sidebarChats[0]._id;
        window.history.pushState(null, '', `/chat/${firstChatId}`);

        dispatch(handleSetChatQueries(firstChatId) as any);
      }
    }

    dispatch({ type: TOGGLE_CHAT_QUERIES_LOADING, payload: false });
  };
};

export const getReviewChatsAction = () => {
  return async (dispatch: any) => {
    try {
      const getReviewChatsActionData = await getAllReviewChats(); // corrected
      console.log('data in getReviewChatsAction', getReviewChatsActionData);

      dispatch({
        type: GET_ALL_REVIEW_CHATS,
        payload: getReviewChatsActionData,
      });
    } catch (err: any) {
      const msg = err?.response?.data?.error ?? 'Unable to fetch getReviewChatsAction';
      dispatch(
        addToast({
          severity: 'error',
          msg,
        })
      );
    }
  };
};

export const loadSelectedReviewChatAction = (chat_id: string) => {
  return async (dispatch: any) => {
    const { toggleLoadingState } = bindActionCreators(actionCreators, dispatch);

    try {
      toggleLoadingState(false); // Start loading (your logic inverts the value)

      // Optional: Clear old chat first to prevent brief flash
      dispatch({ type: 'CLEAR_SELECTED_REVIEW_CHAT' });

      const chatData = await loadSelectedReviewChat(chat_id);

      const mappedData = chatData.flatMap((msg: any) => [
        {
          _id: `${msg.id}-user`,
          created_at: msg.created_at,
          content: msg.query,
          sender: 'user',
          updated_at: msg.updated_at,
        },
        {
          _id: `${msg.id}-bot`,
          content: msg.response,
          created_at: msg.created_at,
          sender: 'bot',
          reference: msg.reference,
          updated_at: msg.updated_at,
        },
      ]);

      dispatch({
        type: 'LOAD_SELECTED_REVIEW_CHAT',
        payload: mappedData,
      });

      toggleLoadingState(true); // Finish loading
    } catch (err: any) {
      toggleLoadingState(true); // Also finish loading on error

      dispatch(
        addToast({
          severity: 'error',
          msg: err?.response?.data?.error ?? 'Unable to fetch selected chat messages',
        })
      );
    }
  };
};

export const updateSelectedChatAction = (chat_id: string, queries_data: any[]) => {
  return async (dispatch: any) => {
    try {
      console.log('Dispatching chat update...');
      const updatedChatData = await updateSelectedChat(chat_id, queries_data);
      console.log('Updated chat data:', updatedChatData);
      dispatch({
        type: UPDATE_REVIEW_CHAT,
        payload: updatedChatData,
      });
      const msg = 'Chat updated successfully';
      dispatch(
        addToast({
          severity: 'success',
          msg,
        })
      );
      return { message: 'Chat updated successfully' };
    } catch (error) {
      console.error('Error during chat update:', error);
      throw error;
    }
  };
};

export const handleSetChatQueries = (conversationId: string | null) => {
  return async (dispatch: Dispatch) => {
    dispatch({ type: TOGGLE_CHAT_QUERIES_LOADING, payload: true });
    await handleGetChatQueries(dispatch, conversationId);
  };
};


export const handleRefreshChatQueries = (chat_id: string) => {
  return async (dispatch: Dispatch) => {
    if (!chat_id || chat_id === 'new' || chat_id === 'null') {
      console.log('🛑 Skipping refresh for new/temp chat:', chat_id);
      return;
    }


    clearChatQueriesCacheForChat(chat_id);


    loadingChats.delete(chat_id);


    dispatch(handleSetChatQueries(chat_id) as any);
  };
};


export const handlePendingQueriesOnNavigation = (newChatId: string) => {
  return (dispatch: Dispatch, getState: any) => {
    const state = getState();
    const { pendingQueries } = state.chat;

    const chatPendingQueries = Array.from(pendingQueries.values())
      .filter((pending: any) => pending.chatId === newChatId);

    if (chatPendingQueries.length > 0) {

      dispatch({ type: 'TOGGLE_CHAT_RESPONSE_LOADING', payload: true });
    }
  };
};

export const clearPendingQueriesForChat = (chatId: string) => {
  return (dispatch: Dispatch, getState: any) => {
    const state = getState();
    const { pendingQueries } = state.chat;

    const updatedPendingQueries = new Map<string, PendingQuery>(pendingQueries);
    let hasRemoved = false;


    for (const [queryId, pending] of updatedPendingQueries.entries()) {
      if (pending.chatId === chatId) {
        updatedPendingQueries.delete(queryId);
        hasRemoved = true;
      }
    }

    if (hasRemoved) {
      dispatch({
        type: 'UPDATE_PENDING_QUERIES',
        payload: updatedPendingQueries,
      });
    }
  };
};
