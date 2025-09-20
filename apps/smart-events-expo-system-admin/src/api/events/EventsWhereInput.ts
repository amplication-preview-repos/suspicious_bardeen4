import { StringNullableFilter } from "../../util/StringNullableFilter";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";
import { EventAssignmentsListRelationFilter } from "../eventAssignments/EventAssignmentsListRelationFilter";
import { EventRegistrationsListRelationFilter } from "../eventRegistrations/EventRegistrationsListRelationFilter";
import { StringFilter } from "../../util/StringFilter";
import { JsonFilter } from "../../util/JsonFilter";
import { RegistrationFormsListRelationFilter } from "../registrationForms/RegistrationFormsListRelationFilter";
import { ScheduledTasksListRelationFilter } from "../scheduledTasks/ScheduledTasksListRelationFilter";
import { UserTypeAnalyticsListRelationFilter } from "../userTypeAnalytics/UserTypeAnalyticsListRelationFilter";
import { WebhookLogsListRelationFilter } from "../webhookLogs/WebhookLogsListRelationFilter";

export type EventsWhereInput = {
  description?: StringNullableFilter;
  endDate?: DateTimeNullableFilter;
  eventAssignmentsItems?: EventAssignmentsListRelationFilter;
  eventRegistrationsItems?: EventRegistrationsListRelationFilter;
  id?: StringFilter;
  location?: StringNullableFilter;
  metadata?: JsonFilter;
  name?: StringNullableFilter;
  organizer?: StringNullableFilter;
  registrationFormsItems?: RegistrationFormsListRelationFilter;
  scheduledTasksItems?: ScheduledTasksListRelationFilter;
  startDate?: DateTimeNullableFilter;
  status?: "Option1";
  userTypeAnalyticsItems?: UserTypeAnalyticsListRelationFilter;
  webhookLogsItems?: WebhookLogsListRelationFilter;
};
