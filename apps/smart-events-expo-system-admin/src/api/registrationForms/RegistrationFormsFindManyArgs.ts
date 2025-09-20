import { RegistrationFormsWhereInput } from "./RegistrationFormsWhereInput";
import { RegistrationFormsOrderByInput } from "./RegistrationFormsOrderByInput";

export type RegistrationFormsFindManyArgs = {
  where?: RegistrationFormsWhereInput;
  orderBy?: Array<RegistrationFormsOrderByInput>;
  skip?: number;
  take?: number;
};
