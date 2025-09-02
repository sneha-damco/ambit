import React, { useEffect } from 'react';
import { ComparisonDataItem, UseAppCreationReturnType } from '../../../../types/types';
import Button from '../../../../components/Button';
import { useDispatch, useSelector } from 'react-redux';
import { CircularProgress } from '@mui/material';
import ReactMarkdown from 'react-markdown';
import CheckedIcon from '../../../../assets/svg/CheckedIcon';
import { loadLLMs } from '../../../../store/APICalls';

interface LLMSelectProps {
  controller: UseAppCreationReturnType;
}

const LLMSelect: React.FC<LLMSelectProps> = ({ controller }) => {
  const { state, setState, toggleLLMSelection, isLoading } = controller;
  const { llmComparison } = state;
  const { selectedLLM, comparisonData = [] } = llmComparison || {};
  const dispatch = useDispatch();

  const { content } = useSelector((s: any) => s?.content);

  useEffect(() => {
    dispatch<any>(loadLLMs()).then((res: any) => {
      if (res) {
        const { llms, responses = {} } = res;

        const defaultLLM = llms.filter((llm: any) => llm.default === true);

        const comparisonData = llms
          .map((llm: any) => {
            const responseDetails = responses[llm.model];
            if (!responseDetails) return null;

            return {
              llmName: llm.label,
              response: responseDetails.response,
              processingTime: parseFloat(responseDetails.processing_time),
              tokenLimit: responseDetails.token_limit,
              trainingSetSize: responseDetails.training_set_size,
              id: llm.model,
              key: llm.key,
            };
          })
          .filter(Boolean); // remove nulls

        // Update llmComparison state
        setState((prevState: any) => ({
          ...prevState,
          llmComparison: {
            ...prevState.llmComparison,
            selectedLLM: defaultLLM[0]
              ? {
                  model: defaultLLM[0].model,
                  key: defaultLLM[0].key,
                  label: defaultLLM[0].label,
                }
              : prevState.llmComparison.selectedLLM,
            // selectedLLMs: llms,
            comparisonData,
          },
        }));

        // setLoader(false);
      }
    });
  }, [dispatch]);

  return (
    <div className={`rounded-6 border-1 border-cardBorder2 p-10 flex gap-16 bg-white`}>
      {isLoading ? (
        <div className='w-full flex justify-center'>
          <CircularProgress size={25} />
        </div>
      ) : comparisonData?.length === 0 ? (
        <div className='text-textGray font-500'>No LLM found</div>
      ) : (
        <div className={`flex flex-col overflow-x-auto pb-10 w-full`}>
          <div className='flex gap-12 w-full'>
            <div className='border-b-1 border-divider flex items-center h-full min-w-[140px] bg-white'>
              <h1 className='text-18 font-700'>LLM</h1>
            </div>

            {comparisonData?.map((item: ComparisonDataItem) => {
              return (
                <div
                  className={`p-10 pb-0 border-1 border-b-0 ${
                    selectedLLM?.model === item?.id ? 'bg-baseDarkBlue border-white' : 'bg-cardBlue border-divider'
                  } h-full w-[20%] min-w-[20%]`}
                >
                  <h1
                    className={`flex justify-center items-center w-full h-full py-8 px-2 ${
                      selectedLLM?.model === item?.id ? 'bg-llmSelectedHeader text-white' : 'bg-llmHeader'
                    } text-center text-18 font-600`}
                  >
                    {item?.llmName}
                  </h1>
                </div>
              );
            })}
          </div>
          <div className='flex gap-12 w-full'>
            <div className='flex h-full min-w-[140px] bg-white'>
              <h1 className='text-16 font-600 pt-14'>Response</h1>
            </div>
            {comparisonData?.map((item: ComparisonDataItem, index: number) => {
              return (
                <div
                  className={`px-10 pt-14 border-x-1 ${
                    selectedLLM?.model === item?.id
                      ? 'bg-baseDarkBlue text-white border-white'
                      : 'bg-cardBlue border-divider'
                  } h-full w-[20%] min-w-[20%]`}
                >
                  <h1 className='pb-20 border-b-1 border-b-divider text-14 font-400 h-full'>
                    <div
                      className={`prose max-w-none ${
                        selectedLLM?.model === item?.id
                          ? 'prose-invert [&_p]:!text-white [&_h1]:!text-white [&_h2]:!text-white [&_h3]:!text-white [&_h4]:!text-white [&_h5]:!text-white [&_h6]:!text-white [&_li]:!text-white [&_strong]:!text-white [&_em]:!text-white [&_code]:!text-white [&_pre]:!text-white [&_blockquote]:!text-white [&_a]:!text-white [&_span]:!text-white [&_div]:!text-white [&_ul]:!text-white [&_ol]:!text-white [&_li::before]:!text-white [&_li::marker]:!text-white [&_ul_li::before]:!text-white [&_ol_li::marker]:!text-white'
                          : ''
                      }`}
                    >
                      <ReactMarkdown>{item?.response || ''}</ReactMarkdown>
                    </div>
                  </h1>
                </div>
              );
            })}
          </div>
          <div className='flex gap-12 w-full'>
            <div className='flex items-center h-full min-w-[140px] bg-white'>
              <h1 className='text-16 font-600'>Processing Time</h1>
            </div>
            {comparisonData?.map((item: ComparisonDataItem, index: number) => {
              return (
                <div
                  className={`px-10 pt-14 border-x-1 ${
                    selectedLLM?.model === item?.id
                      ? 'bg-baseDarkBlue text-white border-white'
                      : 'bg-cardBlue border-divider'
                  } h-full w-[20%] min-w-[20%]`}
                >
                  <h1 className='pb-10 border-b-1 border-b-divider text-14 font-400'>{item?.processingTime}</h1>
                </div>
              );
            })}
          </div>
          <div className='flex gap-12 w-full'>
            <div className='flex items-center h-full min-w-[140px] bg-white'>
              <h1 className='text-16 font-600'>Token Limit</h1>
            </div>
            {comparisonData?.map((item: ComparisonDataItem, index: number) => {
              return (
                <div
                  className={`px-10 pt-14 border-x-1 ${
                    selectedLLM?.model === item?.id
                      ? 'bg-baseDarkBlue text-white border-white'
                      : 'bg-cardBlue border-divider'
                  } h-full w-[20%] min-w-[20%]`}
                >
                  <h1 className='pb-10 border-b-1 border-b-divider text-14 font-400'>{item?.tokenLimit}</h1>
                </div>
              );
            })}
          </div>
          <div className='flex gap-12 w-full'>
            <div className='flex items-center h-full min-w-[140px] bg-white'>
              <h1 className='text-16 font-600'>Training Set Size</h1>
            </div>
            {comparisonData?.map((item: ComparisonDataItem, index: number) => {
              return (
                <div
                  className={`px-10 pt-14 border-x-1 ${
                    selectedLLM?.model === item?.id
                      ? 'bg-baseDarkBlue text-white border-white'
                      : 'bg-cardBlue border-divider'
                  } h-full w-[20%] min-w-[20%]`}
                >
                  <h1 className='pb-10 border-b-1 border-b-divider text-14 font-400'>{item?.trainingSetSize}</h1>
                </div>
              );
            })}
          </div>
          <div className='flex gap-12 w-full'>
            <div className='flex items-center h-full min-w-[140px] bg-white'></div>
            {comparisonData?.map((item: ComparisonDataItem, index: number) => {
              return (
                <div
                  className={`px-10 py-16 flex justify-center items-center border-1 border-t-0 ${
                    selectedLLM?.model === item?.id
                      ? 'bg-baseDarkBlue text-white border-white'
                      : 'bg-cardBlue border-divider text-black'
                  } h-full w-[20%] min-w-[20%]`}
                >
                  <Button
                    className={`space-x-2 border ${
                      selectedLLM?.model !== item?.id
                        ? '!text-black border border-gray-400 bg-blue-100 ' // override the default `text-white`
                        : 'bg-selectedBtn pointer-events-none'
                    }`}
                    startIcon={selectedLLM?.model === item?.id && CheckedIcon}
                    iconCss='fill-white'
                    title={selectedLLM?.model === item?.id ? content['selected_btn'] : content['select_btn']}
                    onClick={() => toggleLLMSelection(item?.id + '')}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default LLMSelect;
