export type SystemAlertsUpdateInput = {
  alertType?: string | null;
  message?: string | null;
  relatedEvent?: string | null;
  resolved?: boolean | null;
  severity?: string | null;
  timestamp?: Date | null;
};
