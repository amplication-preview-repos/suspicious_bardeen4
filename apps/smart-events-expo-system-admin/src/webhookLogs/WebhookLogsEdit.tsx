import * as React from "react";

import {
  Edit,
  SimpleForm,
  EditProps,
  TextInput,
  ReferenceInput,
  SelectInput,
  NumberInput,
  DateTimeInput,
} from "react-admin";

import { EventsTitle } from "../events/EventsTitle";

export const WebhookLogsEdit = (props: EditProps): React.ReactElement => {
  return (
    <Edit {...props}>
      <SimpleForm>
        <TextInput label="errorMessage" multiline source="errorMessage" />
        <ReferenceInput source="event.id" reference="Events" label="event">
          <SelectInput optionText={EventsTitle} />
        </ReferenceInput>
        <TextInput label="externalService" source="externalService" />
        <div />
        <div />
        <NumberInput step={1} label="statusCode" source="statusCode" />
        <DateTimeInput label="timestamp" source="timestamp" />
        <TextInput label="webhookEvent" source="webhookEvent" />
      </SimpleForm>
    </Edit>
  );
};
