import { EventAssignments as TEventAssignments } from "../api/eventAssignments/EventAssignments";

export const EVENTASSIGNMENTS_TITLE_FIELD = "user";

export const EventAssignmentsTitle = (record: TEventAssignments): string => {
  return record.user?.toString() || String(record.id);
};
