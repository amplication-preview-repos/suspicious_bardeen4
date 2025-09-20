import { Events } from "../events/Events";
import { JsonValue } from "type-fest";

export type ScheduledTasks = {
  createdAt: Date;
  event?: Events | null;
  id: string;
  lastRunAt: Date | null;
  payload: JsonValue;
  runCount: number | null;
  scheduledTime: Date | null;
  status?: "Option1" | null;
  taskName: string | null;
  updatedAt: Date;
};
