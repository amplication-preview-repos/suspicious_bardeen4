import * as React from "react";
import {
  Show,
  SimpleShowLayout,
  ShowProps,
  DateField,
  ReferenceField,
  TextField,
} from "react-admin";
import { EVENTS_TITLE_FIELD } from "../events/EventsTitle";

export const ScheduledTasksShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
        <DateField source="createdAt" label="Created At" />
        <ReferenceField label="event" source="events.id" reference="Events">
          <TextField source={EVENTS_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="ID" source="id" />
        <TextField label="lastRunAt" source="lastRunAt" />
        <TextField label="payload" source="payload" />
        <TextField label="runCount" source="runCount" />
        <TextField label="scheduledTime" source="scheduledTime" />
        <TextField label="status" source="status" />
        <TextField label="taskName" source="taskName" />
        <DateField source="updatedAt" label="Updated At" />
      </SimpleShowLayout>
    </Show>
  );
};
