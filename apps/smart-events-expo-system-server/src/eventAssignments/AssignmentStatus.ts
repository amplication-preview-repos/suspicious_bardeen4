import { registerEnumType } from "@nestjs/graphql";

export enum AssignmentStatus {
    Assigned = "assigned",
    InProgress = "in_progress",
    Completed = "completed",
    Failed = "failed"
}

registerEnumType(AssignmentStatus, {
    name: "AssignmentStatus",
  });