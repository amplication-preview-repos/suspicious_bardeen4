import { EventAssignmentsUpdateManyWithoutEventsItemsInput } from "./EventAssignmentsUpdateManyWithoutEventsItemsInput";
import { EventRegistrationsUpdateManyWithoutEventsItemsInput } from "./EventRegistrationsUpdateManyWithoutEventsItemsInput";
import { InputJsonValue } from "../../types";
import { RegistrationFormsUpdateManyWithoutEventsItemsInput } from "./RegistrationFormsUpdateManyWithoutEventsItemsInput";
import { ScheduledTasksUpdateManyWithoutEventsItemsInput } from "./ScheduledTasksUpdateManyWithoutEventsItemsInput";
import { UserTypeAnalyticsUpdateManyWithoutEventsItemsInput } from "./UserTypeAnalyticsUpdateManyWithoutEventsItemsInput";
import { WebhookLogsUpdateManyWithoutEventsItemsInput } from "./WebhookLogsUpdateManyWithoutEventsItemsInput";

export type EventsUpdateInput = {
  description?: string | null;
  endDate?: Date | null;
  eventAssignmentsItems?: EventAssignmentsUpdateManyWithoutEventsItemsInput;
  eventRegistrationsItems?: EventRegistrationsUpdateManyWithoutEventsItemsInput;
  location?: string | null;
  metadata?: InputJsonValue;
  name?: string | null;
  organizer?: string | null;
  registrationFormsItems?: RegistrationFormsUpdateManyWithoutEventsItemsInput;
  scheduledTasksItems?: ScheduledTasksUpdateManyWithoutEventsItemsInput;
  startDate?: Date | null;
  status?: "Option1" | null;
  userTypeAnalyticsItems?: UserTypeAnalyticsUpdateManyWithoutEventsItemsInput;
  webhookLogsItems?: WebhookLogsUpdateManyWithoutEventsItemsInput;
};
