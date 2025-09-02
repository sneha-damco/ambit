export enum ToastTypeEnum {
  SUCCESS = "success",
  ERROR = "error",
  WARN = "warning",
}

export enum ProgressStepsEnum {
  APP_LIBRARY = -1,
  BASIC_DETAILS = 0,
  APP_CONFIGURATION = 1,
  COMPARE_LLM = 2,
  SELECT_DEPLOYMENT = 3,
  REVIEW_APP = 4,
  COMPLETED = 5,
}

export enum MyAppProgressStepsEnum {
  MY_APP_LIBRARY = -1,
  BASIC_DETAILS = 0,
}

export enum SourceTypeEnum {
  WEBSITE = "Website",
  CLOUD = "Cloud",
  EMAIL = "Email",
  LOCAL = "Local",
  DATABASE = "Database",
}

export enum DayEnum {
  SUNDAY = 0,
  MONDAY = 1,
  TUESDAY = 2,
  WEDNESDAY = 3,
  THURSDAY = 4,
  FRIDAY = 5,
  SATURDAY = 6,
}

export enum FrequencyEnum {
  DAILY = "daily",
  WEEKLY = "weekly",
  MONTHLY = "monthly",
  QUARTERLY = "quarterly",
  YEARLY = "yearly",
}

export enum CloudServiceTypeEnum {
  S3 = "s3",
}

export enum CloudTypeEnum {
  AWS = "aws",
  AZURE = "azure",
  GCP = "gcp",
}

export const cloudServices = {
  aws: ["S3", "EC2"],
  azure: ["Blob Storage", "Virtual Machines"],
  gcp: ["Cloud Storage", "Compute Engine"],
};

export enum DbTypeEnum {
  SQL = "sql",
  NOSQL = "nosql",
}

export const dbNames = {
  sql: ["mysql", "postgresql"],
  nosql: ["mongodb", "cassandra", "reddis"],
};

export const LLMOptions = [
  {
    label: "OpenAI ChatGPT (GPT-3.5 Turbo)",
    value: "chatgpt-3.5-turbo",
  },
  {
    label: "OpenAI ChatGPT (GPT-4)",
    value: "chatgpt-4",
  },
  {
    label: "Meta (Llama3)",
    value: "llama-3",
  },
  {
    label: "Google (Gemini)",
    value: "gemini",
  },
  {
    label: "LIama2 (Custom)",
    value: "custom",
  },
  {
    label: "Claude 3.5 Sonnet",
    value: "claude-3-5-sonnet-20240620",
  },
];

export const LLMOptionsCardIds = ["card1", "card2", "card3", "card4"];
