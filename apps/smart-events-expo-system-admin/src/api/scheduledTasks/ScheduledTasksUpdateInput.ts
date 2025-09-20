import { EventsWhereUniqueInput } from "../events/EventsWhereUniqueInput";
import { InputJsonValue } from "../../types";

export type ScheduledTasksUpdateInput = {
  event?: EventsWhereUniqueInput | null;
  lastRunAt?: Date | null;
  payload?: InputJsonValue;
  runCount?: number | null;
  scheduledTime?: Date | null;
  status?: "Option1" | null;
  taskName?: string | null;
};
