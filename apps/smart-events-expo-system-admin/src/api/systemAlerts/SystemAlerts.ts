export type SystemAlerts = {
  alertType: string | null;
  createdAt: Date;
  id: string;
  message: string | null;
  relatedEvent: string | null;
  resolved: boolean | null;
  severity: string | null;
  timestamp: Date | null;
  updatedAt: Date;
};
