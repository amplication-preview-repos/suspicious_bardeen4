import { UserTypeAnalytics as TUserTypeAnalytics } from "../api/userTypeAnalytics/UserTypeAnalytics";

export const USERTYPEANALYTICS_TITLE_FIELD = "metricName";

export const UserTypeAnalyticsTitle = (record: TUserTypeAnalytics): string => {
  return record.metricName?.toString() || String(record.id);
};
