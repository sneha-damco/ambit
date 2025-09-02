import { v4 as uuidv4 } from 'uuid';
import { Chat } from '../../components/Sidebar/SidebarChats';
import {
  ADD_CHAT,
  ADD_QUERY,
  ADD_RESPONSE,
  DELETE_CHAT,
  NEW_CHAT,
  SET_CHAT_QUERIES,
  SET_SELECTED_CHAT_ID,
  SET_SIDEBAR_CHATS,
  TOGGLE_CHAT_QUERIES_LOADING,
  TOGGLE_LOADING_STATE,
  TOGGLE_RESPONSE_LOADING,
  TOGGLE_SIDEBAR_CHATS_LOADING,
  LIKE_MESSAGE_STATE,
  GET_ALL_REVIEW_CHATS,
  LOAD_SELECTED_REVIEW_CHAT,
} from '../../constants/StoreConstants';
import { Query } from '../../pages/Chatbot';
import { getCurrentDateTimeString } from '../../utils/convertToPythonDate';
import { QueryType } from '../../pages/Chatbot/constants';
 import { updateChatQueriesCache } from '../action-creators/chatAction';
//import DeleteChatModal from '../modals/deleteChatModal/DeleteChatModal';

// Add a cache to prevent duplicate API calls - move it here so reducer can access it
const chatQueriesCache = new Map<string, any>();

// Add a function to update cache when new messages are added
// const updateChatQueriesCache = (chatId: string, queries: any[]) => {
//   if (chatId && queries) {
//     chatQueriesCache.set(chatId, queries);
//     console.log('🔄 Updated cache for chat:', chatId);
//   }
// };

interface State {
  sidebarChats: Chat[];
  selectedConversationId: string;
  chatQueries: Query[];
  query: string;
  sidebarChatsLoading: boolean;
  chatQueriesLoading: boolean;
  chatResponseLoading: boolean;
  isLoading: boolean;
  isChatEnded: boolean;
  isMessageLiked: boolean;
  likedMessages: {};
  reviewChats: Chat[];
  selectedReviewChats: Chat[];
  // Add pending queries tracking
   pendingQueries: Map<string, { query: Query; timestamp: number; chatId: string }>;
  // // Add current pending query for UI display
   currentPendingQuery: Query | null;
}

const handleInitiateChat = (newConversationId: string | null) => {
  return {
    id: uuidv4(), // Changed from _id to id
    content: 'Greetings, I am Ambit AI Assistant! please ask anything about Ambit servives and offerings. I would be happy to assist you',
    query: '', // Add missing query property
    response: '', // Add missing response property
    conversation_id: newConversationId,
    created_at: getCurrentDateTimeString(),
    recipient: QueryType.USER,
    sender: QueryType.BOT,
    session_id: uuidv4(),
    type: '',
    updated_at: getCurrentDateTimeString(),
    username: '',
    chat_id: newConversationId, // Add missing chat_id property
  };
};

const initialState: State = {
  sidebarChats: [],
  selectedConversationId: '',
  chatQueries: [],
  query: '',
  sidebarChatsLoading: false,
  chatQueriesLoading: false,
  chatResponseLoading: false,
  isLoading: false,
  isChatEnded: false,
  isMessageLiked: false,
  likedMessages: {},
  reviewChats: [],
  selectedReviewChats: [],
  pendingQueries: new Map(),
  currentPendingQuery: null,
};

