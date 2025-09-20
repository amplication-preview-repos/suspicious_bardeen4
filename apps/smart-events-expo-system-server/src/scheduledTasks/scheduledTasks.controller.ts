import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import * as nestAccessControl from "nest-access-control";
import { ScheduledTasksService } from "./scheduledTasks.service";
import { ScheduledTasksControllerBase } from "./base/scheduledTasks.controller.base";

@swagger.ApiTags("scheduledTasks")
@common.Controller("scheduledTasks")
export class ScheduledTasksController extends ScheduledTasksControllerBase {
  constructor(
    protected readonly service: ScheduledTasksService,
    @nestAccessControl.InjectRolesBuilder()
    protected readonly rolesBuilder: nestAccessControl.RolesBuilder
  ) {
    super(service, rolesBuilder);
  }
}
