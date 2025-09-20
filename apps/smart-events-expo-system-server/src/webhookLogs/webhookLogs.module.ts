import { Module, forwardRef } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { WebhookLogsModuleBase } from "./base/webhookLogs.module.base";
import { WebhookLogsService } from "./webhookLogs.service";
import { WebhookLogsController } from "./webhookLogs.controller";
import { WebhookLogsResolver } from "./webhookLogs.resolver";

@Module({
  imports: [WebhookLogsModuleBase, forwardRef(() => AuthModule)],
  controllers: [WebhookLogsController],
  providers: [WebhookLogsService, WebhookLogsResolver],
  exports: [WebhookLogsService],
})
export class WebhookLogsModule {}
