import { EventsWhereUniqueInput } from "../events/EventsWhereUniqueInput";
import { InputJsonValue } from "../../types";

export type RegistrationFormsUpdateInput = {
  event?: EventsWhereUniqueInput | null;
  formSchema?: InputJsonValue;
  isActive?: boolean | null;
};
