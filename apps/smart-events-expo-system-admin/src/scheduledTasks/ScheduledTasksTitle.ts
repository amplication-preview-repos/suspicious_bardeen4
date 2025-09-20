import { ScheduledTasks as TScheduledTasks } from "../api/scheduledTasks/ScheduledTasks";

export const SCHEDULEDTASKS_TITLE_FIELD = "taskName";

export const ScheduledTasksTitle = (record: TScheduledTasks): string => {
  return record.taskName?.toString() || String(record.id);
};
