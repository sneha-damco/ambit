import React from "react";
import Button from "../../components/Button";

interface AppListProps {
  searchData: [];
  controller: any;
}

const AppList: React.FC<AppListProps> = ({ searchData, controller }) => {
  const { createOrEditApp } = controller;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {searchData.length
        ? searchData.map((app: any) => {
            return (
              <div
                key={app?._id}
                className="p-14 h-fit min-h-[180px] basis-1/3 border-1 border-modalBorderLightBlue bg-cardMenubgColor rounded-4 flex flex-col gap-10 justify-between"
              >
                <div>
                  <h5 className="font-600 text-16">{app?.application_name}</h5>
                  <p className="text-13 font-400 text-description line-clamp-3">
                    {app?.description}
                  </p>
                </div>
                <div className="flex justify-end pt-10">
                  <Button
                    title="Create"
                    onClick={async () => {
                      createOrEditApp(false, app);
                    }}
                    className="float-right mt-3 min-w-fit h-fit"
                  />
                </div>
              </div>
            );
          })
        : ""}
    </div>
  );
};

export default AppList;
