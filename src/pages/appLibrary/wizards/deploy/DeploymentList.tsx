import React from "react";
import { deploy1, deploy2, deploy3 } from "../../../../assets/images/index.img";
import { IDeployments } from "../../../../types/types";
import { UpArrowIcon } from "../../../../assets/icons/index.icon";
import { useSelector } from "react-redux";
import Button from "../../../../components/Button";
import CheckedIcon from "../../../../assets/svgs/CheckedIcon";
import { convertSnakeToTitleCase } from "../../../../utils/functions";
import { CircularProgress } from "@mui/material";

interface DeploymentListProps {
  controller: any;
}

const DeploymentList: React.FC<DeploymentListProps> = ({ controller }) => {
  const { state, toggleDeploymentSelection, isLoading } = controller;
  const { deploymentType } = state;
  const { deployments, selectedDeploymentType } = deploymentType;

  const { content } = useSelector((s: any) => s?.content);

  if (isLoading) {
    return (
      <div className="w-full flex justify-center">
        <CircularProgress size={25} />
      </div>
    );
  }

  return (
    <div className="border-1 border-cardBorder2 rounded-6 p-10 flex gap-16">
      <div className="p-30 flex gap-30">
        {deployments?.length > 0 ? (
          deployments?.map((deployment: IDeployments) => {
            return (
              <div
                key={deployment?._id}
                className={`h-full min-w-[300px] bg-white border-1 w-full ${
                  selectedDeploymentType === deployment?.deployment_type
                    ? "shadow-selectedCardShadow border-t-4 border-baseDarkBlue"
                    : "border-cardBorder3 shadow-cardShadow"
                }`}
              >
                {/* Widget Image */}
                <img
                  src={
                    deployment.deployment_type === "Widget_Embedding_Kit"
                      ? deploy1
                      : deployment.deployment_type ===
                        "Customizable_Application"
                      ? deploy2
                      : deploy3
                  }
                  alt={deployment?.deployment_type}
                  className="mx-auto px-14 py-24"
                />
                {/* Widget Name */}
                <div
                  className={`px-14 pb-24 pt-8 relative flex items-center flex-col justify-center h-fit ${
                    selectedDeploymentType === deployment?.deployment_type
                      ? "bg-baseDarkBlue text-white"
                      : "bg-slate-100 text-black"
                  }`}
                >
                  <UpArrowIcon
                    className={`absolute w-6 -top-2.5  ${
                      selectedDeploymentType === deployment?.deployment_type
                        ? "fill-baseDarkBlue"
                        : "fill-slate-100 "
                    }`}
                  />
                  <h5 className="font-600 text-18 tracking-wide">
                    {convertSnakeToTitleCase(deployment?.deployment_type)}
                  </h5>
                  <p
                    className={`font-500 text-14 tracking-wide min-h-[130px] ${
                      selectedDeploymentType === deployment?.deployment_type
                        ? "text-white"
                        : "text-black"
                    }`}
                  >
                    {deployment?.description}
                  </p>
                  {/* Divider */}
                  <div className="mx-auto mt-4 w-full  border border-llmHeader bg-llmHeader"></div>
                  {/* Select Button */}
                  <div className="pt-24 w-full flex justify-center items-center h-full">
                    <Button
                      className={
                        selectedDeploymentType === deployment?.deployment_type
                          ? "bg-selectedBtn space-x-2 pointer-events-none"
                          : ""
                      }
                      startIcon={
                        selectedDeploymentType ===
                          deployment?.deployment_type && CheckedIcon
                      }
                      iconCss="fill-white"
                      title={
                        selectedDeploymentType === deployment?.deployment_type
                          ? content["selected_btn"]
                          : content["select_btn"]
                      }
                      onClick={() =>
                        toggleDeploymentSelection(deployment?.deployment_type)
                      }
                    />
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <h1 className="text-textGray text-14">
            No deployment type available
          </h1>
        )}
      </div>
    </div>
  );
};

export default DeploymentList;
