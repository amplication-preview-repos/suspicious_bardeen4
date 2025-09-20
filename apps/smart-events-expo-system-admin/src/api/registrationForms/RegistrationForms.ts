import { Events } from "../events/Events";
import { JsonValue } from "type-fest";

export type RegistrationForms = {
  createdAt: Date;
  event?: Events | null;
  formSchema: JsonValue;
  id: string;
  isActive: boolean | null;
  updatedAt: Date;
};
