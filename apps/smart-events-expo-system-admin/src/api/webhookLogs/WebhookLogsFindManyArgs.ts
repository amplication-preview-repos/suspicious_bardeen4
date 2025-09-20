import { WebhookLogsWhereInput } from "./WebhookLogsWhereInput";
import { WebhookLogsOrderByInput } from "./WebhookLogsOrderByInput";

export type WebhookLogsFindManyArgs = {
  where?: WebhookLogsWhereInput;
  orderBy?: Array<WebhookLogsOrderByInput>;
  skip?: number;
  take?: number;
};