const reducer = (state = initialState, action: any) => {
  if (action.type === TOGGLE_LOADING_STATE) {
    return {
      ...state,
      isLoading: action?.payload,
    };
  } else if (action.type === TOGGLE_SIDEBAR_CHATS_LOADING) {
    return {
      ...state,
      sidebarChatsLoading: action?.payload,
    };
  } else if (action.type === TOGGLE_CHAT_QUERIES_LOADING) {
    return {
      ...state,
      chatQueriesLoading: action?.payload,
    };
  } else if (action.type === TOGGLE_RESPONSE_LOADING) {
    return {
      ...state,
      chatResponseLoading: action?.payload,
    };
  } else if (action.type === SET_SIDEBAR_CHATS) {
    return {
      ...state,
      sidebarChats: action?.payload,
      sidebarChatsLoading: false,
    };
  } else if (action.type === SET_CHAT_QUERIES) {
    // Only update if the chat ID is actually different to prevent unnecessary re-renders
    const newChatId = action?.payload?.chatId;
    const currentChatId = state.selectedConversationId;
    
    if (newChatId !== currentChatId) {
      // Clear any temporary queries when switching chats
      const cleanQueries = action?.payload?.queries?.filter((query: any) => 
        !query.id?.startsWith('temp_')
      ) || [];
      
      return {
        ...state,
        chatQueries: cleanQueries,
        selectedConversationId: newChatId,
        chatQueriesLoading: false,
        chatResponseLoading: false, // Reset loading state when switching chats
        currentPendingQuery: null, // Clear any pending query when switching chats
      };
    }
    
    return {
      ...state,
      chatQueries: action?.payload?.queries,
      chatQueriesLoading: false,
    };
  } else if (action.type === SET_SELECTED_CHAT_ID) {
    return {
      ...state,
      selectedConversationId: action.payload,
    };
  } else if (action.type === NEW_CHAT) {
    // Create a greeting message for new chats
    const greetingMessage = handleInitiateChat(null);
    
    // const newChat: Chat = {
    //   conversation_summary: '',
    //   description: 'New Chat',
    //   _id: '', // no ID yet, wait for backend to send it
    //   created_at: getCurrentDateTimeString(),
    // };

    return {
      ...initialState,
      sidebarChats: [ ...state.sidebarChats],
      chatQueries: [greetingMessage], // Add the greeting message
      chatResponseLoading: false,
      selectedConversationId: '', // No chat ID yet
       currentPendingQuery: null, // Clear any pending query when starting a new chat
    };
  } else if (action.type === ADD_CHAT) {
    const _chats = [...state.sidebarChats];
    // const _chats = state?.sidebarChats;
    
    // Check if chat already exists to prevent duplicates
    const existingChatIndex = _chats.findIndex(chat => chat._id === action?.payload?._id);
    
    if (existingChatIndex !== -1) {
      // Update existing chat instead of adding duplicate
      _chats[existingChatIndex] = action?.payload;
    } else {
      // Add new chat at the beginning
      _chats.unshift(action?.payload);
    }
    
    // Sort chats by creation date (most recent first) to maintain consistent order
    _chats.sort((a: Chat, b: Chat) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
    
    return {
      ...state,
      sidebarChats: _chats,
      selectedConversationId: action?.payload?._id,
    };
  } else if (action.type === DELETE_CHAT) {
    const deletedChatId = action?.payload;
    const _chats = state?.sidebarChats?.filter((chat: Chat) => chat._id !== deletedChatId);
    
    // Always select the most recent chat after deletion, regardless of which chat was deleted
    let newSelectedConversationId = '';
    let newChatQueries: any[] = [];
    
    if (_chats.length > 0) {
      // Sort chats by creation date (most recent first) to ensure we get the latest
      const sortedChats = [..._chats].sort((a: Chat, b: Chat) => 
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
      
      // Select the most recent chat
      newSelectedConversationId = sortedChats[0]._id;
      // Clear the current queries since we're switching to a new chat
      newChatQueries = [];
    } else {
      // If no chats left, clear everything to show bot image
      newSelectedConversationId = '';
      newChatQueries = []; // Don't create greeting message, let the component show bot image
    }

    return {
      ...state,
      sidebarChats: _chats,
      selectedConversationId: newSelectedConversationId,
      chatQueries: newChatQueries,
       currentPendingQuery: null, // Clear any pending query when deleting a chat
    };
  } else if (action.type === ADD_QUERY) {
    const selectedChat = state.sidebarChats.find((chat: Chat) => chat._id === state.selectedConversationId);

    if (selectedChat && selectedChat._id?.length > 24) {
      selectedChat.description = action.payload.content;
    }

    const updatedQuery = {
      ...action.payload,
      _id: `temp_${action.payload.id}`, // Use temp ID for immediate display
      chat_id: state.selectedConversationId || null,
      conversation_id: state.selectedConversationId || null,
    };
    const newChatQueries = [...state.chatQueries, updatedQuery];

    // Add to pending queries for tracking
     const pendingQueries = new Map(state.pendingQueries);
    const queryId = action.payload.id;
    pendingQueries.set(queryId, {
      query: updatedQuery,
      timestamp: Date.now(),
      chatId: state.selectedConversationId || 'new',
    });
if (state.selectedConversationId) {
      updateChatQueriesCache(state.selectedConversationId, newChatQueries);
    }
    // Add the query to chatQueries immediately for UI display
    // const updatedChatQueries = [...state.chatQueries, updatedQuery];

    return {
      ...state,
      chatQueries: newChatQueries,
      chatResponseLoading: true,
      pendingQueries,
      currentPendingQuery: null, // Clear since we're adding to chatQueries
    };
  } else if (action.type === ADD_RESPONSE) {
    const _state = structuredClone(state);
    const response = action.payload;
    const chatId = response.chat_id || response.conversation_id;
    const queryId = response.query_id;

    console.log("=== ADD_RESPONSE START ===");
    console.log("response:", response);
    console.log("chatId:", chatId);
    console.log("selectedConversationId:", _state.selectedConversationId);
    console.log("current chatQueries length:", _state.chatQueries?.length);

    // Remove from pending queries if this response matches a pending query
     const pendingQueries = new Map(_state.pendingQueries);
    let pendingQuery = null;
    if (queryId && pendingQueries.has(queryId)) {
      pendingQuery = pendingQueries.get(queryId);
      pendingQueries.delete(queryId);
    }

    // More permissive chat ID matching - if no selectedConversationId, accept any response
    // If there is a selectedConversationId, try to match it
    const isCurrentChat = !_state.selectedConversationId || 
                         chatId === _state.selectedConversationId || 
                         chatId === _state.selectedConversationId?.toString() ||
                         _state.selectedConversationId === chatId?.toString() ||
                         (chatId && _state.selectedConversationId && 
                          chatId.includes(_state.selectedConversationId)) ||
                         (_state.selectedConversationId && chatId && 
                          _state.selectedConversationId.includes(chatId));
    
                          console.log("isCurrentChat:", isCurrentChat);
    
    if (isCurrentChat) {
     // Find the temporary query in chatQueries and update it
      const updatedChatQueries = _state.chatQueries.map(query => {
        if (query.id === queryId || query.id === `temp_${queryId}`) {
          // Update the temporary query with proper IDs
          return {
            ...query,
            _id: `${chatId}_query_${Date.now()}`,
            chat_id: chatId,
            conversation_id: chatId,
          };
        }
        return query;
      });

      // Add the response
      const finalResponse = {
        ...response,
        _id: `${chatId}_response_${Date.now() + 2}`,
        chat_id: chatId,
        conversation_id: chatId,
        created_at: getCurrentDateTimeString()
      };

      const finalChatQueries = [...updatedChatQueries, finalResponse];

      console.log("Adding response to chatQueries. New length:", finalChatQueries.length);
      console.log("=== ADD_RESPONSE END ===");
 if (chatId) {
      updateChatQueriesCache(chatId, finalChatQueries);
    }
      return {
        ..._state,
        chatQueries: finalChatQueries,
        chatResponseLoading: false,
        isChatEnded: response?.is_chat_end || false,
        pendingQueries,
        currentPendingQuery: null,
        selectedConversationId: chatId,
      };
    }
     else  {
      console.log("Response not for current chat, skipping");
      console.log("=== ADD_RESPONSE END ===");
      // Response is for a different chat - don't modify current chatQueries
      return {
        ..._state,
        pendingQueries,
        currentPendingQuery: null,
      };
    }
  } else if (action.type === LIKE_MESSAGE_STATE) {
    return {
      ...state,
      likedMessages: {
        ...state.likedMessages,
        ...action.payload,
      },
    };
  } else if (action.type === GET_ALL_REVIEW_CHATS) {
    return {
      ...state,
      reviewChats: action?.payload,
      sidebarChatsLoading: false,
    };
  } else if (action.type === LOAD_SELECTED_REVIEW_CHAT) {
    return {
      ...state,
      selectedReviewChats: action?.payload,
      sidebarChatsLoading: false,
    };
  } else if (action.type === 'RESET_CHAT_QUERIES') {
 
  return {
    ...state,
    chatQueries: [], // clear previous queries
  };
 }else if (action.type === 'CLEAR_SELECTED_REVIEW_CHAT') {
    return { ...state, selectedReviewChats: [] };
  } else if (action.type === 'CLEAR_PENDING_QUERIES') {
    return {
      ...state,
      pendingQueries: new Map(),
    };
  }else if (action.type === 'REMOVE_PENDING_QUERY') {
    const pendingQueries = new Map(state.pendingQueries);
    pendingQueries.delete(action.payload);
    return {
      ...state,
      pendingQueries,
    };
   } 
  else if (action.type === 'UPDATE_PENDING_QUERIES') {
    return {
      ...state,
      pendingQueries: action.payload,
    };
  } else if (action.type === 'CLEAR_CURRENT_PENDING_QUERY') {
    return {
      ...state,
      currentPendingQuery: null,
    };
  } else {
    return state;
  }
};

export default reducer;
