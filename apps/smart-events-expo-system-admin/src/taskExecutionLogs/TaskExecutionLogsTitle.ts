import { TaskExecutionLogs as TTaskExecutionLogs } from "../api/taskExecutionLogs/TaskExecutionLogs";

export const TASKEXECUTIONLOGS_TITLE_FIELD = "task";

export const TaskExecutionLogsTitle = (record: TTaskExecutionLogs): string => {
  return record.task?.toString() || String(record.id);
};
