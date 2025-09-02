import React from 'react';
import { ProgressStepsEnum } from '../../../utils/constant';
import { useSelector } from 'react-redux';

interface IProgressBarProps {
  progressStep: ProgressStepsEnum;
}

const ProgressBar: React.FC<IProgressBarProps> = ({ progressStep }) => {
  const { content } = useSelector((s: any) => s?.content);

  const steps = [
    {
      count: 1,
      stepName: content['step_1'],
    },
    {
      count: 2,
      stepName: content['step_2'],
    },
    {
      count: 3,
      stepName: content['step_3'],
    },
    {
      count: 4,
      stepName: content['step_4'],
    },
    {
      count: 5,
      stepName: content['step_5'],
    },
  ];

  return (
    <div className='w-full py-14 mb-4'>
      <div className='flex justify-between px-10 w-full'>
        {steps?.map((step: any) => {
          return (
            <div key={step?.count} className='relative z-10 flex flex-col items-center justify-center w-full min-w-fit'>
              {step?.count < 5 && (
                <div
                  className={`absolute w-full border-t-1 ${
                    progressStep + 1 > step?.count ? 'border-black' : 'border-dividerGrayBorder'
                  } top-4 left-28 -z-10`}
                />
              )}
              {progressStep + 1 === step?.count ? (
                <div className='px-11 py-4 bg-progressStatusActive rounded-full w-fit text-14 font-500'>
                  {step?.count}
                </div>
              ) : progressStep + 1 > step?.count ? (
                <div className='p-7 bg-progressStatusCompleted rounded-full w-fit'>
                  {/* <CheckIcon className="fill-white" /> */}
                </div>
              ) : (
                <div className='px-11 py-4 bg-progressStatusPending text-white rounded-full w-fit text-14 font-500'>
                  {step?.count}
                </div>
              )}
              <h1 className='text-14 text-progressBarText font-500'>{step?.stepName}</h1>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressBar;
