import { EventsWhereUniqueInput } from "../events/EventsWhereUniqueInput";
import { JsonFilter } from "../../util/JsonFilter";
import { StringFilter } from "../../util/StringFilter";
import { BooleanNullableFilter } from "../../util/BooleanNullableFilter";

export type RegistrationFormsWhereInput = {
  event?: EventsWhereUniqueInput;
  formSchema?: JsonFilter;
  id?: StringFilter;
  isActive?: BooleanNullableFilter;
};
