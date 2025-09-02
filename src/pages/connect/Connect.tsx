import { useEffect } from "react";
import DataSource from "./DataSource";
import { useDispatch, useSelector } from "react-redux";
import { bindActionCreators } from "redux";
import { actionCreators } from "../../store";

const Connect = () => {
  const dispatch = useDispatch();
  const { fetchDataSources } = bindActionCreators(actionCreators, dispatch);
  useEffect(() => {
    const _interval = setInterval(() => {
      dispatch(fetchDataSources() as any);
    }, 100000);

    return () => clearInterval(_interval);
  }, []);

  const { showSourceModal } = useSelector((state: any) => state.menu);
  console.log("showSourceModal",showSourceModal);
  
  return (
    <div className="space-y-2 flex flex-col p-8">
      <div className="flex flex-col pb-8">
        <div className="flex items-center justify-between mt-2 ml-6">
          <h4 className="text-22 font-700 tracking-wide text-pageHeader">
            {/* {knowledgecontents["manage_knowledge_source"]} */}
            Manage Knowledge Source
          </h4>
        </div>
      </div>
      <DataSource />
    </div>
  );
};

export default Connect;
