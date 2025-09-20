import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  DateTimeInput,
  ReferenceInput,
  SelectInput,
  TextInput,
} from "react-admin";

import { EventsTitle } from "../events/EventsTitle";

export const EventRegistrationsCreate = (
  props: CreateProps
): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <DateTimeInput label="checkInTime" source="checkInTime" />
        <ReferenceInput source="event.id" reference="Events" label="event">
          <SelectInput optionText={EventsTitle} />
        </ReferenceInput>
        <div />
        <TextInput label="form" source="form" />
        <SelectInput
          source="status"
          label="status"
          choices={[{ label: "Option 1", value: "Option1" }]}
          optionText="label"
          allowEmpty
          optionValue="value"
        />
        <TextInput label="user" source="user" />
      </SimpleForm>
    </Create>
  );
};
