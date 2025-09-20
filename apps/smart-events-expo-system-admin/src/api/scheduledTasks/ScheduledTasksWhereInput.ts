import { EventsWhereUniqueInput } from "../events/EventsWhereUniqueInput";
import { StringFilter } from "../../util/StringFilter";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";
import { JsonFilter } from "../../util/JsonFilter";
import { IntNullableFilter } from "../../util/IntNullableFilter";
import { StringNullableFilter } from "../../util/StringNullableFilter";

export type ScheduledTasksWhereInput = {
  event?: EventsWhereUniqueInput;
  id?: StringFilter;
  lastRunAt?: DateTimeNullableFilter;
  payload?: JsonFilter;
  runCount?: IntNullableFilter;
  scheduledTime?: DateTimeNullableFilter;
  status?: "Option1";
  taskName?: StringNullableFilter;
};
