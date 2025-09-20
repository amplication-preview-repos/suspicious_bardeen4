import { Events } from "../events/Events";
import { JsonValue } from "type-fest";

export type WebhookLogs = {
  createdAt: Date;
  errorMessage: string | null;
  event?: Events | null;
  externalService: string | null;
  id: string;
  payload: JsonValue;
  response: JsonValue;
  statusCode: number | null;
  timestamp: Date | null;
  updatedAt: Date;
  webhookEvent: string | null;
};
