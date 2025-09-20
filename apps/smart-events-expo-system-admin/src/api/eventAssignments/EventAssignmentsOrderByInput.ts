import { SortOrder } from "../../util/SortOrder";

export type EventAssignmentsOrderByInput = {
  assignedAt?: SortOrder;
  createdAt?: SortOrder;
  eventId?: SortOrder;
  id?: SortOrder;
  role?: SortOrder;
  status?: SortOrder;
  updatedAt?: SortOrder;
  user?: SortOrder;
};
