import { ScheduledTasksWhereInput } from "./ScheduledTasksWhereInput";
import { ScheduledTasksOrderByInput } from "./ScheduledTasksOrderByInput";

export type ScheduledTasksFindManyArgs = {
  where?: ScheduledTasksWhereInput;
  orderBy?: Array<ScheduledTasksOrderByInput>;
  skip?: number;
  take?: number;
};
