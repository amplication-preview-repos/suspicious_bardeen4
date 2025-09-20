import * as React from "react";
import {
  Edit,
  SimpleForm,
  EditProps,
  TextInput,
  BooleanInput,
  DateTimeInput,
} from "react-admin";

export const SystemAlertsEdit = (props: EditProps): React.ReactElement => {
  return (
    <Edit {...props}>
      <SimpleForm>
        <TextInput label="alertType" source="alertType" />
        <TextInput label="message" multiline source="message" />
        <TextInput label="relatedEvent" source="relatedEvent" />
        <BooleanInput label="resolved" source="resolved" />
        <TextInput label="severity" source="severity" />
        <DateTimeInput label="timestamp" source="timestamp" />
      </SimpleForm>
    </Edit>
  );
};
