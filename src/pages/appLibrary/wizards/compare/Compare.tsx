import React from "react";
import Prompt from "./Prompt";
import LLMSelect from "./LLMSelect";
import { useSelector } from "react-redux";

interface CompareProps {
  controller: any;
}

const Compare: React.FC<CompareProps> = ({ controller }) => {
  const { state } = controller;
  const { application } = state;
  const { template } = application;
  const { content } = useSelector((s: any) => s?.content);
  return (
    <div className="w-full h-full overflow-y-auto bg-modalBgLightBlue border-1 border-modalBorderLightBlue rounded-md p-14 space-y-6">
      <div className="leading-3">
        <h5 className="font-semibold text-lg">{content["step_3_title"]}</h5>
        <span className="text-xs italic">{template}</span>
      </div>
      {/* Divider */}
      <div className={`w-full border-b-1 border-dividerBlue `}></div>
      <Prompt controller={controller} />
      <LLMSelect controller={controller} />
    </div>
  );
};

export default Compare;
