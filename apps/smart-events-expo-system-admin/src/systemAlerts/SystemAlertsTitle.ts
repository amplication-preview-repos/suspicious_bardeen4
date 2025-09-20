import { SystemAlerts as TSystemAlerts } from "../api/systemAlerts/SystemAlerts";

export const SYSTEMALERTS_TITLE_FIELD = "alertType";

export const SystemAlertsTitle = (record: TSystemAlerts): string => {
  return record.alertType?.toString() || String(record.id);
};
