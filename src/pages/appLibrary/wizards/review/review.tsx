import React from "react";
import ReviewCustom from "./ReviewCustom";
import ReviewAPIConnection from "./ReviewAPIConnection";
import { useSelector } from "react-redux";
import WidgetEmbedding from "./WidgetEmbedding";
interface ReviewAppProps {
  controller: any;
}

const ReviewApp: React.FC<ReviewAppProps> = ({ controller }) => {
  const { state } = controller;
  const { application } = state;
  const { template } = application;

  const { content } = useSelector((s: any) => s?.content);

  return (
    <div className="w-full h-full overflow-y-auto bg-modalBgLightBlue border border-modalBorderLightBlue rounded-md p-14 space-y-4">
      <div className="leading-3">
        <h5 className="font-semibold text-lg">{content["step_5"]}</h5>
        <span className="text-xs italic">{template}</span>
      </div>
      {/* Divider */}
      <div className={`w-full border-b-1 border-gray-400 `}></div>
      {state.deploymentType.selectedDeploymentType ===
        "Customizable_Application" && <ReviewCustom controller={controller} />}
      {state.deploymentType.selectedDeploymentType === "API_Connection" && (
        <ReviewAPIConnection />
      )}
      {state?.deploymentType?.selectedDeploymentType ===
        "Widget_Embedding_Kit" && <WidgetEmbedding />}
    </div>
  );
};

export default ReviewApp;
