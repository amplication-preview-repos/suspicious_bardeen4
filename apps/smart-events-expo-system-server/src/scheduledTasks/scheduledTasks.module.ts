import { Module, forwardRef } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { ScheduledTasksModuleBase } from "./base/scheduledTasks.module.base";
import { ScheduledTasksService } from "./scheduledTasks.service";
import { ScheduledTasksController } from "./scheduledTasks.controller";
import { ScheduledTasksResolver } from "./scheduledTasks.resolver";

@Module({
  imports: [ScheduledTasksModuleBase, forwardRef(() => AuthModule)],
  controllers: [ScheduledTasksController],
  providers: [ScheduledTasksService, ScheduledTasksResolver],
  exports: [ScheduledTasksService],
})
export class ScheduledTasksModule {}
