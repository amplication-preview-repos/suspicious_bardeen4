import * as React from "react";
import {
  Create,
  SimpleForm,
  CreateProps,
  ReferenceInput,
  SelectInput,
  BooleanInput,
} from "react-admin";
import { EventsTitle } from "../events/EventsTitle";

export const RegistrationFormsCreate = (
  props: CreateProps
): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <ReferenceInput source="event.id" reference="Events" label="event">
          <SelectInput optionText={EventsTitle} />
        </ReferenceInput>
        <div />
        <BooleanInput label="isActive" source="isActive" />
      </SimpleForm>
    </Create>
  );
};
