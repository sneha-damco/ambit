import { Dispatch } from 'redux';
import { ADD_TOAST, DELETE_TOAST } from '../../constants/StoreConstants';

export type AddToastType = {
  severity: 'error' | 'success' | 'warning';
  msg: string;
  isOpen?: boolean;
};

export const addToast: any = (data: AddToastType) => {
  return async (dispatch: Dispatch) => {
    dispatch({
      type: ADD_TOAST,
      payload: data,
    });
  };
};

export const deleteToast: any = () => {
  return async (dispatch: Dispatch) => {
    dispatch({
      type: DELETE_TOAST,
    });
  };
};
