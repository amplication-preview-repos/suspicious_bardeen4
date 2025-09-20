import { EventsWhereUniqueInput } from "../events/EventsWhereUniqueInput";
import { StringFilter } from "../../util/StringFilter";
import { JsonFilter } from "../../util/JsonFilter";
import { StringNullableFilter } from "../../util/StringNullableFilter";
import { FloatNullableFilter } from "../../util/FloatNullableFilter";

export type UserTypeAnalyticsWhereInput = {
  event?: EventsWhereUniqueInput;
  id?: StringFilter;
  metadata?: JsonFilter;
  metricName?: StringNullableFilter;
  metricValue?: FloatNullableFilter;
  userType?: "Option1";
};
