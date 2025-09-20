import { TaskExecutionLogsWhereInput } from "./TaskExecutionLogsWhereInput";
import { TaskExecutionLogsOrderByInput } from "./TaskExecutionLogsOrderByInput";

export type TaskExecutionLogsFindManyArgs = {
  where?: TaskExecutionLogsWhereInput;
  orderBy?: Array<TaskExecutionLogsOrderByInput>;
  skip?: number;
  take?: number;
};
