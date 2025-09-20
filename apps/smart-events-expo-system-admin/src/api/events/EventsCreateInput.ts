import { EventAssignmentsCreateNestedManyWithoutEventsItemsInput } from "./EventAssignmentsCreateNestedManyWithoutEventsItemsInput";
import { EventRegistrationsCreateNestedManyWithoutEventsItemsInput } from "./EventRegistrationsCreateNestedManyWithoutEventsItemsInput";
import { InputJsonValue } from "../../types";
import { RegistrationFormsCreateNestedManyWithoutEventsItemsInput } from "./RegistrationFormsCreateNestedManyWithoutEventsItemsInput";
import { ScheduledTasksCreateNestedManyWithoutEventsItemsInput } from "./ScheduledTasksCreateNestedManyWithoutEventsItemsInput";
import { UserTypeAnalyticsCreateNestedManyWithoutEventsItemsInput } from "./UserTypeAnalyticsCreateNestedManyWithoutEventsItemsInput";
import { WebhookLogsCreateNestedManyWithoutEventsItemsInput } from "./WebhookLogsCreateNestedManyWithoutEventsItemsInput";

export type EventsCreateInput = {
  description?: string | null;
  endDate?: Date | null;
  eventAssignmentsItems?: EventAssignmentsCreateNestedManyWithoutEventsItemsInput;
  eventRegistrationsItems?: EventRegistrationsCreateNestedManyWithoutEventsItemsInput;
  location?: string | null;
  metadata?: InputJsonValue;
  name?: string | null;
  organizer?: string | null;
  registrationFormsItems?: RegistrationFormsCreateNestedManyWithoutEventsItemsInput;
  scheduledTasksItems?: ScheduledTasksCreateNestedManyWithoutEventsItemsInput;
  startDate?: Date | null;
  status?: "Option1" | null;
  userTypeAnalyticsItems?: UserTypeAnalyticsCreateNestedManyWithoutEventsItemsInput;
  webhookLogsItems?: WebhookLogsCreateNestedManyWithoutEventsItemsInput;
};
