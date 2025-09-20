import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";
import { EventsWhereUniqueInput } from "../events/EventsWhereUniqueInput";
import { JsonFilter } from "../../util/JsonFilter";
import { StringNullableFilter } from "../../util/StringNullableFilter";
import { StringFilter } from "../../util/StringFilter";

export type EventRegistrationsWhereInput = {
  checkInTime?: DateTimeNullableFilter;
  event?: EventsWhereUniqueInput;
  extras?: JsonFilter;
  form?: StringNullableFilter;
  id?: StringFilter;
  status?: "Option1";
  user?: StringNullableFilter;
};
