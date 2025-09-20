import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  TextInput,
  DateTimeInput,
  ReferenceArrayInput,
  SelectArrayInput,
  SelectInput,
} from "react-admin";

import { EventAssignmentsTitle } from "../eventAssignments/EventAssignmentsTitle";
import { EventRegistrationsTitle } from "../eventRegistrations/EventRegistrationsTitle";
import { RegistrationFormsTitle } from "../registrationForms/RegistrationFormsTitle";
import { ScheduledTasksTitle } from "../scheduledTasks/ScheduledTasksTitle";
import { UserTypeAnalyticsTitle } from "../userTypeAnalytics/UserTypeAnalyticsTitle";
import { WebhookLogsTitle } from "../webhookLogs/WebhookLogsTitle";

export const EventsCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <TextInput label="description" multiline source="description" />
        <DateTimeInput label="endDate" source="endDate" />
        <ReferenceArrayInput
          source="eventAssignmentsItems"
          reference="EventAssignments"
        >
          <SelectArrayInput
            optionText={EventAssignmentsTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceArrayInput
          source="eventRegistrationsItems"
          reference="EventRegistrations"
        >
          <SelectArrayInput
            optionText={EventRegistrationsTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <TextInput label="location" source="location" />
        <div />
        <TextInput label="name" source="name" />
        <TextInput label="organizer" source="organizer" />
        <ReferenceArrayInput
          source="registrationFormsItems"
          reference="RegistrationForms"
        >
          <SelectArrayInput
            optionText={RegistrationFormsTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceArrayInput
          source="scheduledTasksItems"
          reference="ScheduledTasks"
        >
          <SelectArrayInput
            optionText={ScheduledTasksTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <DateTimeInput label="startDate" source="startDate" />
        <SelectInput
          source="status"
          label="status"
          choices={[{ label: "Option 1", value: "Option1" }]}
          optionText="label"
          allowEmpty
          optionValue="value"
        />
        <ReferenceArrayInput
          source="userTypeAnalyticsItems"
          reference="UserTypeAnalytics"
        >
          <SelectArrayInput
            optionText={UserTypeAnalyticsTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceArrayInput source="webhookLogsItems" reference="WebhookLogs">
          <SelectArrayInput
            optionText={WebhookLogsTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
      </SimpleForm>
    </Create>
  );
};
