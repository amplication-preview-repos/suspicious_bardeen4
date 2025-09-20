import * as React from "react";
import {
  List,
  Datagrid,
  ListProps,
  DateField,
  ReferenceField,
  TextField,
} from "react-admin";
import Pagination from "../Components/Pagination";
import { EVENTS_TITLE_FIELD } from "../events/EventsTitle";

export const UserTypeAnalyticsList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"user_type_analyticsItems"}
      perPage={50}
      pagination={<Pagination />}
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
        <TextField label="userType" source="userType" />{" "}
      </Datagrid>
    </List>
  );
};
