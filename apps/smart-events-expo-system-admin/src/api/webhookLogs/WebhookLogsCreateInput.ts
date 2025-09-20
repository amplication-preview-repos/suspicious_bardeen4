import { EventsWhereUniqueInput } from "../events/EventsWhereUniqueInput";
import { InputJsonValue } from "../../types";

export type WebhookLogsCreateInput = {
  errorMessage?: string | null;
  event?: EventsWhereUniqueInput | null;
  externalService?: string | null;
  payload?: InputJsonValue;
  response?: InputJsonValue;
  statusCode?: number | null;
  timestamp?: Date | null;
  webhookEvent?: string | null;
};
