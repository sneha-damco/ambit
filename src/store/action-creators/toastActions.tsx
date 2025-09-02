import { SHOW_TOAST,DELETE_TOAST } from "../../constants/StoreConstants";

const showSuccessToast = (message:any) => {
    return  {
      type: SHOW_TOAST,
      payload: {
        severity: 'success',
        msg: message,
        isOpen: true,
      },
    };
  };
  
  const showErrorToast = (message:any) => {
    return {
      type: SHOW_TOAST,
      payload: {
        severity: 'error',
        msg: message,
        isOpen: true,
      },
    };
  };

  // const deleteToast = () => {
  //   return {
  //     type: DELETE_TOAST,
  //   };
  // };

  export { showSuccessToast, showErrorToast };