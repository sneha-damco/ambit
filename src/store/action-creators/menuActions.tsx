import { TOGGLE_DELETE_MODAL, TOGGLE_LOADING_STATE, TOGGLE_PROCESS_STATUS_MODAL, TOGGLE_SOURCE_MODAL } from "../../constants/StoreConstants"

export const toggleLoadingState = (data: boolean) => {
    return async (dispatch: any) => {
        dispatch({
            type: TOGGLE_LOADING_STATE,
            payload: !data
        })
    }
};

export const toggleSourceModal = (data: boolean) => {
    return async (dispatch: any) => {
        dispatch({
            type: TOGGLE_SOURCE_MODAL,
            payload: !data
        })
    }
};


export const toggleStatusModal = (data: boolean) => {
    return async (dispatch: any) => {
        dispatch({
            type: TOGGLE_PROCESS_STATUS_MODAL,
            payload: !data
        })
    }
};

export const toggleDeleteModal = (data: boolean) => {
    return async (dispatch: any) => {
        dispatch({
            type: TOGGLE_DELETE_MODAL,
            payload: !data
        })
    }
};