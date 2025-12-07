import { useSQLiteContext, type SQLiteDatabase } from "expo-sqlite";

type LogLevel = "INFO" | "ERROR";

export type StatusCode = "PEND" | "EXEC" | "DONE" | "ABAN";

export const log = (
  level: LogLevel,
  type: string,
  description: string
): void => {
  const message = `[${level}][${type}] ${description}`;
  if (level === "ERROR") {
    console.error(message);
  } else {
    console.log(message);
  }
};

export const useDatabase = (): SQLiteDatabase => useSQLiteContext();
