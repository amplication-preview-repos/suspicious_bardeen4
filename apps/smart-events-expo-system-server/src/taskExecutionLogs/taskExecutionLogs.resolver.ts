import * as graphql from "@nestjs/graphql";
import * as nestAccessControl from "nest-access-control";
import * as gqlACGuard from "../auth/gqlAC.guard";
import { GqlDefaultAuthGuard } from "../auth/gqlDefaultAuth.guard";
import * as common from "@nestjs/common";
import { TaskExecutionLogsResolverBase } from "./base/taskExecutionLogs.resolver.base";
import { TaskExecutionLogs } from "./base/TaskExecutionLogs";
import { TaskExecutionLogsService } from "./taskExecutionLogs.service";

@common.UseGuards(GqlDefaultAuthGuard, gqlACGuard.GqlACGuard)
@graphql.Resolver(() => TaskExecutionLogs)
export class TaskExecutionLogsResolver extends TaskExecutionLogsResolverBase {
  constructor(
    protected readonly service: TaskExecutionLogsService,
    @nestAccessControl.InjectRolesBuilder()
    protected readonly rolesBuilder: nestAccessControl.RolesBuilder
  ) {
    super(service, rolesBuilder);
  }
}
