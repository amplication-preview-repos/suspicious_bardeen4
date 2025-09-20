import { Events } from "../events/Events";
import { JsonValue } from "type-fest";

export type EventRegistrations = {
  checkInTime: Date | null;
  createdAt: Date;
  event?: Events | null;
  extras: JsonValue;
  form: string | null;
  id: string;
  status?: "Option1" | null;
  updatedAt: Date;
  user: string | null;
};
