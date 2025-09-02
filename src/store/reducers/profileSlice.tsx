import { profile } from '../../assets/images/index.img';
import {
  SET_PROFILE_IMAGE,
  OPEN_PROFILE_MODAL,
  CLOSE_PROFILE_MODAL,
  GET_PROFILE_IMAGE,
  DELETE_PROFILE_IMAGE,
  CLEAR_PROFILE_IMAGE,
} from '../../constants/StoreConstants';

interface ProfileState {
  profileImage: string;
  isEditModalOpen: boolean;
}

const initialState: ProfileState = {
  profileImage: profile,
  isEditModalOpen: false,
};

const profileReducer = (state = initialState, action: any): ProfileState => {
  switch (action.type) {
    case SET_PROFILE_IMAGE:
      return {
        ...state,
        profileImage: action.payload,
      };
    case GET_PROFILE_IMAGE:
      return {
        ...state,
        profileImage: action.payload,
      };
    case DELETE_PROFILE_IMAGE:
      return {
        ...state,
        profileImage: initialState.profileImage,
      };

    case CLEAR_PROFILE_IMAGE:
      return {
        ...state,
        profileImage: initialState.profileImage,
      };

    case OPEN_PROFILE_MODAL:
      return {
        ...state,
        isEditModalOpen: true,
      };
    case CLOSE_PROFILE_MODAL:
      return {
        ...state,
        isEditModalOpen: false,
      };
    default:
      return state;
  }
};

export default profileReducer;
