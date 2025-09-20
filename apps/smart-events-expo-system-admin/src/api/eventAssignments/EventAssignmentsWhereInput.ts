import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";
import { EventsWhereUniqueInput } from "../events/EventsWhereUniqueInput";
import { StringFilter } from "../../util/StringFilter";
import { StringNullableFilter } from "../../util/StringNullableFilter";

export type EventAssignmentsWhereInput = {
  assignedAt?: DateTimeNullableFilter;
  event?: EventsWhereUniqueInput;
  id?: StringFilter;
  role?: "Option1";
  status?: "Option1";
  user?: StringNullableFilter;
};
