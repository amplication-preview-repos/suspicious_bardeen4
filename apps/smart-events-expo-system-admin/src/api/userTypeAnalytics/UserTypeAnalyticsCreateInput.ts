import { EventsWhereUniqueInput } from "../events/EventsWhereUniqueInput";
import { InputJsonValue } from "../../types";

export type UserTypeAnalyticsCreateInput = {
  event?: EventsWhereUniqueInput | null;
  metadata?: InputJsonValue;
  metricName?: string | null;
  metricValue?: number | null;
  userType?: "Option1" | null;
};
