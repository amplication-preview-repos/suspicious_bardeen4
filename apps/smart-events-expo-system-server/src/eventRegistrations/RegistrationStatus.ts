import { registerEnumType } from "@nestjs/graphql";

export enum RegistrationStatus {
    Pending = "pending",
    Confirmed = "confirmed",
    CheckedIn = "checked_in",
    Cancelled = "cancelled"
}

registerEnumType(RegistrationStatus, {
    name: "RegistrationStatus",
  });