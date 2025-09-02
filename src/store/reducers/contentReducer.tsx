import { LOAD_CONTENT } from '../../constants/StoreConstants';
import content from '../../utils/content.json';

const initialState = {
  content: content,
  features: {},
};

const reducer = (state = initialState, action: any) => {
  if (action.type === LOAD_CONTENT) {
    return {
      ...state,
      features: action.payload?.featureFlags,
    };
  } else {
    return state;
  }
};

export default reducer;
