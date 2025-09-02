import { applyMiddleware, legacy_createStore as createStore } from 'redux';
import { thunk } from 'redux-thunk';
import reducers from './reducers';
import { composeWithDevTools } from 'redux-devtools-extension';
import { ThunkDispatch } from 'redux-thunk';
import { AnyAction } from 'redux';

const composeEnhancers = composeWithDevTools({});
export const store = createStore(reducers, {}, composeEnhancers(applyMiddleware(thunk)));

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = ThunkDispatch<ReturnType<typeof store.getState>, unknown, AnyAction>;
