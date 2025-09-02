import { Tab, Tabs } from "@mui/material";
import React, { useState } from "react";
import CopyIcon from "../../../../assets/svgs/CopyIcon";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const copyText = `<script type="module" crossorigin src="https://ascension-intelligence-deployment.s3.us-west-2.amazonaws.com/index-3QqixJTp.js"></script>
<link rel="modulepreload" crossorigin href="https://ascension-intelligence-deployment.s3.us-west-2.amazonaws.com/.pnpm-zlcD_4nu.js">
<link rel="stylesheet" crossorigin href="https://ascension-intelligence-deployment.s3.us-west-2.amazonaws.com/index-Ubt7iWGu.css">`;

const CustomTabPanel = (props: TabPanelProps) => {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <div className="flex flex-col gap-20 py-20">{children}</div>
      )}
    </div>
  );
};

const WidgetEmbedding = () => {
  const [selectedTab, setSelectedTab] = useState(0);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setSelectedTab(newValue);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(copyText);
  };

  return (
    <div>
      <Tabs
        value={selectedTab}
        onChange={handleTabChange}
        aria-label="basic tabs example"
        className="border-b-1 border-blue-500"
        variant="fullWidth"
      >
        <Tab label="Wix Website" value={0} />
        <Tab label="HTML Website" value={1} />
        <Tab label="Other" value={2} />
      </Tabs>
      <CustomTabPanel value={selectedTab} index={0}>
        <h1 className="">
          Follow below steps to integrate the widget with a Wix website
        </h1>
        <div className="flex flex-col gap-14">
          <div className="flex flex-col gap-4">
            <h1 className="">
              <span className="font-700">Step-1 :</span> Add the below code to
              the custom code section
            </h1>
            <div className="relative p-10 border-1 border-cardBorder bg-white rounded-4">
              <h1 className="w-[95%]">{`<script type="module" crossorigin src="https://ascension-intelligence-deployment.s3.us-west-2.amazonaws.com/index-3QqixJTp.js"></script>`}</h1>
              <h1 className="w-[95%]">{`<link rel="modulepreload" crossorigin href="https://ascension-intelligence-deployment.s3.us-west-2.amazonaws.com/.pnpm-zlcD_4nu.js">`}</h1>
              <h1 className="w-[95%]">{`<link rel="stylesheet" crossorigin href="https://ascension-intelligence-deployment.s3.us-west-2.amazonaws.com/index-Ubt7iWGu.css">`}</h1>
              <div
                onClick={handleCopy}
                className="absolute right-1 top-1 cursor-pointer hover:scale-105"
              >
                <CopyIcon className="fill-fillBlue" w="28" h="28" />
              </div>
            </div>
          </div>
          {/* <h1 className="font-700">Step-2 :</h1>
          <h1 className="font-700">Step-3 :</h1> */}
        </div>
      </CustomTabPanel>
      <CustomTabPanel value={selectedTab} index={1}>
        Item Two
      </CustomTabPanel>
      <CustomTabPanel value={selectedTab} index={2}>
        Item Three
      </CustomTabPanel>
    </div>
  );
};

export default WidgetEmbedding;
