import {
  GET_SOURCE_DATA,
  LOAD_KNOWLEDGE_SOURCES,
  UPDATE_SOURCE_DATA,
  UPDATE_STATUS_DATA,
  UPDATE_STATUS_INFO,
} from '../../constants/StoreConstants';

const initialState = {
  sourceData: [],
  selectedSourceStatusInfo: {
    sourceId: '656dea1db45aa95c683a97e8',
    sourceName: 'Website',
    currentStatus: 'pending',
  },
  selectedSourceStatus: {},
};

const reducer = (state = initialState, action: any) => {
  if (action.type === GET_SOURCE_DATA) {
    return {
      ...state,
      sourceData: action.payload,
    };
  }
  if (action.type === UPDATE_SOURCE_DATA) {
    return {
      ...state,
      sourceData: action.payload,
    };
  } else if (action.type === UPDATE_STATUS_INFO) {
    return {
      ...state,
      selectedSourceStatusInfo: action.payload,
    };
  } else if (action.type === UPDATE_STATUS_DATA) {
    return {
      ...state,
      selectedSourceStatus: action.payload,
    };
  } else if (action.type === LOAD_KNOWLEDGE_SOURCES) {
    return {
      ...state,
      sourceData: action.payload,
    };
  } else {
    return state;
  }
};

export default reducer;
