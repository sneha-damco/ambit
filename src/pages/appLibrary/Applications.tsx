import React, { useEffect, useState } from "react";
import AppList from "./AppList";
import { ApplicationLibrary } from "../../types/types";
import InputV1 from "../../components/Input/Input";
import { useSelector } from "react-redux";

interface IApplicationsProps {
  controller: any;
}

const Applications: React.FC<IApplicationsProps> = ({ controller }) => {
  const [searchData, setSearchData] = useState<any>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const { state, applicationLibrary} = controller;
  const { content } = useSelector((s: any) => s?.content);

  useEffect(() => {
    applicationLibrary();
  }, []);

  let templates: ApplicationLibrary[] = [];
  useEffect(() => {
    templates = state?.applicationLibrary;
  }, [state]);
  const handleSearch = (e: any) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (value.length >= 1) {
      const filterData = state.applicationLibrary.filter((template: any) =>
        Object.values(template).some(
          (value) =>
            typeof value === "string" &&
            value.toLowerCase().includes(searchTerm.toLocaleLowerCase())
        )
      );
      setSearchData(filterData);
    } else if (value.length === 0) {
      setSearchData(state.applicationLibrary);
    }
  };

  useEffect(() => {
    if (searchData.length < 1) {
      setSearchData(state.applicationLibrary);
    }
  }, [state.applicationLibrary]);

  return (
    <div className="p-14 pt-0 w-full max-w-full border-1 border-borderGray rounded-6 flex flex-col gap-10 bg-white">
      {/* Top bar */}
      <div className="w-full flex items-center justify-between gap-10 border-b-1 border-dividerGrayBorder py-16">
        <div className="w-3/5 flex flex-col gap-6">
          <h5 className="text-18 font-600">
            {content["select_application_library_type"]}
          </h5>
          <p className="text-13 text-textGray font-500">
            {content["select_application_library_type_subtitle"]}
          </p>
        </div>
        <div className="w-2/5 relative gap-2.5">
          <label htmlFor="dataSource" hidden>
            {content["application_library"]}
          </label>
          <InputV1
            type="search"
            id="dataSource"
            placeholder="Search by Application Name, Description"
            inputProps={{ maxLength: 50 }}
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>
      </div>
      {/* Template List */}
      <div className="pt-14 pr-14">
        <AppList searchData={searchData} controller={controller} />
      </div>
    </div>
  );
};

export default Applications;
