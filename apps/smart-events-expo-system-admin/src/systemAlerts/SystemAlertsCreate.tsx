import * as React from "react";
import {
  Create,
  SimpleForm,
  CreateProps,
  TextInput,
  BooleanInput,
  DateTimeInput,
} from "react-admin";

export const SystemAlertsCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <TextInput label="alertType" source="alertType" />
        <TextInput label="message" multiline source="message" />
        <TextInput label="relatedEvent" source="relatedEvent" />
        <BooleanInput label="resolved" source="resolved" />
        <TextInput label="severity" source="severity" />
        <DateTimeInput label="timestamp" source="timestamp" />
      </SimpleForm>
    </Create>
  );
};
