import { Dispatch } from 'redux';
import { LOAD_CONTENT } from '../../constants/StoreConstants';
import featureFlags from '../../utils/features.json';

export const loadContent: any = () => {
  return async (dispatch: Dispatch) => {
    dispatch({
      type: LOAD_CONTENT,
      payload: { featureFlags },
    });
  };
};
