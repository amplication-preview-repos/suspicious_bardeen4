import { SortOrder } from "../../util/SortOrder";

export type WebhookLogsOrderByInput = {
  createdAt?: SortOrder;
  errorMessage?: SortOrder;
  eventId?: SortOrder;
  externalService?: SortOrder;
  id?: SortOrder;
  payload?: SortOrder;
  response?: SortOrder;
  statusCode?: SortOrder;
  timestamp?: SortOrder;
  updatedAt?: SortOrder;
  webhookEvent?: SortOrder;
};
