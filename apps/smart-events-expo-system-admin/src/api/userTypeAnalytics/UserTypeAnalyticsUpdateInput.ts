import { EventsWhereUniqueInput } from "../events/EventsWhereUniqueInput";
import { InputJsonValue } from "../../types";

export type UserTypeAnalyticsUpdateInput = {
  event?: EventsWhereUniqueInput | null;
  metadata?: InputJsonValue;
  metricName?: string | null;
  metricValue?: number | null;
  userType?: "Option1" | null;
};
