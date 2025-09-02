import { useEffect } from 'react';
import DataSource from './DataSource';
import { useDispatch, useSelector } from 'react-redux';
import { bindActionCreators } from 'redux';
import { actionCreators } from '../../store';

const ChatReview = () => {
  const dispatch = useDispatch();

  const { fetchSources } = bindActionCreators(actionCreators, dispatch);

  useEffect(() => {
    const _interval = setInterval(() => {
      fetchSources();
    }, 30000);

    return () => clearInterval(_interval);
  }, []);

  return (
    <div className='space-y-2 flex flex-col p-8'>
      <div className='flex flex-col '>
        <div className='flex items-center justify-between mt-4 ml-4 '>
          <h4 className='text-22 font-700 tracking-wide text-pageHeader'>
            {/* {knowledgecontents["manage_knowledge_source"]} */}
            Manual Review
          </h4>
        </div>
      </div>
      <DataSource />
    </div>
  );
};

export default ChatReview;
