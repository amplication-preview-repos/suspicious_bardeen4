import * as React from "react";
import {
  List,
  Datagrid,
  ListProps,
  DateField,
  TextField,
  BooleanField,
} from "react-admin";
import Pagination from "../Components/Pagination";

export const TaskExecutionLogsList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"task_execution_logsItems"}
      perPage={50}
      pagination={<Pagination />}
    >
      <Datagrid rowClick="show" bulkActionButtons={false}>
        <DateField source="createdAt" label="Created At" />
        <TextField label="error" source="errorField" />
        <TextField label="executionTime" source="executionTime" />
        <TextField label="ID" source="id" />
        <TextField label="output" source="output" />
        <BooleanField label="success" source="success" />
        <TextField label="task" source="task" />
        <DateField source="updatedAt" label="Updated At" />{" "}
      </Datagrid>
    </List>
  );
};
