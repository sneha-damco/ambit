import { useDispatch, useSelector } from 'react-redux';
import { bindActionCreators } from 'redux';
import { actionCreators } from '../../store';
import { CapitalizeEachWord, convertSnakeToTitleCase } from '../../utils/functions';
import StatusIcon from '../../assets/svg/StatusIcon';
import { Status } from '../../types/types';
import CheckIcon from '../../assets/svg/CheckIcon';
import { formatEtcToGmt } from '../../utils/formatGmtToEtc';
import Button from '../../components/Button';

const ProcessingStatusModal = () => {
  const dispatch = useDispatch();

  const { toggleStatusModal } = bindActionCreators(actionCreators, dispatch);

  const { content } = useSelector((s: any) => s?.content);
  const { showProcessStatusModal } = useSelector((state: any) => state.menu);

  const { selectedSourceStatusInfo, selectedSourceStatus } = useSelector((state: any) => state.connect);

  const modalClasses = `fixed inset-0 shadow-md z-50 flex items-center justify-center transition-transform duration-500 ${
    showProcessStatusModal ? 'translate-y-0 ' : '-translate-y-[1500px]'
  }`;

  return (
    <div className={modalClasses}>
      <div className='absolute top-0 left-0 w-full h-full overflow-hidden bg-black opacity-50'></div>
      <div
        className={`z-50 rounded-6 flex flex-col gap-10 p-14 pt-0 border-1 border-cardBorder bg-white w-full sm:w-4/5 md:w-3/5 lg:w-2/5 h-auto`}
      >
        {/* Header Section */}
        <div className='flex flex-col gap-10 py-16 border-b-1 border-dividerGrayBorder'>
          <div className='flex flex-col gap-6'>
            <h1 className='text-18 font-600'>{selectedSourceStatusInfo?.sourceName}</h1>
            <div
              className={`w-fit capitalize px-7 py-3 text-13 font-700 rounded-16 text-white ${
                selectedSourceStatusInfo?.currentStatus === 'completed'
                  ? 'bg-statusCompleted'
                  : selectedSourceStatusInfo?.currentStatus === 'pending'
                  ? 'bg-statusPending'
                  : 'bg-statusUnsuccessful'
              }`}
            >
              {CapitalizeEachWord(selectedSourceStatusInfo?.currentStatus)}
            </div>
          </div>
        </div>
        {/* Status Section */}
        <div className='w-full py-14 h-full flex gap-20 items-center'>
          <div className='h-full min-h-[275px] max-w-[30%] flex-grow rounded-6 bg-bgGreyBlue flex items-center justify-center '>
            <StatusIcon className='fill-fillBlue w-16 h-16' />
          </div>
          {selectedSourceStatus?.status?.length && (
            <div className='h-full flex flex-col gap-20'>
              {selectedSourceStatus?.status?.map((status: Status, index: number) => {
                return (
                  <div key={index} className='flex gap-10 w-full'>
                    <div className='relative z-10 flex flex-col items-center justify-start font-semibold '>
                      <div
                        className={`px-12 rounded-full w-fit ${
                          selectedSourceStatusInfo?.currentStatus === 'unsuccessful' &&
                          selectedSourceStatus?.current_status === status?.stepName
                            ? 'bg-statusUnsuccessful'
                            : selectedSourceStatus?.current_status === status?.stepName &&
                              status?.completionStatus !== 'completed'
                            ? 'bg-progressStatusActive'
                            : status?.completionStatus === 'pending' &&
                              selectedSourceStatus?.current_status !== status?.stepName
                            ? 'bg-progressStatusPending text-white'
                            : status?.completionStatus === 'completed' && 'bg-progressStatusCompleted'
                        } ${status?.completionStatus === 'completed' ? 'py-[9px] px-[9px]' : 'py-4 px-12'}`}
                      >
                        {status?.completionStatus === 'completed' ? <CheckIcon className='fill-white' /> : status?.step}
                      </div>
                      {status?.step < 3 && (
                        <div
                          className={`absolute h-20 border-l-2 ${
                            status?.completionStatus === 'completed'
                              ? 'border-stepCompletedLineBorder'
                              : 'border-dividerGrayBorder'
                          } -z-10`}
                        />
                      )}
                    </div>
                    <div className='w-full flex flex-col'>
                      <h1 className='text-14 font-600 text-stepTitle'>{convertSnakeToTitleCase(status?.stepName)}</h1>
                      <h1 className='text-12 capitalize font-600 text-stepSubtitleDark'>
                        {selectedSourceStatusInfo?.currentStatus === 'unsuccessful' &&
                        selectedSourceStatus?.current_status === status?.stepName
                          ? 'Unsuccessful'
                          : selectedSourceStatusInfo?.currentStatus === 'unsuccessful'
                          ? ''
                          : selectedSourceStatus?.current_status === status?.stepName &&
                            status?.completionStatus !== 'completed'
                          ? 'In Progress...'
                          : CapitalizeEachWord(status?.completionStatus)}
                        {status?.completionStatus === 'completed' && (
                          <span className='font-400 text-stepSubtitleLight'>
                            - {formatEtcToGmt(status?.completionTime)}
                          </span>
                        )}
                      </h1>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        {/* Footer Section */}
        <div className='flex justify-end border-t-1 border-dividerGrayBorder pt-20'>
          <Button
            title={content['close_btn']}
            onClick={() => toggleStatusModal(true)}
            type='secondary'
            className='float-right mb-2'
          />
        </div>
      </div>
    </div>
  );
};

export default ProcessingStatusModal;
