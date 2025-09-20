import { EventsWhereUniqueInput } from "../events/EventsWhereUniqueInput";
import { InputJsonValue } from "../../types";

export type EventRegistrationsCreateInput = {
  checkInTime?: Date | null;
  event?: EventsWhereUniqueInput | null;
  extras?: InputJsonValue;
  form?: string | null;
  status?: "Option1" | null;
  user?: string | null;
};
