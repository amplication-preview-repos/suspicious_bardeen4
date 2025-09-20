import { StringNullableFilter } from "../../util/StringNullableFilter";
import { EventsWhereUniqueInput } from "../events/EventsWhereUniqueInput";
import { StringFilter } from "../../util/StringFilter";
import { JsonFilter } from "../../util/JsonFilter";
import { IntNullableFilter } from "../../util/IntNullableFilter";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";

export type WebhookLogsWhereInput = {
  errorMessage?: StringNullableFilter;
  event?: EventsWhereUniqueInput;
  externalService?: StringNullableFilter;
  id?: StringFilter;
  payload?: JsonFilter;
  response?: JsonFilter;
  statusCode?: IntNullableFilter;
  timestamp?: DateTimeNullableFilter;
  webhookEvent?: StringNullableFilter;
};
