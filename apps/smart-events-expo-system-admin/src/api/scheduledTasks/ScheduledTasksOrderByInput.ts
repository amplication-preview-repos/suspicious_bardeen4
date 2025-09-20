import { SortOrder } from "../../util/SortOrder";

export type ScheduledTasksOrderByInput = {
  createdAt?: SortOrder;
  eventId?: SortOrder;
  id?: SortOrder;
  lastRunAt?: SortOrder;
  payload?: SortOrder;
  runCount?: SortOrder;
  scheduledTime?: SortOrder;
  status?: SortOrder;
  taskName?: SortOrder;
  updatedAt?: SortOrder;
};
