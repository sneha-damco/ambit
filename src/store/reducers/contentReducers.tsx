import { LOAD_CONTENT } from '../../constants/StoreConstants';

const initialState = {
  knowledgecontents: {},
  //   features: {},
};

const reducer = (state = initialState, action: any) => {
  if (action.type === LOAD_CONTENT) {
    return {
      ...state,
      content: action.payload?.knowledgecontents,
      //   features: action.payload?.featureFlags,
    };
  } else {
    return state;
  }
};

export default reducer;
