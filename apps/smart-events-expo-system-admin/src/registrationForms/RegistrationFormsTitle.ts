import { RegistrationForms as TRegistrationForms } from "../api/registrationForms/RegistrationForms";

export const REGISTRATIONFORMS_TITLE_FIELD = "id";

export const RegistrationFormsTitle = (record: TRegistrationForms): string => {
  return record.id?.toString() || String(record.id);
};
