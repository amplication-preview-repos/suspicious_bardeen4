import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  ReferenceInput,
  SelectInput,
  DateTimeInput,
  NumberInput,
  TextInput,
} from "react-admin";

import { EventsTitle } from "../events/EventsTitle";

export const ScheduledTasksCreate = (
  props: CreateProps
): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <ReferenceInput source="event.id" reference="Events" label="event">
          <SelectInput optionText={EventsTitle} />
        </ReferenceInput>
        <DateTimeInput label="lastRunAt" source="lastRunAt" />
        <div />
        <NumberInput step={1} label="runCount" source="runCount" />
        <DateTimeInput label="scheduledTime" source="scheduledTime" />
        <SelectInput
          source="status"
          label="status"
          choices={[{ label: "Option 1", value: "Option1" }]}
          optionText="label"
          allowEmpty
          optionValue="value"
        />
        <TextInput label="taskName" source="taskName" />
      </SimpleForm>
    </Create>
  );
};
