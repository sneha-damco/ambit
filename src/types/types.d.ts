export type ElementConfig = {
  element: any;
  route: string;
  feature: string;
};

export type UseAppCreationReturnType = {
  isLoading: boolean;
  state: AppCreationStateType;
  setState: Dispatch<SetStateAction<AppCreationStateType>>;
  errState: IUseAppCreationErrState;
  setSelectedLLMs: (llms: any) => void;
  applicationLibrary: () => void;
  postApplication: () => void;
  previewWebAPICall: (selectedFile: any) => void;
  getApplicationDetails: (id: any) => Promise<any>; // TODO: Specify specific type if can here
  createOrEditApp: (allowEdit: boolean, app: any) => void; // TODO: Specify specific type if can here
  handleCancelOperation: () => void;
  handleProgressIncrement: () => void;
  handleProgressDecrement: () => void;
  handleAppChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  compareLLM: (payload: any) => void; // TODO: Specify specific type if can here
  toggleLLMSelection: (id: string) => void;
  toggleDeploymentSelection: (_id: string) => void;
  handleParamChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleGetDeploymentTypes: () => void;
  updateMyApplicationDetails: () => void;
  handleResetState: () => void;
  handleChangeTheme: (value: string) => void;
  handleChangeFont: (value: string) => void;
};


import { ReactComponentElement, Dispatch, SetStateAction } from "react";
import { ProgressStepsEnum } from "../utils/constant";

export interface IRouteProps {
  auth: {
    isAuthenticated: boolean;
    userInfo: IUserInfo | undefined;
  };
  children: ReactComponentElement;
  allowedRoles?: number[];
}

interface IApplication {
  id: string;
  template: string;
  description: string;
}

interface IAppConfig {
  isVoiceEnabled: boolean;
  isChatDownloadEnabled: boolean;
  isAudioResponseEnabled: boolean;
}

interface ILlmOptions {
  value: string;
  label: string;
}

interface IComparisonDataProps {
  llmName: string;
  response: string;
  processingTime: string;
  tokenLimit: string;
  trainingSetSize: string;
}

interface ILlmComparison {
  llmOptions: ILlmOptions[];
  comparisonData: IComparisonDataProps[];
  selectedLlms: string[];
  selectedResponse: string;
}

export interface IDeployments {
  _id: string;
  deployment_feature: {};
  deployment_type: string;
  description: string;
  is_active: boolean;
  is_deleted: boolean;
  updated_datetime: string;
}

interface IDeploymentType {
  deployments: IDeployments[];
  selectedDeploymentType: string;
  deploymentConfig: Record<string, any>; // Adjust the type based on the actual config structure
}
interface Feature {
  enable_voice_assistant: String;
  enable_download_chat: String;
  enable_audio_response: String;
}
export interface ApplicationLibrary {
  _id: String;
  application_name: String;
  created_datetime: String;
  description: String;
  features: Feature[];
  is_active: Boolean;
  is_deleted: Boolean;
  updated_datetime: String;
}
export interface ReviewType {
  selectedPath: String;
  selectedTheme: String;
  selectedHeader: String;
  selectedBodyFont: String;
  pageTitleContent: String;
}
export interface webConfig {
  logo?: "";
  serverLogoPath?: string;
  client_id?: number;
  fold_id?: string;
}
export interface IAppCreation {
  progressStep?: ProgressStepsEnum;
  isEdit: boolean;
  application: IApplication;
  appName: string;
  appDesc: string;
  selectedKnowledgeSource: any[];
  selectedApplicationLibrary: ApplicationLibrary;
  applicationLibrary: ApplicationLibrary[];
  selectedKnowledgeSource: any[]; // Adjust the type based on the actual knowledge source item type
  appConfig: {};
  // llmComparison: ILlmComparison;
  llmComparison: any; //TODO: Change as per the response
  deploymentType: IDeploymentType;
  reviewType: ReviewType;
}

export interface MyApplication {
  _id: string;
  application_description: string;
  application_type_name: string;
  application_name: string;
  created_by: string;
  created_datetime: string;
  deployment_id: string;
  deployment_type: string;
  is_active: boolean;
  updated_datetime: string;
}
export interface MyAppCreation {
  progressStep: MyAppProgressStepsEnum;
  isEdit: boolean;
  applications: MyApplication[];
  selectedMyApplication: {};
}

export interface IUserInfo {
  userId: number;
  token: string;
  role: string;
  username: string;
}

// Source Types

interface IRefreshConfig {
  frequency: FrequencyEnum;
  date: string;
  day: DayEnum;
  time: string;
}

interface IWebsite {
  sourceName: string;
  sourceDescription: string;
  url: string;
}

