import { ToastTypeEnum } from "./constant";
import { ComparisonDataItem } from "../types/types";
import { showErrorToast, showSuccessToast } from "../store/action-creators";
import { v4 as uuidv4 } from 'uuid';
import { QueryType } from "../pages/Chatbot/constants";
import { getCurrentDateTimeString } from './convertToPythonDate'

export const fetchCurrentDate = (): string => {
  const stamp = new Date();
  let date = stamp.getDate().toString();
  let month = (stamp.getMonth() + 1).toString();
  const year = stamp.getFullYear();
  date = date?.length === 1 ? `0${date}` : date;
  month = month?.length === 1 ? `0${month}` : month;
  return `${year}-${month}-${date}`;
};

export const fetchCurrentTime = (): string => {
  const stamp = new Date();
  let hour = stamp.getHours().toString();
  let minute = stamp.getMinutes().toString();
  hour = hour?.length === 1 ? `0${hour}` : hour;
  minute = minute?.length === 1 ? `0${minute}` : minute;
  return `${hour}:${minute}`;
};

export const toastMessage = (
  dispatch: any,
  type: ToastTypeEnum,
  message: string
): void => {
  if (type === ToastTypeEnum?.SUCCESS) {
    dispatch(showSuccessToast(message));
  } else if (type === ToastTypeEnum?.ERROR) {
    dispatch(showErrorToast(message));
  }
};

export const objectValidation = (dispatch: any, object: any, optional: string[]): boolean => {
  try {
    let flag = false;
    Object.keys(object).map((key: any) => {
      if (
        !optional.includes(key) &&
        object[key]?.trim() === "" ||
        object[key]?.trim() === 0 ||
        object[key] === false
      ) {
        flag = true;
        return;
      }
      return;
    });
    return flag;
  } catch (err: any) {
    dispatch(showErrorToast("Unable to add source!"));
    return false;
  }
};

export const convertSnakeToTitleCase = (input: string): string => {
  var words = input.split("_");
  let modifiedWords: Array<string> = [];
  words.forEach((element) => {
    modifiedWords.push(
      element[0]?.toUpperCase() + element.slice(1, element.length)
    );
  });
  return modifiedWords.join(" ");
};

export const CapitalizeEachWord = (input: string): string => {
  var words = input.split(" ");
  let CapitalizedWords: Array<string> = [];
  words.forEach((element) => {
    CapitalizedWords.push(
      element[0]?.toUpperCase() + element.slice(1, element.length)
    );
  });
  return CapitalizedWords.join(" ");
};

// export const convertBytestoMegaBytes = (size: string | number): string => {
//   const decimals = 2;
//   const k = 1024;
//   const dm = decimals < 0 ? 0 : decimals;
//   const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
//   let _sizeInBytes = size;
  

//   if (size && (typeof size === "string" || typeof size === "number")) {
//     _sizeInBytes = parseInt("" + size);
//     const i = Math.floor(Math.log(_sizeInBytes) / Math.log(k));
//     return (
//       parseFloat((_sizeInBytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i]
//     );
//   }
//   return "-";
// };

export const convertBytestoMegaBytes = (size: string | number): string => {
  const decimals = 2;
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];

  const _sizeInBytes = parseFloat(size as string);

  if (isNaN(_sizeInBytes) || _sizeInBytes <= 0) return "-";

  const i = Math.floor(Math.log(_sizeInBytes) / Math.log(k));
  const sizeFormatted = (_sizeInBytes / Math.pow(k, i)).toFixed(decimals);
  return `${sizeFormatted} ${sizes[i]}`;
};


export const convertToLLMComparisionArray = (
  input: Record<string, any>,
  allLlms: Array<any>
): ComparisonDataItem[] => {
  return Object.entries(input).map(([serviceName, serviceDetails]) => {
    const { processing_time, response, token_limit, training_set_size } =
      serviceDetails;

    return {
      llmName: serviceName,
      response,
      processingTime: processing_time,
      tokenLimit: token_limit,
      trainingSetSize: training_set_size,
      id: serviceName.toLowerCase(),
      key: allLlms?.find((x) => x.model == serviceName)?.key,
    };
  });
};

export const dateTimeConverted = (timestamp: number) => {
  if (!timestamp) return "-";

  const date = new Date(timestamp * 1000);
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(date);
  return formattedDate;
};
export { showSuccessToast, showErrorToast };


export const handleInitiateChat = (newConversationId: string) => {
  return {
    _id: uuidv4(),
    content:
      'Greetings, I am Damco Insurance AI Assistant! Please ask anything about Damco Insurance, our products and service offerings. I would be happy to assist you.',
    conversation_id: newConversationId,
    created_at: getCurrentDateTimeString(),
    recipient: QueryType.USER,
    sender: QueryType.BOT,
    session_id: uuidv4(),
    type: 'greeting', // Optional: helps identify later
    updated_at: getCurrentDateTimeString(),
    username: '',
  };
};

export const isTokenExpired=(token: string)=> {
  // try {
  //   const payload = JSON.parse(atob(token.split('.')[1]));
  //   return payload.exp * 1000 < Date.now(); // exp is in seconds
  // } catch (e) {
  //   return true;
  // }
}