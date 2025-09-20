import { Module, forwardRef } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { TaskExecutionLogsModuleBase } from "./base/taskExecutionLogs.module.base";
import { TaskExecutionLogsService } from "./taskExecutionLogs.service";
import { TaskExecutionLogsController } from "./taskExecutionLogs.controller";
import { TaskExecutionLogsResolver } from "./taskExecutionLogs.resolver";

@Module({
  imports: [TaskExecutionLogsModuleBase, forwardRef(() => AuthModule)],
  controllers: [TaskExecutionLogsController],
  providers: [TaskExecutionLogsService, TaskExecutionLogsResolver],
  exports: [TaskExecutionLogsService],
})
export class TaskExecutionLogsModule {}
