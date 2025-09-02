import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import ConnectTable from "../../../connect/ConnectTable";
import InputV1 from "../../../../components/Input/Input";

interface IAppInfoProps {
  controller: any;
}

const AppInfo: React.FC<IAppInfoProps> = ({ controller }) => {
  const { state, errState, handleAppChange } = controller;
  const { isEdit, application } = state;
  const { template }: any = application;
  const { sourceData } = useSelector((state: any) => state.connect);
  const [sortedData, setSortedData] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [tableData, setTableData] = useState<any[]>([]);
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentSortColumn, setCurrentSortColumn] = useState<string | null>(null); // Add this line
  const { content } = useSelector((s: any) => s?.content);

  useEffect(() => {
    if (sourceData.length !== tableData.length) {
      setTableData(sourceData);
      setSortedData(sourceData);
    }
  }, [sourceData, sortedData]);

  const handleSearchChange = (e: any) => {
    const value = e.target.value;
    setSearch(e.target.value);
    if (value.length >= 1) {
      const filteredData = sortedData.filter((item) =>
        Object.values(item).some(
          (value) =>
            typeof value === "string" &&
            value.toLowerCase().includes(search.toLowerCase())
        )
      );
      setSortedData(filteredData);
    } else if (value.length === 0) {
      setSortedData(tableData);
    }
  };

  const handleSortClick = (param: string) => {
    // If clicking on the same column, toggle sort order
    if (currentSortColumn === param) {
      const newSortOrder = sortOrder === "asc" ? "desc" : "asc";
      setSortOrder(newSortOrder);
    } else {
      // If clicking on a different column, set it as current and default to asc
      setCurrentSortColumn(param);
      setSortOrder("asc");
    }

    const sortData = [...sortedData].sort((a: any, b: any) => {
      const aValue = a?.[param];
      const bValue = b?.[param];

      // Handle undefined/null
      if (aValue == null || bValue == null) return 0;

      // Handle string
      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortOrder === "asc"
          ? aValue.toLowerCase().localeCompare(bValue.toLowerCase())
          : bValue.toLowerCase().localeCompare(aValue.toLowerCase());
      }

      // Handle number (like "size" if applicable)
      if (typeof aValue === "number" && typeof bValue === "number") {
        return sortOrder === "asc" ? aValue - bValue : bValue - aValue;
      }

      // Handle date
      if (Date.parse(aValue) && Date.parse(bValue)) {
        return sortOrder === "asc"
          ? new Date(aValue).getTime() - new Date(bValue).getTime()
          : new Date(bValue).getTime() - new Date(aValue).getTime();
      }

      return 0;
    });

    setSortedData(sortData);
  };

  return (
    <div className="w-full bg-modalBgLightBlue border-1 border-modalBorderLightBlue rounded-md p-14 flex flex-col gap-20">
      <div className="flex flex-col gap-24">
        <div className="border-b-1 border-applicationConfigDivider pb-10 flex flex-col gap-1">
          <h5 className="font-600 text-18">
            {content[isEdit ? "step_1_edit_title" : "step_1_add_title"]}
          </h5>
          <span className="text-14 font-400 text-textGray italic">
            {template}
          </span>
        </div>
        <div className="flex gap-24 w-full">
          <div className="w-1/3 flex flex-col gap-6">
            <h1 className="text-14 font-600 text-sliderText">
              <span className="text-textRed mr-0.5 text-14 font-600">*</span>
              {content["label_application_name"]}
            </h1>
            <InputV1
              placeholder={content["placeholder_application_name"]}
              name="appName"
              required
              inputProps={{ maxLength: 30 }}
              value={state?.appName}
              onChange={handleAppChange}
              error={errState?.appName}
              errorText="Please enter App name"
            />
          </div>
          <div className="w-full flex flex-col gap-6">
            <h1 className="text-14 font-600 text-sliderText">
              <span className="text-textRed mr-0.5 text-14 font-600">*</span>
              {content["label_application_description"]}
            </h1>
            <InputV1
              placeholder={content["placeholder_application_description"]}
              value={state.appDesc}
              inputProps={{ maxLength: 500 }}
              name="appDesc"
              required
              onChange={handleAppChange}
              error={errState?.appDesc}
              errorText="Please enter App description"
            />
          </div>
        </div>
      </div>
      <div className="p-10  bg-white w-full border-1 border-reviewCustom rounded-6">
        <div className="w-full flex items-center justify-between border-b-1 border-dividerGrayBorder pt-6 pb-16">
          <h4 className="font-semibold text-[16px] min-w-fit">
            {content["label_select_knowledge_source"]}
          </h4>
          <div className="relative w-2/5">
            <label htmlFor="dataSource" hidden>
              {content["label_source"]}
            </label>
            <InputV1
              type="search"
              id="dataSource"
              placeholder="Search by Name, Type, Created On, Last Updated On"
              inputProps={{ maxLength: 50 }}
              value={search}
              onChange={handleSearchChange}
            />
          </div>
        </div>

        <div className="mt-4">
          <ConnectTable
            sortedData={sortedData}
            selectable={true}
            handleSortClick={handleSortClick}
            controller={controller}
            currentSortColumn={currentSortColumn}
            sortOrder={sortOrder}
          />
        </div>
      </div>
    </div>
  );
};

export default AppInfo;
