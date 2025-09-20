import { Module, forwardRef } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { SystemAlertsModuleBase } from "./base/systemAlerts.module.base";
import { SystemAlertsService } from "./systemAlerts.service";
import { SystemAlertsController } from "./systemAlerts.controller";
import { SystemAlertsResolver } from "./systemAlerts.resolver";

@Module({
  imports: [SystemAlertsModuleBase, forwardRef(() => AuthModule)],
  controllers: [SystemAlertsController],
  providers: [SystemAlertsService, SystemAlertsResolver],
  exports: [SystemAlertsService],
})
export class SystemAlertsModule {}
