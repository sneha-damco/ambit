import { TOGGLE_DELETE_MODAL, TOGGLE_LOADING_STATE, TOGGLE_PROCESS_STATUS_MODAL, TOGGLE_SOURCE_MODAL } from "../../constants/StoreConstants";

const initialState = {
    isLoading: false,
    showSourceModal: false,
    showProcessStatusModal: false,
    showDeleteModal: false
};

const reducer = (state = initialState, action: any) => {
    if (action.type === TOGGLE_LOADING_STATE) {
        return {
            ...state,
            isLoading: action.payload
        }
    } else if (action.type === TOGGLE_SOURCE_MODAL) {
        return {
            ...state,
            showSourceModal: action.payload
        }
    } else if (action.type === TOGGLE_PROCESS_STATUS_MODAL) {
        return {
            ...state,
            showProcessStatusModal: action.payload
        }
    } else if(action.type === TOGGLE_DELETE_MODAL) {
        return {
            ...state,
            showDeleteModal: action.payload
        }
    } else {
        return state;
    }
};

export default reducer;