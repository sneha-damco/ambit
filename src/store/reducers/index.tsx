import { combineReducers } from 'redux';
import statusReducer from './statusReducer';
import contentReducer from './contentReducer';
import chatReducer from './chatReducer';
import contentreducers from './contentReducers';
import menuReducer from './menuReducer';
import connectReducer from './connectReducer';
import loginReducer from './loginReducer';
import llmReducer from './llmReducer';
import userReducer from './usersDetailsReducer';
import editchatEducer from './editEchat';
import profileReducer from './profileSlice';


const allReducers = {
  status: statusReducer,
  content: contentReducer,
  chat: chatReducer,
  contents: contentreducers,
  menu: menuReducer,
  connect: connectReducer,
  login: loginReducer,
  llm: llmReducer,
  toast: statusReducer,
  allUsers: userReducer,
  editchat: editchatEducer,
  profile: profileReducer

};
const reducers = combineReducers(allReducers);
export default reducers;
