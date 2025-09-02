import { Dayjs } from "dayjs";

export const formatDayjsDate = (timestamp: Dayjs | null) => {
  const date = new Date(timestamp?.toDate() ?? "");

  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");

  const newDate = `${year}-${month}-${day}`;

  return newDate;
};
