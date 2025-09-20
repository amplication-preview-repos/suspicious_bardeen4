import { EventRegistrations as TEventRegistrations } from "../api/eventRegistrations/EventRegistrations";

export const EVENTREGISTRATIONS_TITLE_FIELD = "form";

export const EventRegistrationsTitle = (
  record: TEventRegistrations
): string => {
  return record.form?.toString() || String(record.id);
};
