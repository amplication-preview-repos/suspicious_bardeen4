import * as React from "react";
import {
  Show,
  SimpleShowLayout,
  ShowProps,
  DateField,
  TextField,
  BooleanField,
} from "react-admin";

export const TaskExecutionLogsShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
        <DateField source="createdAt" label="Created At" />
        <TextField label="error" source="errorField" />
        <TextField label="executionTime" source="executionTime" />
        <TextField label="ID" source="id" />
        <TextField label="output" source="output" />
        <BooleanField label="success" source="success" />
        <TextField label="task" source="task" />
        <DateField source="updatedAt" label="Updated At" />
      </SimpleShowLayout>
    </Show>
  );
};
