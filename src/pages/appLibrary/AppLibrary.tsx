import useAppCreation from "../../hooks/useAppCreation";
import ConfigureWizard from "./configWizard-wrapper/ConfigureWizard";
import { ProgressStepsEnum } from "../../utils/constant";
import { useSelector } from "react-redux";

const AppLibrary = () => {
  const controller = useAppCreation();

  const { content } = useSelector((s: any) => s?.content);

  if (controller?.state?.progressStep !== ProgressStepsEnum.APP_LIBRARY) {
    return <ConfigureWizard controller={controller} />;
  }

  return (
    <div className="space-y-2 flex flex-col p-8">
      <div className="flex flex-col ">
        <div className="flex items-center justify-between mt-4 ml-4 ">
          <h4 className="text-22 font-700 tracking-wide text-pageHeader">
          {content["application_library"]}
        </h4>
      </div>

      {/* <Applications controller={controller} /> */}
        <ConfigureWizard controller={controller} />
    </div>
    </div>
  );
};

export default AppLibrary;
