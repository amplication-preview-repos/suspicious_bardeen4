import { Module, forwardRef } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { UserTypeAnalyticsModuleBase } from "./base/userTypeAnalytics.module.base";
import { UserTypeAnalyticsService } from "./userTypeAnalytics.service";
import { UserTypeAnalyticsController } from "./userTypeAnalytics.controller";
import { UserTypeAnalyticsResolver } from "./userTypeAnalytics.resolver";

@Module({
  imports: [UserTypeAnalyticsModuleBase, forwardRef(() => AuthModule)],
  controllers: [UserTypeAnalyticsController],
  providers: [UserTypeAnalyticsService, UserTypeAnalyticsResolver],
  exports: [UserTypeAnalyticsService],
})
export class UserTypeAnalyticsModule {}
