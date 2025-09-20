import { Events as TEvents } from "../api/events/Events";

export const EVENTS_TITLE_FIELD = "name";

export const EventsTitle = (record: TEvents): string => {
  return record.name?.toString() || String(record.id);
};
