import { Events } from "../events/Events";

export type EventAssignments = {
  assignedAt: Date | null;
  createdAt: Date;
  event?: Events | null;
  id: string;
  role?: "Option1" | null;
  status?: "Option1" | null;
  updatedAt: Date;
  user: string | null;
};
