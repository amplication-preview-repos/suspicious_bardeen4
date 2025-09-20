import { EventsWhereUniqueInput } from "../events/EventsWhereUniqueInput";

export type EventAssignmentsCreateInput = {
  assignedAt?: Date | null;
  event?: EventsWhereUniqueInput | null;
  role?: "Option1" | null;
  status?: "Option1" | null;
  user?: string | null;
};
