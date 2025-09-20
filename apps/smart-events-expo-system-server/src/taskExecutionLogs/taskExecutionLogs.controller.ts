import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import * as nestAccessControl from "nest-access-control";
import { TaskExecutionLogsService } from "./taskExecutionLogs.service";
import { TaskExecutionLogsControllerBase } from "./base/taskExecutionLogs.controller.base";

@swagger.ApiTags("taskExecutionLogs")
@common.Controller("taskExecutionLogs")
export class TaskExecutionLogsController extends TaskExecutionLogsControllerBase {
  constructor(
    protected readonly service: TaskExecutionLogsService,
    @nestAccessControl.InjectRolesBuilder()
    protected readonly rolesBuilder: nestAccessControl.RolesBuilder
  ) {
    super(service, rolesBuilder);
  }
}
