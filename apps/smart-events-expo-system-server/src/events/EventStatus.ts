import { registerEnumType } from "@nestjs/graphql";

export enum EventStatus {
    Draft = "draft",
    Published = "published",
    Ongoing = "ongoing",
    Completed = "completed",
    Cancelled = "cancelled"
}

registerEnumType(EventStatus, {
    name: "EventStatus",
  });