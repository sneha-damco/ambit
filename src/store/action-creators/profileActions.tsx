// actions/profileActions.ts
import {
  SET_PROFILE_IMAGE,
  OPEN_PROFILE_MODAL,
  CLOSE_PROFILE_MODAL,
  GET_PROFILE_IMAGE,
  DELETE_PROFILE_IMAGE,
  CLEAR_PROFILE_IMAGE,
} from '../../constants/StoreConstants';
import { Dispatch } from 'redux';
import { addUserProfileImage, deleteUserProfileImage, getUserProfileImage } from '../APICalls';


export const setProfileImage = ( username: string, profile_image: File) => {
  return async(dispatch: Dispatch) => {
   
    const data = await addUserProfileImage(username,profile_image)
    dispatch({
      type: SET_PROFILE_IMAGE,
      payload: data,
    });
    
     dispatch(getProfileImage() as any);
  };
};

export const getProfileImage = () => {
  return async(dispatch: Dispatch) => {
   const data = await getUserProfileImage()
    dispatch({
      type: GET_PROFILE_IMAGE,
      payload: data,
    });
  };
};

export const deleteProfileImage = () => {
  return async(dispatch: Dispatch) => {
   const data = await deleteUserProfileImage()
    dispatch({
      type: DELETE_PROFILE_IMAGE,
      payload: data,
    });
  };
};

export const openProfileModal = () => {
  return (dispatch: Dispatch) => {
    dispatch({ type: OPEN_PROFILE_MODAL });
  };
};

export const clearProfileModal = () => {
  return (dispatch: Dispatch) => {
    dispatch({ type: CLEAR_PROFILE_IMAGE });
  };
};

export const closeProfileModal = () => {
  return (dispatch: Dispatch) => {
    dispatch({ type: CLOSE_PROFILE_MODAL });
  };
};
