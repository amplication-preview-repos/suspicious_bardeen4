import * as React from "react";
import {
  List,
  Datagrid,
  ListProps,
  TextField,
  DateField,
  ReferenceField,
} from "react-admin";
import Pagination from "../Components/Pagination";
import { EVENTS_TITLE_FIELD } from "../events/EventsTitle";

export const EventRegistrationsList = (
  props: ListProps
): React.ReactElement => {
  return (
    <List
      {...props}
      title={"event_registrationsItems"}
      perPage={50}
      pagination={<Pagination />}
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
        <TextField label="user" source="user" />{" "}
      </Datagrid>
    </List>
  );
};
