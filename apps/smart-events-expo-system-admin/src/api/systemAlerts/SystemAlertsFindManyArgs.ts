import { SystemAlertsWhereInput } from "./SystemAlertsWhereInput";
import { SystemAlertsOrderByInput } from "./SystemAlertsOrderByInput";

export type SystemAlertsFindManyArgs = {
  where?: SystemAlertsWhereInput;
  orderBy?: Array<SystemAlertsOrderByInput>;
  skip?: number;
  take?: number;
};
