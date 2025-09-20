import * as React from "react";

import {
  Show,
  SimpleShowLayout,
  ShowProps,
  DateField,
  TextField,
  ReferenceManyField,
  Datagrid,
  ReferenceField,
  BooleanField,
} from "react-admin";

import { EVENTS_TITLE_FIELD } from "./EventsTitle";

export const EventsShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
        <DateField source="createdAt" label="Created At" />
        <TextField label="description" source="description" />
        <TextField label="endDate" source="endDate" />
        <TextField label="ID" source="id" />
        <TextField label="location" source="location" />
        <TextField label="metadata" source="metadata" />
        <TextField label="name" source="name" />
        <TextField label="organizer" source="organizer" />
        <TextField label="startDate" source="startDate" />
        <TextField label="status" source="status" />
        <DateField source="updatedAt" label="Updated At" />
        <ReferenceManyField
          reference="EventAssignments"
          target="eventId"
          label="event_assignmentsItems"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <TextField label="assignedAt" source="assignedAt" />
            <DateField source="createdAt" label="Created At" />
            <ReferenceField label="event" source="events.id" reference="Events">
              <TextField source={EVENTS_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="ID" source="id" />
            <TextField label="role" source="role" />
            <TextField label="status" source="status" />
            <DateField source="updatedAt" label="Updated At" />
            <TextField label="user" source="user" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="EventRegistrations"
          target="eventId"
          label="event_registrationsItems"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <TextField label="checkInTime" source="checkInTime" />
            <DateField source="createdAt" label="Created At" />
            <ReferenceField label="event" source="events.id" reference="Events">
              <TextField source={EVENTS_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="extras" source="extras" />
            <TextField label="form" source="form" />
            <TextField label="ID" source="id" />
            <TextField label="status" source="status" />
            <DateField source="updatedAt" label="Updated At" />
            <TextField label="user" source="user" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="RegistrationForms"
          target="eventId"
          label="registration_formsItems"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <DateField source="createdAt" label="Created At" />
            <ReferenceField label="event" source="events.id" reference="Events">
              <TextField source={EVENTS_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="formSchema" source="formSchema" />
            <TextField label="ID" source="id" />
            <BooleanField label="isActive" source="isActive" />
            <DateField source="updatedAt" label="Updated At" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="ScheduledTasks"
          target="eventId"
          label="scheduled_tasksItems"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <DateField source="createdAt" label="Created At" />
            <ReferenceField label="event" source="events.id" reference="Events">
              <TextField source={EVENTS_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="ID" source="id" />
            <TextField label="lastRunAt" source="lastRunAt" />
            <TextField label="payload" source="payload" />
            <TextField label="runCount" source="runCount" />
            <TextField label="scheduledTime" source="scheduledTime" />
            <TextField label="status" source="status" />
            <TextField label="taskName" source="taskName" />
            <DateField source="updatedAt" label="Updated At" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="UserTypeAnalytics"
          target="eventId"
          label="user_type_analyticsItems"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <DateField source="createdAt" label="Created At" />
            <ReferenceField label="event" source="events.id" reference="Events">
              <TextField source={EVENTS_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="ID" source="id" />
            <TextField label="metadata" source="metadata" />
            <TextField label="metricName" source="metricName" />
            <TextField label="metricValue" source="metricValue" />
            <DateField source="updatedAt" label="Updated At" />
            <TextField label="userType" source="userType" />
          </Datagrid>
        </ReferenceManyField>
        <ReferenceManyField
          reference="WebhookLogs"
          target="eventId"
          label="webhook_logsItems"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <DateField source="createdAt" label="Created At" />
            <TextField label="errorMessage" source="errorMessage" />
            <ReferenceField label="event" source="events.id" reference="Events">
              <TextField source={EVENTS_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="externalService" source="externalService" />
            <TextField label="ID" source="id" />
            <TextField label="payload" source="payload" />
            <TextField label="response" source="response" />
            <TextField label="statusCode" source="statusCode" />
            <TextField label="timestamp" source="timestamp" />
            <DateField source="updatedAt" label="Updated At" />
            <TextField label="webhookEvent" source="webhookEvent" />
          </Datagrid>
        </ReferenceManyField>
      </SimpleShowLayout>
    </Show>
  );
};
