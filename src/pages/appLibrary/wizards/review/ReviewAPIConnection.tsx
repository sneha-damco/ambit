import React from "react";
import copyIcon from "../../../../assets/icons/copyButton.svg";
import { JsonFormattedText } from "./component/jsonFormatter";
import { useSelector } from "react-redux";

const ReviewAPIConnection = () => {
  const jsonData = {
    status: "success",
    message:
      "The services offered by Damco Solutions include:>>1. AI & ML Services: Damco provides artificial intelligence and machine learning services to help businesses leverage data and gain actionable insights.>>2. Application Services: Damco offers application development and maintenance services to help businesses build scalable and high-performing applications.>>3. Blockchain: Damco provides blockchain development and consulting services to help businesses implement secure and transparent decentralized systems.>>4. Cloud Data & Analytics: Damco offers cloud-based data management and analytics services to help businesses turn data into actionable insights.>>5. Data Processing: Damco provides data processing services to help businesses collect, organize, and analyze large volumes of data.>>6. DevOps: Damco offers DevOps services to help businesses improve collaboration, automate processes, and accelerate software delivery.>>7. Insurance Tech: Damco provides IT solutions for the insurance industry, including policy administration, claims management, and risk assessment.>>8. Internet of Things (IoT): Damco offers IoT services to help businesses connect devices, collect data, and automate processes for improved efficiency.>>9. IT Staffing: Damco provides IT staffing services to help businesses find and hire qualified professionals for their technology projects.>>10. Low Code Development: Damco offers low-code development services to help businesses build applications quickly and cost-effectively.>>11. Marketing Automation: Damco provides marketing automation services to help businesses streamline their marketing processes and improve customer engagement.>>12. Mobile App Development: Damco offers mobile app development services for iOS and Android platforms to help businesses reach their customers on mobile devices.>>",
    chat_id: "65549b5dc13d90587a66062f",
    query_id: "65549cb5c13d90587a660634",
    code: 200,
  };
  const jsonData1 = {
    key1: "value1",
    key2: "value2",
    key3: { nestedKey: "nestedValue" },
  };
  const apiUrlRef1 = React.useRef<HTMLInputElement>(null);
  const apiUrlRef2 = React.useRef<HTMLInputElement>(null);
  const apiUrlRef3 = React.useRef<HTMLInputElement>(null);
  const copyIconRef = React.useRef(null);

  const copyToClipboardForJson = () => {
    const jsonString = JSON.stringify(jsonData, null, 2);
    navigator.clipboard.writeText(jsonString).catch((error) => {
      console.error("Unable to copy to clipboard", error);
    });
  };
  const copyToClipboard = (apiUrlRef: React.RefObject<HTMLInputElement>) => {
    apiUrlRef.current?.select();
    document.execCommand("copy");
  };

  const { content } = useSelector((s: any) => s?.content);

  return (
    <div className="text-lato flex items-stretch justify-between space-x-[20px]">
      {/*  border-b border-gray-500 */}
      <div className="w-[55.9%] bg-white border-2 border-gray-200 rounded-md space-y-4 ">
        <div className="flex w-full justify-between p-[14px] items-center border border-reviewCustom bg-sliderCompBg h-[60px]">
          <h1 className="ml-0 text-[#292727] text-base font-semibold">
            {content["select_language"]}
          </h1>
          <div className="mr-0 transform hover:scale-105 transition-transform duration-300">
            <img src={copyIcon} alt="icon" />
          </div>
        </div>
        <div className="m-[12px] pr-[16px] overflow-y-scroll">
          <div className="flex w-full justify-between items-center border-b border-gray-500 bg-white ">
            <div>
              <h1 className="mb-[7px] ml-0 text-[#292727] text-sm font-semibold">
                {content["label_api_url"]}
              </h1>
              <input
                ref={apiUrlRef1}
                className="mb-[14px] ml-0 text-[#292727] text-sm font-normal border-none focus:outline-none"
                type="text"
                readOnly
                value="http://172.29.21.89/ask"
              />
            </div>
            <div
              className="mr-0 transform hover:scale-105 transition-transform duration-300"
              onClick={() => copyToClipboard(apiUrlRef1)}
            >
              <img src={copyIcon} alt="icon" />
            </div>
          </div>
          <div className="mt-[20px] flex w-full justify-between items-center border-b border-gray-500 bg-white">
            <div>
              <h1 className="mb-[7px] ml-0 text-[#292727] text-sm font-semibold">
                {content["label_api_parameters"]}
              </h1>
              <input
                ref={apiUrlRef2}
                className="mb-[14px] ml-0 text-[#292727] text-sm font-normal border-none focus:outline-none"
                type="text"
                readOnly
                value="question 'string', client_id 'integer', chat_id 'null,string',use_internet 'boolean'"
              />
            </div>
            <div
              className="mr-0 transform hover:scale-105 transition-transform duration-300"
              onClick={() => copyToClipboard(apiUrlRef2)}
            >
              <img src={copyIcon} alt="icon" />
            </div>
          </div>
          <div className="mt-[20px] flex w-full justify-between items-center border-b border-gray-500 bg-white">
            <div>
              <h1 className="mb-[7px] ml-0 text-[#292727] text-sm font-semibold">
                {content["label_method"]}
              </h1>
              {/* <h1 className="mb-[14px] ml-0 text-[#292727] text-sm font-normal">
                Post
              </h1> */}
              <input
                ref={apiUrlRef2}
                className="mb-[14px] ml-0 text-[#292727] text-sm font-normal border-none focus:outline-none"
                type="text"
                readOnly
                value="Post"
              />
            </div>
          </div>
          <div className="mt-[20px] flex w-full justify-between items-center border-b border-gray-500 bg-white">
            <div>
              <h1 className="mb-[7px] ml-0 text-[#292727] text-sm font-semibold">
                {content["label_sample_query"]}
              </h1>
              <input
                ref={apiUrlRef3}
                className="mb-[14px] ml-0 text-[#292727] text-sm font-normal border-none focus:outline-none"
                type="text"
                readOnly
                value="What are the Services of Damco Solutions?"
              />
            </div>
            <div
              className="mr-0 transform hover:scale-105 transition-transform duration-300"
              onClick={() => copyToClipboard(apiUrlRef3)}
            >
              <img src={copyIcon} alt="icon" />
            </div>
          </div>
        </div>
      </div>
      <div className="w-[42.2%] border border-modalBorderLightBlue rounded-md flex flex-col">
        <div className="flex w-full justify-between p-[14px] items-center border border-reviewCustom bg-sliderCompBg h-[60px]">
          <h1 className="ml-0 text-[#292727] text-base font-semibold">
            {content["preview_website"]}
          </h1>
          <div
            className="mr-0 transform hover:scale-105 transition-transform duration-300"
            onClick={copyToClipboardForJson}
          >
            <img ref={copyIconRef} src={copyIcon} alt="icon" />
          </div>
        </div>
        <div className="flex-1 bg-[#3C3A3A] rounded-b-md p-12">
          <div className="max-h-[466px] flex overflow-y-scroll relative ">
            <JsonFormattedText data={jsonData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewAPIConnection;
