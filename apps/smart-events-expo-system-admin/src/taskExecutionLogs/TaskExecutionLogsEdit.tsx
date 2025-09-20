import * as React from "react";
import {
  Edit,
  SimpleForm,
  EditProps,
  TextInput,
  DateTimeInput,
  BooleanInput,
} from "react-admin";

export const TaskExecutionLogsEdit = (props: EditProps): React.ReactElement => {
  return (
    <Edit {...props}>
      <SimpleForm>
        <TextInput label="error" multiline source="errorField" />
        <DateTimeInput label="executionTime" source="executionTime" />
        <div />
        <BooleanInput label="success" source="success" />
        <TextInput label="task" source="task" />
      </SimpleForm>
    </Edit>
  );
};
