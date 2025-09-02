import { ADD_TOAST, DELETE_TOAST, SHOW_TOAST } from '../../constants/StoreConstants';
import { AddToastType } from '../action-creators/statusAction';

const initialState: AddToastType = {
  msg: '',
  severity: 'error',
  isOpen: false,
};

const reducer = (state = initialState, action: any) => {
  if (action.type === ADD_TOAST) {
    return {
      ...state,
      isOpen: true,
      msg: action.payload?.msg,
      severity: action?.payload?.severity,
    };
  }
  if (action.type === DELETE_TOAST) {
    return {
      ...state,
      isOpen: false,
      msg: action.payload?.msg,
      severity: action?.payload?.severity,
    };
  }
  if (action.type === SHOW_TOAST) {
    return {
      ...state,
      isOpen: false,
      msg: action.payload?.msg,
      severity: action?.payload?.severity,
    };
  } else {
    return state;
  }
};

export default reducer;
