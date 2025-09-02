import React, { useState } from "react";
import { UseAppCreationReturnType } from "../../../../types/types";
import { useSelector } from "react-redux";
import Button from "../../../../components/Button";
import { MenuItem, Select, SelectChangeEvent } from "@mui/material";
import RunIcon from "../../../../assets/svg/RunIcon";

const themeOptions = [
  { label: "Default", value: "default" },
  { label: "Red", value: "red" },
  { label: "Orange", value: "orange" },
  { label: "Amber", value: "amber" },
  { label: "Yellow", value: "yellow" },
  { label: "Lime", value: "lime" },
  { label: "Green", value: "green" },
  { label: "Emerald", value: "emerald" },
  { label: "Teal", value: "teal" },
  { label: "Cyan", value: "cyan" },
  { label: "Sky", value: "sky" },
  { label: "Indigo", value: "indigo" },
  { label: "Violet", value: "violet" },
  { label: "Purple", value: "purple" },
  { label: "Fuchsia", value: "fuchsia" },
  { label: "Pink", value: "pink" },
  { label: "Rose", value: "rose" },
];

const fontOptions = [
  { value: "default", label: "Default" },
  { value: "anonymous", label: "Anonymous" },
  { value: "lato", label: "Lato" },
  { value: "caveatBrush", label: "CaveatBrush" },
  { value: "crimson", label: "Crimson" },
  { value: "ibm", label: "IBM" },
  { value: "inter", label: "Inter" },
  { value: "pacifico", label: "Pacifico" },
  { value: "playfair", label: "Playfair" },
  { value: "roboto", label: "Roboto" },
  { value: "robotoMono", label: "RobotoMono" },
  { value: "sourceSerif", label: "SourceSerif" },
];

interface ReviewAppProps {
  controller: UseAppCreationReturnType;
}

const chatbotPreviewUrl = process.env.REACT_APP_CHATBOT_PREVIEW_URL;
const copylabPreviewUrl = process.env.REACT_APP_COPYLAB_PREVIEW_URL;
const baseUrl = process.env.REACT_APP_SERVER_URL;

