import { registerEnumType } from "@nestjs/graphql";

export enum UserRole {
    Admin = "admin",
    Organizer = "organizer",
    EventManager = "event_manager",
    Attendee = "attendee"
}

registerEnumType(UserRole, {
    name: "UserRole",
  });