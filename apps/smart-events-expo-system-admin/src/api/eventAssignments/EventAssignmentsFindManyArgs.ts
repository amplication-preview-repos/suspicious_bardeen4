import { EventAssignmentsWhereInput } from "./EventAssignmentsWhereInput";
import { EventAssignmentsOrderByInput } from "./EventAssignmentsOrderByInput";

export type EventAssignmentsFindManyArgs = {
  where?: EventAssignmentsWhereInput;
  orderBy?: Array<EventAssignmentsOrderByInput>;
  skip?: number;
  take?: number;
};
