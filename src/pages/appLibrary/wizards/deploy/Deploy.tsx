import React, { useEffect } from 'react';
import DeploymentList from './DeploymentList';
import { useSelector } from 'react-redux';

interface DeployProps {
  controller: any;
}

const Deploy: React.FC<DeployProps> = ({ controller }) => {
  const { state, handleGetDeploymentTypes } = controller;
  const { application } = state;
  const { template } = application;

  const {content}= useSelector((s:any)=> s?.content)

  useEffect(() => {
    handleGetDeploymentTypes();
  }, []);

  return (
    <div className='w-full overflow-y-auto bg-modalBgLightBlue border border-modalBorderLightBlue rounded-md p-14 space-y-3'>
      <div className='pb-10'>
        <h5 className='font-600 text-18'>{content['step_4_title']}</h5>
        <span className='text-14 italic text-neutral-600'>{template}</span>
      </div>
      {/* Divider */}
      <div className={`w-full border-t-1 border-gray-400`}></div>
      {/* Deployment Types */}
      <DeploymentList controller={controller} />
    </div>
  );
};

export default Deploy;
