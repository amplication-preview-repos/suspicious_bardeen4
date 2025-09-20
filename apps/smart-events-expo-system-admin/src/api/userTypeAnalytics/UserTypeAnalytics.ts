import { Events } from "../events/Events";
import { JsonValue } from "type-fest";

export type UserTypeAnalytics = {
  createdAt: Date;
  event?: Events | null;
  id: string;
  metadata: JsonValue;
  metricName: string | null;
  metricValue: number | null;
  updatedAt: Date;
  userType?: "Option1" | null;
};
