import { EventAssignments } from "../eventAssignments/EventAssignments";
import { EventRegistrations } from "../eventRegistrations/EventRegistrations";
import { JsonValue } from "type-fest";
import { RegistrationForms } from "../registrationForms/RegistrationForms";
import { ScheduledTasks } from "../scheduledTasks/ScheduledTasks";
import { UserTypeAnalytics } from "../userTypeAnalytics/UserTypeAnalytics";
import { WebhookLogs } from "../webhookLogs/WebhookLogs";

export type Events = {
  createdAt: Date;
  description: string | null;
  endDate: Date | null;
  eventAssignmentsItems?: Array<EventAssignments>;
  eventRegistrationsItems?: Array<EventRegistrations>;
  id: string;
  location: string | null;
  metadata: JsonValue;
  name: string | null;
  organizer: string | null;
  registrationFormsItems?: Array<RegistrationForms>;
  scheduledTasksItems?: Array<ScheduledTasks>;
  startDate: Date | null;
  status?: "Option1" | null;
  updatedAt: Date;
  userTypeAnalyticsItems?: Array<UserTypeAnalytics>;
  webhookLogsItems?: Array<WebhookLogs>;
};
