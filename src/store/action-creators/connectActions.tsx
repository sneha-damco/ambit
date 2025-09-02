import {
  GET_SOURCE_DATA,
  UPDATE_SOURCE_DATA,
  UPDATE_STATUS_DATA,
  UPDATE_STATUS_INFO,
} from '../../constants/StoreConstants';
import { deleteSource, fetchSourceStatus, getAllUsers, getDataSources, retrainSource } from '../APICalls';
import { showErrorToast, showSuccessToast } from './toastActions';

export const updateSourceData = (data: any) => {
  return async (dispatch: any) => {
    dispatch({
      type: UPDATE_SOURCE_DATA,
      payload: data,
    });
  };
};

export const fetchDataSources = () => {
  return async (dispatch: any) => {
    try {
      const response = await getDataSources(dispatch);
      dispatch({ type: GET_SOURCE_DATA, payload: response });
    } catch (err: any) {
      dispatch(showErrorToast(err?.message));
    }
  };
};

export const updateSourceStatusInfo = (data: any) => {
  return async (dispatch: any) => {
    dispatch({
      type: UPDATE_STATUS_INFO,
      payload: data,
    });
  };
};

export const updateSelectedSourceStatus = (data: any) => {
  return async (dispatch: any) => {
    dispatch({
      type: UPDATE_STATUS_DATA,
      payload: data,
    });
  };
};

// API dispatcher to fetch all sources
export const fetchSources = () => {
  return async (dispatch: any) => {
    try {
      const data = await getAllUsers();
    } catch (err: any) {
      dispatch(showErrorToast(err?.message));
    }
  };
};

// API dipatcher to remove an existing source
export const removeSource = (id: string) => {
  return async (dispatch: any) => {
    try {
      const payload = {
        object_id: id,
      };

      const response = await deleteSource(dispatch, payload);
      dispatch(showSuccessToast(response.message));
    } catch (err: any) {
      dispatch(showErrorToast(err?.message));
    }
  };
};

export const refreshSourceEmbed = (data: any) => {
  return async (dispatch: any) => {
    try {
      const payload = {
        source_id: data,
      };
      const response = await retrainSource(dispatch, payload);

      // Await fetchDataSources if it returns a promise (most likely it does)
      await dispatch(fetchDataSources() as any);

      dispatch(showSuccessToast(response.message));
    } catch (err: any) {
      dispatch(showErrorToast(err?.message));
    }
  };
};

export const getSelectedSourceInfo = (sourceId: string) => {
  return async (dispatch: any) => {
    try {
      await fetchSourceStatus(dispatch, sourceId);
    } catch (err: any) {
      dispatch(showErrorToast(err?.message));
    }
  };
};
