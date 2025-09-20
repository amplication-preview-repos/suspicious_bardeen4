import { InputJsonValue } from "../../types";

export type TaskExecutionLogsUpdateInput = {
  errorField?: string | null;
  executionTime?: Date | null;
  output?: InputJsonValue;
  success?: boolean | null;
  task?: string | null;
};
