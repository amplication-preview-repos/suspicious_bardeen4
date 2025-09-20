import * as React from "react";
import {
  Show,
  SimpleShowLayout,
  ShowProps,
  DateField,
  TextField,
  ReferenceField,
} from "react-admin";
import { EVENTS_TITLE_FIELD } from "../events/EventsTitle";

export const WebhookLogsShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
        <DateField source="createdAt" label="Created At" />
        <TextField label="errorMessage" source="errorMessage" />
        <ReferenceField label="event" source="events.id" reference="Events">
          <TextField source={EVENTS_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="externalService" source="externalService" />
        <TextField label="ID" source="id" />
        <TextField label="payload" source="payload" />
        <TextField label="response" source="response" />
        <TextField label="statusCode" source="statusCode" />
        <TextField label="timestamp" source="timestamp" />
        <DateField source="updatedAt" label="Updated At" />
        <TextField label="webhookEvent" source="webhookEvent" />
      </SimpleShowLayout>
    </Show>
  );
};