interface ICloudS3 {
  accessKeyId: string;
  secretAccessKey: string;
  folderPath: string;
}

interface ICloudAWS {
  s3: ICloudS3;
}

interface ICloudAzure {
  sas: string;
  storageAccountName: string;
  folderPath: string;
  endPoints: string;
}

interface ICloud {
  sourceName: string;
  sourceDescription: string;
  cloudType: CloudTypeEnum;
  cloudServiceType: CloudServiceTypeEnum;
  aws: ICloudAWS;
  azure: ICloudAzure;
}

interface IEmail {
  sourceName: string;
  sourceDescription: string;
  emailAdd: string;
  password: string;
  clientId: string;
  clientSecret: string;
  tenantId: string;
  scope: string;
  userId: string;
  subjectFilter: string;
  senderFilter: string;
  keywordFilter: string;
}

interface ILocal {
  sourceName: string;
  sourceDescription: string;
  file: {};
}

interface IDatabase {
  sourceName: string;
  sourceDescription: string;
  dbType: DbTypeEnum;
  host: string;
  port: number;
  dbName: string;
  username: string;
  password: string;
}

export interface INewSource {
  sourceType: SourceTypeEnum;
  website: IWebsite;
  cloud: ICloud;
  email: IEmail;
  local: ILocal;
  database: IDatabase;
  refreshConfig: IRefreshConfig;
}

export interface ISource {
  state: INewSource;
  isLoading: boolean;
  errState: any;
  handleCancelClick: () => void;
  handleSourceTypeChange: (sourceType: SourceTypeEnum) => void;
  handleRefreshParamChange: (e: any) => void;
  handleAwsParamChange: (e: any) => void;
  handleParamChange: (e: any) => void;
  addSource: () => void;
}

export type ComparisonDataItem = {
  llmName?: string;
  response?: string;
  processingTime?: number;
  tokenLimit?: string;
  trainingSetSize?: string;
  key: string;
  id?: string;
};

export type LLMComparisonItem = {
  instruction?: string;
  query?: string;
  comparisonData?: ComparisonDataItem[];
  selectedLLMs?: {};
  selectedLLM?: {
    model?: string;
    key?: string;
    label?: string;
  };
  security_key?: string;
  temperature?: number;
  top_k?: number;
  top_p?: number;
};

export type AppCreationStateType = {
  _id?: string;
  application_type_id?: string;
  progressStep?: ProgressStepsEnum;
  previewWebConfig: webConfig;
  iframeKey: number;
  isEdit?: boolean;
  application?: {
    id?: string;
    template?: string;
    description?: string;
  };
  appName?: string;
  appDesc?: string;
  selectedKnowledgeSource?: any[]; // TODO: Specify specific type if can here.
  selectedApplicationLibrary?: Record<string, any>; // TODO: Specify specific type if can here.
  applicationLibrary?: ApplicationLibraryItem[];
  appConfig?: Record<string, any>; // TODO: Specify specific type if can here.
  llmComparison?: LLMComparisonItem;
  deploymentType?: {
    deployments?: any[]; // TODO: Specify specific type if can here.
    selectedDeploymentType?: string;
    selectedDeploymentTypeId?: string;
    deploymentConfig?: Record<string, any>; // TODO: Specify specific type if can here.
  };
  reviewType?: ReviewTypeItem;
  theme: string;
  font: string;
};

interface IUseAppCreationErrState {
  appName: boolean;
  appDesc: boolean;
}

export type UseAppCreationReturnType = {
  isLoading: boolean;
  state: AppCreationStateType;
  setState: Dispatch<SetStateAction<AppCreationStateType>>;
  errState: IUseAppCreationErrState;
  setSelectedLLMs: (llms: any) => void;
  applicationLibrary: () => void;
  postApplication: () => void;
  previewWebAPICall: (selectedFile: any) => void;
  getApplicationDetails: (id: any) => Promise<any>; // TODO: Specify specific type if can here
  createOrEditApp: (allowEdit: boolean, app: any) => void; // TODO: Specify specific type if can here
  handleCancelOperation: () => void;
  handleProgressIncrement: () => void;
  handleProgressDecrement: () => void;
  handleAppChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  compareLLM: (payload: any) => void; // TODO: Specify specific type if can here
  toggleLLMSelection: (id: string) => void;
  toggleDeploymentSelection: (_id: string) => void;
  handleParamChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleGetDeploymentTypes: () => void;
  updateMyApplicationDetails: () => void;
  handleResetState: () => void;
  handleChangeTheme: (value: string) => void;
  handleChangeFont: (value: string) => void;
};

export interface Status {
  completionStatus: string;
  completionTime: string;
  step: number;
  stepName: string;
}