const ReviewCustom: React.FC<ReviewAppProps> = ({ controller }) => {
  const { content } = useSelector((s: any) => s?.content);

  const {
    isLoading,
    state,
    previewWebAPICall,
    handleChangeTheme,
    handleChangeFont,
  } = controller;

  const { theme, font, selectedApplicationLibrary } = state;
  const logoUrl = state?.previewWebConfig?.serverLogoPath
    ? baseUrl + state?.previewWebConfig?.serverLogoPath
    : "";
  const url = `${
    selectedApplicationLibrary?._id === "656c3f0d0cc7d18ddfe55c61"
      ? chatbotPreviewUrl
      : copylabPreviewUrl
  }${logoUrl === "" ? "" : `&logo_preview=${logoUrl}`}&client_id=${
    state?.selectedKnowledgeSource?.[0] ?? ""
  }&application_id=${
    state?.previewWebConfig?.fold_id
  }&theme=${theme}&font=${font}&download_chat=${state?.appConfig?.enable_download_chat}`;
  const [file, setFile] = useState<File>();

  const onUpdate = async () => {
    await previewWebAPICall(file);
  };

  const handleFileInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    event.preventDefault();
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleBrowseButtonClick = () => {
    // Trigger click event on the hidden file input
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const fileInputRef = React.createRef<HTMLInputElement>();

  return (
    <div className="font-lato flex flex-col gap-24 my-[20px]">
      {/* Configuration Section */}
      <div className="w-full border border-reviewCustom rounded-6 flex flex-col">
        <div className="flex p-14 items-center border border-reviewCustom bg-sliderCompBg rounded-t-6">
          <h1 className="text-[#292727] text-base font-semibold">
            {content["customize_website"]}
          </h1>
        </div>
        <div className="bg-white p-12 py-14 rounded-6 flex justify-between">
          <div>
            <h1 className="mr-auto mb-[7px] text-sm font-semibold">
              <span className="text-red-500 mr-0.5 ">*</span>
              {content["label_upload_brand_logo"]}
            </h1>
            <div className="flex border-1 border-inputBorder w-fit rounded-4">
              <input
                ref={fileInputRef}
                accept=".png, .jpeg"
                type="file"
                style={{ display: "none" }}
                // onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                //   event.preventDefault();
                //   const file = event.target.files?.[0];
                //   if (file) {
                //     setFile(file);
                //   }
                // }}
                onChange={handleFileInputChange}
                className="hidden"
              />
              {/* <InputV1
              // disabled
              placeholder={file?.name ?? "Select a file"}
              className="h-full !rounded-tr-none !rounded-br-none text-red-500 pointer-events-none"
              value=""
            /> */}
              <h1 className="min-w-[150px] max-w-[300px] truncate max-h-11 py-14 px-10 text-14 font-400 text-navBaseLightBlue">
                {file?.name ?? "Select a file"}
              </h1>
              <Button
                title={content["browse_btn"]}
                onClick={handleBrowseButtonClick}
                className="rounded-l-none"
                disabled={isLoading}
                isLoading={isLoading}
              />
            </div>

            <div className="my-2">
              <h1 className="text-[13px] font-medium text-[#9A8E8E]">
                {content["label_logo_upload"]}
              </h1>
            </div>
          </div>
          <div className="flex gap-20">
            <div className="">
              <h1 className="mr-auto mb-[7px] text-sm font-semibold">
                Select Theme
              </h1>
              <div className="flex rounded-md">
                <Select
                  sx={{ minWidth: "150px" }}
                  size="small"
                  value={theme}
                  onChange={(e: SelectChangeEvent<string>) => {
                    handleChangeTheme(e.target.value);
                  }}
                >
                  {themeOptions?.map((option: any) => (
                    <MenuItem key={option?.value} value={option?.value}>
                      {option?.label}
                    </MenuItem>
                  ))}
                </Select>
              </div>
            </div>
            <div className="">
              <h1 className="mr-auto mb-[7px] text-sm font-semibold">
                Select Font
              </h1>
              <div className="flex rounded-md">
                <Select
                  sx={{ minWidth: "150px" }}
                  size="small"
                  value={font}
                  onChange={(e: SelectChangeEvent<string>) => {
                    handleChangeFont(e.target.value);
                  }}
                >
                  {fontOptions?.map((option: any) => (
                    <MenuItem key={option?.value} value={option?.value}>
                      {option?.label}
                    </MenuItem>
                  ))}
                </Select>
              </div>
            </div>
          </div>
        </div>
        <div className="p-8 w-fit">
          <Button
            isLoading={isLoading}
            disabled={isLoading || !file}
            title={content?.update_btn}
            onClick={onUpdate}
            endIcon={RunIcon}
            iconCss="fill-white"
          />
        </div>
      </div>

      {/* Preview Section */}
      <div className="w-full min-h-[80vh] border border-modalBorderLightBlue rounded-6 flex flex-col">
        <div className="flex w-full justify-between p-14 items-center border border-reviewCustom bg-sliderCompBg h-[60px] rounded-t-6">
          <h1 className="ml-0 text-[#292727] text-base font-semibold">
            {content["preview_website"]}
          </h1>
          {/* <div className=' flex mr-0 space-x-[18px]'>
            <InserIcon />
            <AttachIcon />
          </div> */}
        </div>
        <div className="flex flex-1 h-full  min-h-[80vh] bg-[#3C3A3A] rounded-b-md overflow-y-auto">
          <div className="min-h-[100vh] font-lato w-full flex overflow-hidden relative m-3 ">
            <iframe
              title="Your Iframe"
              key={state?.iframeKey}
              style={{ width: "100%", height: "100%", border: "0" }}
              src={url}
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewCustom;
