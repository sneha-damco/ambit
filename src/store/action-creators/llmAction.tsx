import { Dispatch } from "redux";
import { CHAT_BOT_LLMS,LOAD_LLM_LIST } from "../../constants/StoreConstants";
import { addToast } from "./statusAction";
import { getChatBotllms, loadLLMs } from "../APICalls";

export const loadLlmContent = () => {
  return async (dispatch: Dispatch) => {
    try {
      const llmData = await loadLLMs(); // corrected
      dispatch({
        type: LOAD_LLM_LIST,
        payload: llmData,
      });
    } catch (err: any) {
      const msg = err?.response?.data?.error ?? 'Unable to fetch users';
      dispatch(
        addToast({
          severity: 'error',
          msg,
        })
      );
    }
  };
};

export const LLM_CONFIGURE_LOADING = 'LLM_CONFIGURE_LOADING';
export const LLM_CONFIGURE_SUCCESS = 'LLM_CONFIGURE_SUCCESS';
export const LLM_CONFIGURE_ERROR = 'LLM_CONFIGURE_ERROR';


export const getChatBotLlmsAction = () => {
  return async (dispatch: Dispatch) => {
    try {
      const response = await getChatBotllms();  
      dispatch({ type: CHAT_BOT_LLMS, payload: response });
    } catch (error) {
      dispatch({ type: "LLM_FETCH_ERROR", payload: error });
    }
  };
};

export const getSelectedLLM = (llm: any) => {
 return async (dispatch: any) => {
         dispatch({
              type: 'SET_SELECTED_LLM',
              payload: llm,
         })
     }
};
