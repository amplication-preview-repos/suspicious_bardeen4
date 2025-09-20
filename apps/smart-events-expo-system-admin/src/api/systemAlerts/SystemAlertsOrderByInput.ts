import { SortOrder } from "../../util/SortOrder";

export type SystemAlertsOrderByInput = {
  alertType?: SortOrder;
  createdAt?: SortOrder;
  id?: SortOrder;
  message?: SortOrder;
  relatedEvent?: SortOrder;
  resolved?: SortOrder;
  severity?: SortOrder;
  timestamp?: SortOrder;
  updatedAt?: SortOrder;
};
