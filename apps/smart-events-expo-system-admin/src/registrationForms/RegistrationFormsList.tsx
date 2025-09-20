import * as React from "react";

import {
  List,
  Datagrid,
  ListProps,
  DateField,
  ReferenceField,
  TextField,
  BooleanField,
} from "react-admin";

import Pagination from "../Components/Pagination";
import { EVENTS_TITLE_FIELD } from "../events/EventsTitle";

export const RegistrationFormsList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"registration_formsItems"}
      perPage={50}
      pagination={<Pagination />}
    >
      <Datagrid rowClick="show" bulkActionButtons={false}>
        <DateField source="createdAt" label="Created At" />
        <ReferenceField label="event" source="events.id" reference="Events">
          <TextField source={EVENTS_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="formSchema" source="formSchema" />
        <TextField label="ID" source="id" />
        <BooleanField label="isActive" source="isActive" />
        <DateField source="updatedAt" label="Updated At" />{" "}
      </Datagrid>
    </List>
  );
};
