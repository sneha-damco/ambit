import { UPDATE_REVIEW_CHAT } from '../../constants/StoreConstants';

interface ChatState {
  updatedQueries: { query_id: string; status: string }[];
}

const initialState: ChatState = {
  updatedQueries: [],
};

const chatReducer = (state = initialState, action: any): ChatState => {
  switch (action.type) {
    case UPDATE_REVIEW_CHAT:
      return {
        ...state,
        updatedQueries: action.payload, // overwrite or append depending on your need
      };
    default:
      return state;
  }
};

export default chatReducer;
