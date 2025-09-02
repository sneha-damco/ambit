import {
  FETCH_LLM_MODEL_LIST,
  LIKE_MESSAGE_STATE,
  LOAD_LLM_LIST,
  SET_CHAT_QUERIES,
  SET_SIDEBAR_CHATS,
} from '../constants/StoreConstants';
import { getRequest, postRequest } from '../utils/api';
import { addToast, toggleLoadingState, updateSourceData } from './action-creators';

import axios from 'axios';
import { bindActionCreators } from 'redux';
import { actionCreators } from '.';
import { isTokenExpired } from '../utils/functions';

const apiUrl = import.meta.env.VITE_REACT_APP_SERVER_URL || 'http://54.215.173.113:3001/';
const baseUrl = apiUrl.endsWith('/') ? apiUrl : `${apiUrl}/`;

export const handleGetChats = async (dispatch: any) => {
  try {
    const token = localStorage.getItem('token');

    //  const username = await getUserDetails();;

    let fetchRoles;
    if (token) {
      try {
        const payload = token.split('.')[1];
        // fetchRoles = JSON.parse(atob(payload));
      } catch (err) {
        console.error('Invalid token format', err);
      }
    }

    const { data } = await getRequest(
      'get_chats',
      { user_id: 'admin_user' },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    dispatch({ type: SET_SIDEBAR_CHATS, payload: data });

    return data ?? [];
  } catch (err: any) {
    const token = localStorage.getItem('token');
    if (token && !isTokenExpired(token)) {
      const msg = err?.response?.data?.error ?? 'Unable to fetch chats';
      dispatch(
        addToast({
          severity: 'error',
          msg,
        })
      );
    }
  }
};

export const handleGetChatQueries = async (dispatch: any, conversationId: string | null) => {
  if (!conversationId || conversationId === null) {
    console.log('🛑 Skipping fetch for new/temp chat:', conversationId);
    return;
  }
  try {
    const token = localStorage.getItem('token');
    const response = await getRequest(
      'load_queries',
      { chat_id: conversationId }, // no hardcoded chat ID
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = response?.data?.message ?? [];

    if (!Array.isArray(data)) {
      throw new Error('API did not return an array of queries.');
    }

    const enrichedQueries = data.flatMap((item: any) => {
      const messages = [];

      // User message (query)
      if (item.query) {
        messages.push({
          id: item.id,
          sender: 'user',
          content: item.query,
          created_at: item.created_at,
          updated_at: item.updated_at,
          chat_id: conversationId,
        });
      }

      // Bot response
      if (item.response) {
        messages.push({
          id: item.id,
          sender: 'bot',
          content: item.response,
          created_at: item.created_at,
          updated_at: item.updated_at,
          reference: item.reference,
          chat_id: conversationId,
        });
      }

      return messages;
    });

    // console.log('✅ Enriched messages:', enrichedQueries);

    dispatch({
      type: SET_CHAT_QUERIES,
      payload: { chatId: conversationId, queries: enrichedQueries },
    });

    const initialLikes: Record<string, boolean | null> = {};
    data.forEach((item: any) => {
      if (item.id && item.is_like !== null && item.is_like !== undefined) {
        initialLikes[item.id] = item.is_like;
      }
    });

    dispatch({
      type: LIKE_MESSAGE_STATE,
      payload: initialLikes,
    });

    return enrichedQueries;
  } catch (err: any) {
    const msg = err?.response?.data?.error ?? 'Unable to fetch queries';

    dispatch({ type: SET_CHAT_QUERIES, payload: { queries: [], chatId: '' } });

    dispatch(
      addToast({
        severity: 'error',
        msg,
      })
    );
  }
};

export const handleGetResponse = async (dispatch: any, query: string, chatId: string) => {
  try {
    const payload = {
      question: query,
      chat_id: chatId !== '' ? chatId : null,
    };
    const response = await postRequest(`ask_sagicor`, payload);

    return response?.data ?? [];
  } catch (err: any) {
    const msg = err?.response?.data?.error ?? 'Unable to get response';

    dispatch(
      addToast({
        severity: 'error',
        msg,
      })
    );
  }
};

export const getDataSources = async (dispatch: any) => {
  const Token = localStorage.getItem('token');

  const { toggleLoadingState, updateSourceData } = bindActionCreators(actionCreators, dispatch);
  try {
    toggleLoadingState(false);
    // Ensure proper URL construction
    const response = await axios.get(`${apiUrl}/knowledge_source`, {
      headers: {
        Authorization: `Bearer ${Token}`, // replace with actual token
      },
    });

    if (response?.data) {
      updateSourceData(response.data);
      toggleLoadingState(true);
      return response.data.message;
    } else {
      throw new Error('No data received from the server');
    }
  } catch (err: any) {
    toggleLoadingState(true);
    const errorMessage = err?.response?.data?.message || err?.message || 'Failed to fetch sources';
    throw new Error(errorMessage);
  }
};

export const deleteChat = async (dispatch: any, chat_id: string): Promise<boolean> => {
  const token = localStorage.getItem('token');

  try {
    const response = await postRequest(
      'delete_chat',
      { chat_id },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return !!response; // returns true if response exists
  } catch (err: any) {
    const msg = err?.response?.data?.error ?? 'Unable to delete chat';
    dispatch(addToast({ severity: 'error', msg }));
    return false;
  }
};

export const deleteSource = async (dispatch: any, payload: any) => {
  const { toggleLoadingState, toggleDeleteModal } = bindActionCreators(actionCreators, dispatch);
  try {
    toggleLoadingState(false);
    toggleDeleteModal(true);
    const response = await axios.delete(`${apiUrl}delete_source`, {
      data: payload,
    });

    if (response.status === 200) {
      await getDataSources(dispatch);
      return response.data;
    } else {
      throw response?.data?.message;
    }
  } catch (err: any) {
    toggleLoadingState(true);
    throw err;
  }
};

export const retrainSource = async (payload: any) => {
  try {
    const response = await axios.post(`${apiUrl}recreate_embeddings`, payload);
    if (response.status === 200) {
      return response.data;
    } else {
      throw response?.data?.message;
    }
  } catch (err: any) {
    throw err;
  }
};

export const getUserInfo = async () => {
  try {
    const token = localStorage.getItem('token');
    if (token) {
      const response = await axios.get(`${apiUrl}get_user_details`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const userToken = {
        userId: response?.data?.id,
        username: response?.data?.username,
        role: response?.data?.roles,
        profileImage: response?.data?.profile_pic,
      };

      return userToken;
    }
    return {};
  } catch (err: any) {
    localStorage.clear();
    throw err;
  }
};

export const userLogin = async (dispatch: any, payload: any) => {
  const { toggleLoadingState, updateUser } = bindActionCreators(actionCreators, dispatch);
  try {
    toggleLoadingState(false);
    const response = await axios.post(`${apiUrl}login`, payload);

    updateUser(response?.data);
    toggleLoadingState(true);
    localStorage.setItem('token', response?.data?.token);

    return { message: 'Logged in successfully' };
  } catch (err: any) {
    toggleLoadingState(true);
    localStorage.clear();
    throw err;
  }
};

export const fetchSourceStatus = async (dispatch: any, sourceId: any) => {
  const token = localStorage.getItem('token');
  const { toggleLoadingState, toggleStatusModal, updateSelectedSourceStatus } = bindActionCreators(
    actionCreators,
    dispatch
  );

  try {
    toggleLoadingState(false);

    const response = await axios.get(`${apiUrl}get_knowledge_source_status`, {
      params: {
        source_id: sourceId,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const { data, status } = response;

    if (status === 200) {
      toggleLoadingState(true);

      const current_step = data?.status?.filter((status: any) => status?.stepName === data?.current_status);

      const statusData = {
        ...data,
        current_step,
      };

      updateSelectedSourceStatus(statusData);
      toggleStatusModal(false);
      toggleLoadingState(true);
      return;
    } else {
      toggleLoadingState(true);
      throw data?.message;
    }
  } catch (err: any) {
    toggleLoadingState(true);
    throw err;
  }
};

export const loadLLMs = () => {
  return async (dispatch: any) => {
    try {
      const token = localStorage.getItem('token');

      const res = await axios.get(`${apiUrl}/load_configured_llm`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = res.data.message;

      dispatch({
        type: LOAD_LLM_LIST,
        payload: data,
      });
      return data ?? [];
    } catch (err: any) {
      const msg = err?.response?.data?.error ?? 'Unable to load LLMs';
      dispatch({
        type: 'LOAD_LLM_ERROR',
        payload: msg,
      });
    }
  };
};

export const fetchLlmList = () => {
  return async (dispatch: any) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${apiUrl}fetch_llm_models`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = res.data.message;

      dispatch({
        type: FETCH_LLM_MODEL_LIST,
        payload: data,
      });
      return data;
    } catch (err: any) {
      const msg = err?.response?.data?.error ?? 'Unable to load LLMs';
      dispatch({
        type: 'LOAD_LLM_MODEL_ERROR',
        payload: msg,
      });
      throw err;
    }
  };
};

export const handleLikeMessage = async (queryId: string, isLiked: boolean | null) => {
  try {
    const token = localStorage.getItem('token');

    const payload =
      isLiked === null
        ? { query_id: queryId, is_like: null } // explicitly unliking
        : { query_id: queryId, is_like: isLiked };

    await postRequest('mark_like_dislike', payload, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  } catch (error) {
    console.error('Error updating like/dislike:', error);
  }
};

export const userRegistration = async (payload: any) => {
  try {
    const response = await axios.post(`${apiUrl}register`, payload);
    localStorage.setItem('token', response?.data?.token);

    return response.data; // Return only the data
  } catch (err: any) {
    localStorage.clear();
    throw err;
  }
};

export const getAllUsers = async () => {
  try {
    const token = localStorage.getItem('token');
    const { data } = await axios.get(`${apiUrl}users/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return data ?? [];
  } catch (err: any) {
    console.log('err in getuser', err);

    throw err;
  }
};

export const updateUserRole = async (payload: any) => {
  const token = localStorage.getItem('token');
  try {
    const { data } = await axios.patch(
      `${apiUrl}update_user_roles`,
      {
        username: payload.username,
        roles: payload.roles, // Make it an array of roles
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return data ?? [];
  } catch (err: any) {
    console.log('err in update user role----', err);
    throw err;
  }
};

// src/api/llmApi.ts

export const llmcompare = async (payload: any, token: string) => {
  const response = await axios.post(`${apiUrl}/compare_llm`, payload, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });
  return response.data;
};

export const llmconfiguredbot = async (payload: any, token: string) => {
  const response = await axios.post(`${apiUrl}/configured_llms`, payload, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });
  return response.data;
};

export const getChatBotllms = async () => {
  try {
    const token = localStorage.getItem('token');
    const { data } = await axios.get(`${apiUrl}fetch_configured_llm_models`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const llms = data.map((llm: any) => ({
      label: llm.label,
      model: llm.model,
      default: llm.default,
      // provider: "OpenAI", // Add or map actual provider if needed
    }));

    return llms;
  } catch (err: any) {
    console.log('err in getChatBotllms', err);

    throw err;
  }
};

export const getAllknowledgeSources = async () => {
  try {
    const token = localStorage.getItem('token');
    const { data } = await axios.get(`${apiUrl}knowledge_source`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return data.message ?? [];
  } catch (err: any) {
    console.log('err in getAllknowledgeSources', err);

    throw err;
  }
};

export const getAllReviewChats = async () => {
  try {
    const token = localStorage.getItem('token');
    const { data } = await axios.get(`${apiUrl}get_all_chats`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (data) {
      updateSourceData(data);
      toggleLoadingState(true);
      return data.message;
    } else {
      throw new Error('No data received from the server');
    }
  } catch (err: any) {
    console.log('err in getAllReviewChats', err);

    throw err;
  }
};

export const loadSelectedReviewChat = async (chat_id: string) => {
  try {
    const chatId = '6549f9d73563bebbae8fe2e3';

    const token = localStorage.getItem('token');
    const { data } = await axios.get(`${apiUrl}load_queries?chat_id=${chat_id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return data.message ?? [];
  } catch (err: any) {
    console.error('Error loading selected review chat:', err);
    throw err;
  }
};

export const updateSelectedChat = async (chat_id: string, queries_data: any[]) => {
  const token = localStorage.getItem('token');
  try {
    const { data } = await axios.patch(
      `${baseUrl}queries/bulk-update`,
      {
        chat_id,
        queries_data,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );
    return data;
  } catch (err: any) {
    console.log('err in updateSelectedChat ----', err);
    throw err;
  }
};

export const addUserProfileImage = async (username: string, profile_image: File) => {
  const token = localStorage.getItem('token');
  try {
    const formData = new FormData();
    formData.append('username', username);
    formData.append('profile_image', profile_image); // must be a File object

    const { data } = await axios.post(`${apiUrl}/upload_profile_pic`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data', // this is required for file uploads
      },
    });
    console.log('addUserProfileImage', data);
    return data ?? [];
  } catch (err: any) {
    console.log('err in addUserProfileImage ----', err);
    throw err;
  }
};

export const getUserProfileImage = async () => {
  try {
    const token = localStorage.getItem('token');
    let fetchRoles;
    if (token) {
      try {
        const payload = token.split('.')[1];
        fetchRoles = JSON.parse(atob(payload));
      } catch (err) {
        console.error('Invalid token format', err);
      }
    }

    const { data } = await axios.get(`${apiUrl}/get_profile_pic`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: {
        username: fetchRoles.sub,
      },
    });
    const imageDataUrl = `data:image/png;base64,${data.profile_pic}`;

    return imageDataUrl ?? [];
  } catch (err: any) {
    console.log('err in getUserProfileImage', err);

    throw err;
  }
};

export const deleteUserProfileImage = async () => {
  const token = localStorage.getItem('token');
  //  const username = await getUserDetails();

  let fetchRoles;
  if (token) {
    try {
      const payload = token.split('.')[1];
      fetchRoles = JSON.parse(atob(payload));
    } catch (err) {
      console.error('Invalid token format', err);
    }
  }

  try {
    const { data } = await axios.delete(`${apiUrl}/delete_profile_pic`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json', // this is required for file uploads
      },
      data: { username: fetchRoles.sub },
    });
    return data ?? [];
  } catch (err: any) {
    console.log('err in deleteUserProfileImage ----', err);
    throw err;
  }
};
