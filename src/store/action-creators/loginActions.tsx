import { ALL_USERS, GET_USER_DETAILS, REGISTER_USER, UPDATE_USER_INFO, UPDATE_USER_ROLE } from '../../constants/StoreConstants';
import { getAllUsers, getUserInfo, updateUserRole, userLogin, userRegistration } from '../APICalls';
import { addToast } from './statusAction';

export const loginUser = (payload: any) => {
  return async (dispatch: any) => {
    await userLogin(dispatch, payload);
  };
};

export const updateUser = (data: any) => {
  return async (dispatch: any) => {
    dispatch({
      type: UPDATE_USER_INFO,
      payload: data,
    });
  };
};


export const registerUser = (data: any) => {
  return async (dispatch: any) => {
    try {
      const userData = await userRegistration(data); 
      dispatch({
        type: REGISTER_USER,
        payload: userData, 
      });

      return { message: 'Registered successfully' };
    } catch (error) {
      console.error("Error during registration:", error);
      throw error;
    }
  };
};


export const getUsers = () => {
  return async (dispatch: any) => {
    try {
      const userData = await getAllUsers(); // corrected
      dispatch({
        type: ALL_USERS,
        payload: userData,
      });
    } catch (err: any) {
      const msg = err?.response?.data?.error ?? 'Unable to fetch users';
      dispatch(
        addToast({
          severity: 'error',
          msg,
        })
      );
    }
  };
};


export const updateUserRoleAction = (data: any) => {
  return async (dispatch: any) => {
    try {
      const userRoleData = await updateUserRole(data);

      dispatch({
        type: UPDATE_USER_ROLE,
        payload: userRoleData,
      });

      dispatch(addToast({ severity: 'success', msg: 'User Role updated successfully' }));
      return { message: 'User Role updated successfully' };
    } catch (error) {
      console.error("Error during User Role updation:", error);
      throw error;
    }
  };
};

export const getUserDeatilsAction = () => {
  return async (dispatch: any) => {
    try {
      const user = await getUserInfo(); // ✅ wait for resolved user data

      dispatch({
        type: GET_USER_DETAILS,
        payload: user,
      });
    } catch (err) {
      console.error('Failed to fetch user details:', err);
      // Optional: dispatch error action
    }
  };
};
