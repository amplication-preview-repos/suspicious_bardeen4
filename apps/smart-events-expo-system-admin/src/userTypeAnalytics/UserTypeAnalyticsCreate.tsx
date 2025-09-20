import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  ReferenceInput,
  SelectInput,
  TextInput,
  NumberInput,
} from "react-admin";

import { EventsTitle } from "../events/EventsTitle";

export const UserTypeAnalyticsCreate = (
  props: CreateProps
): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <ReferenceInput source="event.id" reference="Events" label="event">
          <SelectInput optionText={EventsTitle} />
        </ReferenceInput>
        <div />
        <TextInput label="metricName" source="metricName" />
        <NumberInput label="metricValue" source="metricValue" />
        <SelectInput
          source="userType"
          label="userType"
          choices={[{ label: "Option 1", value: "Option1" }]}
          optionText="label"
          allowEmpty
          optionValue="value"
        />
      </SimpleForm>
    </Create>
  );
};
