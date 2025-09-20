import { SortOrder } from "../../util/SortOrder";

export type UserTypeAnalyticsOrderByInput = {
  createdAt?: SortOrder;
  eventId?: SortOrder;
  id?: SortOrder;
  metadata?: SortOrder;
  metricName?: SortOrder;
  metricValue?: SortOrder;
  updatedAt?: SortOrder;
  userType?: SortOrder;
};
