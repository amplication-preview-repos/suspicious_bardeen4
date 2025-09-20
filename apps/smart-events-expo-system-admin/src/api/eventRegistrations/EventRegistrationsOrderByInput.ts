import { SortOrder } from "../../util/SortOrder";

export type EventRegistrationsOrderByInput = {
  checkInTime?: SortOrder;
  createdAt?: SortOrder;
  eventId?: SortOrder;
  extras?: SortOrder;
  form?: SortOrder;
  id?: SortOrder;
  status?: SortOrder;
  updatedAt?: SortOrder;
  user?: SortOrder;
};
