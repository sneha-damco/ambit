import React from 'react';
import Compare from '../wizards/compare/Compare';
import { UseAppCreationReturnType } from '../../../types/types';
import Button from '../../../components/Button';

interface IConfigureWizardProps {
  controller: UseAppCreationReturnType;
}

const ConfigureWizard: React.FC<IConfigureWizardProps> = ({ controller }) => {
  const {
    handleCancelOperation,
    postApplication,
  } = controller;

  return (
    <div>
      <div
        className={`w-full flex flex-col min-h-[400px] bg-white border my-6 border-borderGray rounded-md p-20 pt-14 space-y-3.5 h-auto`}
      >
        <div>
          <Compare controller={controller} />
        </div>

        <div className='flex items-center justify-end space-x-4 text-14x'>
          <Button
            title='Cancel'
            onClick={handleCancelOperation}
            className='bg-[#004A8F] hover:bg-[#3862A0] text-white'
          />
          <Button title='Save' onClick={postApplication} className='bg-[#004A8F] hover:bg-[#3862A0]' />
        </div>
      </div>
    </div>
  );
};

export default ConfigureWizard;
