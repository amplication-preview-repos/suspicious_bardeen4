import { SortOrder } from "../../util/SortOrder";

export type TaskExecutionLogsOrderByInput = {
  createdAt?: SortOrder;
  errorField?: SortOrder;
  executionTime?: SortOrder;
  id?: SortOrder;
  output?: SortOrder;
  success?: SortOrder;
  task?: SortOrder;
  updatedAt?: SortOrder;
};
