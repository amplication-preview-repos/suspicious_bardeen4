import { EventRegistrationsWhereInput } from "./EventRegistrationsWhereInput";
import { EventRegistrationsOrderByInput } from "./EventRegistrationsOrderByInput";

export type EventRegistrationsFindManyArgs = {
  where?: EventRegistrationsWhereInput;
  orderBy?: Array<EventRegistrationsOrderByInput>;
  skip?: number;
  take?: number;
};
