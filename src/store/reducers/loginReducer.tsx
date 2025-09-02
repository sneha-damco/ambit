import { GET_USER_DETAILS, REGISTER_USER, UPDATE_USER_INFO, UPDATE_USER_ROLE } from '../../constants/StoreConstants';

const initialState = {
  user: {
    token: '',
    userId: '',
    name: '',
    username: '',
    role: '',
  },
};

const reducer = (state = initialState, action: any) => {
  switch (action.type) {

    case UPDATE_USER_INFO:
    case REGISTER_USER:
      return {
        ...state,
        user: {
          ...state.user,
          ...action.payload,
        },
      };

    case UPDATE_USER_ROLE:
      return {
        ...state,
        user: {
          ...state.user,
          role: action.payload.role, // ✅ Only update the role field
        },
      };
    case GET_USER_DETAILS:
      return{
        user: action.payload
      }

    default:
      return state;
  }
};

export default reducer;
