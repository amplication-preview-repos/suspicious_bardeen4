import { StringNullableFilter } from "../../util/StringNullableFilter";
import { StringFilter } from "../../util/StringFilter";
import { BooleanNullableFilter } from "../../util/BooleanNullableFilter";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";

export type SystemAlertsWhereInput = {
  alertType?: StringNullableFilter;
  id?: StringFilter;
  message?: StringNullableFilter;
  relatedEvent?: StringNullableFilter;
  resolved?: BooleanNullableFilter;
  severity?: StringNullableFilter;
  timestamp?: DateTimeNullableFilter;
};
