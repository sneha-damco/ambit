/* eslint-disable array-callback-return */
import { useSelector } from "react-redux";
import { convertSnakeToTitleCase } from "../../../../utils/functions";
import { CustomizedSwitches } from "./customeSwitch";
import React from "react";

interface IAppInfoProps {
  controller: any;
}

const ConfigurationApplication: React.FC<IAppInfoProps> = ({ controller }) => {
  const { state } = controller;
  const { application } = state;
  const { template } = application;
  const features = state.selectedApplicationLibrary?.features;
  const { content } = useSelector((s: any) => s?.content);

  return (
    <div className="flex justify-center w-full bg-white pb-20">
      <div className="w-2/5 bg-modalBgLightBlue border-1 border-modalBorderLightBlue rounded-6 p-14 flex flex-col gap-20">
        <div className="flex flex-col gap-24">
          <div className="border-b-1 pb-10 flex flex-col gap-1 border-applicationConfigDivider">
            <h1 className="text-18 font-600">{content["step_2_title"]}</h1>
            <h1 className="text-14 font-400 text-textGray italic">
              {template}
            </h1>
          </div>
          <div className="flex flex-col gap-24">
            {features?.length &&
              features?.map((feature: string) => {
                return (
                  <div
                    key={feature}
                    className="flex justify-between items-center"
                  >
                    <h1 className="text-14 font-600">
                      {convertSnakeToTitleCase(feature)}
                    </h1>
                    <CustomizedSwitches
                      controller={controller}
                      feature={feature}
                    />
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfigurationApplication;
