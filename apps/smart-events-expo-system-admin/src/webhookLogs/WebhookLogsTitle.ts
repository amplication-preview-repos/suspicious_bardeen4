import { WebhookLogs as TWebhookLogs } from "../api/webhookLogs/WebhookLogs";

export const WEBHOOKLOGS_TITLE_FIELD = "externalService";

export const WebhookLogsTitle = (record: TWebhookLogs): string => {
  return record.externalService?.toString() || String(record.id);
};
