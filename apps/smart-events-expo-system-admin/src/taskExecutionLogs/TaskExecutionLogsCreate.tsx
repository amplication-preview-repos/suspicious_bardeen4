import * as React from "react";
import {
  Create,
  SimpleForm,
  CreateProps,
  TextInput,
  DateTimeInput,
  BooleanInput,
} from "react-admin";

export const TaskExecutionLogsCreate = (
  props: CreateProps
): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <TextInput label="error" multiline source="errorField" />
        <DateTimeInput label="executionTime" source="executionTime" />
        <div />
        <BooleanInput label="success" source="success" />
        <TextInput label="task" source="task" />
      </SimpleForm>
    </Create>
  );
};
