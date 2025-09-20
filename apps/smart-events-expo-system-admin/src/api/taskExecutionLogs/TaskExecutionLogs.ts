import { JsonValue } from "type-fest";

export type TaskExecutionLogs = {
  createdAt: Date;
  errorField: string | null;
  executionTime: Date | null;
  id: string;
  output: JsonValue;
  success: boolean | null;
  task: string | null;
  updatedAt: Date;
};
