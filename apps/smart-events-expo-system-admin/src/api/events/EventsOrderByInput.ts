import { SortOrder } from "../../util/SortOrder";

export type EventsOrderByInput = {
  createdAt?: SortOrder;
  description?: SortOrder;
  endDate?: SortOrder;
  id?: SortOrder;
  location?: SortOrder;
  metadata?: SortOrder;
  name?: SortOrder;
  organizer?: SortOrder;
  startDate?: SortOrder;
  status?: SortOrder;
  updatedAt?: SortOrder;
};
