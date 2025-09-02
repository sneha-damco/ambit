import {
  LOAD_LLM_LIST,
  LLM_COMPARE_SUCCESS,
  LLM_COMPARE_ERROR,
  LLM_COMPARE_LOADING,
  LLM_CONFIGURE_LOADING,
  LLM_CONFIGURE_SUCCESS,
  LLM_CONFIGURE_ERROR,
  CHAT_BOT_LLMS,
} from '../../constants/StoreConstants';
import { ProgressStepsEnum } from '../../utils/constant';
import { webConfig } from '../../types/types';

const initialState = {
  isLoading: false,
  progressStep: ProgressStepsEnum?.APP_LIBRARY,
  isEdit: false,
  previewWebConfig: {
    logo: "",
    serverLogoPath: "",
    client_id: 1,
  } as webConfig,
  iframeKey: 0,
  application: {
    id: "",
    template: "",
    description: "",
  },
  appName: "",
  appDesc: "",
  selectedKnowledgeSource: [],
  selectedApplicationLibrary: {},
  applicationLibrary: [],
  appConfig: {},
  llmComparison: {
    instruction: "",
    query: "",
    selectedLLMs: {},
    comparisonData: [],
    selectedLLM: {
      model: "",
      key: "",
      label: "",
    },
    security_key: "",
    temperature: 0,
    top_k: 35,
    top_p: 0,
  },
  deploymentType: {
    deployments: [],
    selectedDeploymentType: "",
    deploymentConfig: {},
  },
  reviewType: {
    selectedPath: "",
    selectedTheme: "",
    selectedHeader: "",
    selectedBodyFont: "",
    pageTitleContent: "",
  },
  llmchatbotversions:[],
  theme: "default",
  font: "default",
  llms: [],
 selectedModel: "",
  error: null,
};

const llmReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case LOAD_LLM_LIST:
      return {
        ...state,
        llms: action.payload,
        error: null,
      };

    // LLM Compare Actions
    case LLM_COMPARE_LOADING:
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case LLM_COMPARE_SUCCESS:
      return {
        ...state,
        isLoading: false,
        llmComparison: {
          ...state.llmComparison,
          comparisonData: action.payload,
          selectedLLM: {
            model: "",
            key: "",
            label: "",
          },
        },
      };
    case LLM_COMPARE_ERROR:
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    // LLM Configure Actions (added new actions)
    case LLM_CONFIGURE_LOADING:
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case LLM_CONFIGURE_SUCCESS:
      return {
        ...state,
        isLoading: false,
        llms: action.payload,  // Store the LLM configuration data
        error: null,  // Clear any errors
      };

    case LLM_CONFIGURE_ERROR:
      return {
        ...state,
        isLoading: false,
        error: action.payload,  // Store the error message
      };
case CHAT_BOT_LLMS:
  return {
    ...state,
    isLoading: false,
    llms: Array.isArray(action.payload) ? action.payload : [],
    // llmchatbotversions: action.payload, // This should now be the array: [{ model: "..." }]
    error: action.payload === null ? 'No LLM data received' : null,
  };
  case 'SET_SELECTED_LLM':
      return {
        ...state,
        selectedModel: action.payload,
      };
    default:
      return state;
  }
};

export default llmReducer;
