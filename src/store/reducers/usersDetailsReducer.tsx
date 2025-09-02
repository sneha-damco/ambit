import { ALL_USERS, GET_USER_DETAILS } from '../../constants/StoreConstants';

const initialState = {
  users: [], // Store all fetched users here
};

const userReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case ALL_USERS:
    case GET_USER_DETAILS:
      return {
        ...state,
        users: action.payload, // Full user list
      };
      
    default:
      return state;
  }
};

export default userReducer;
