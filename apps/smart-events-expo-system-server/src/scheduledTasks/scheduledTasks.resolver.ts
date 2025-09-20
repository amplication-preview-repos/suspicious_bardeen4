import * as graphql from "@nestjs/graphql";
import * as nestAccessControl from "nest-access-control";
import * as gqlACGuard from "../auth/gqlAC.guard";
import { GqlDefaultAuthGuard } from "../auth/gqlDefaultAuth.guard";
import * as common from "@nestjs/common";
import { ScheduledTasksResolverBase } from "./base/scheduledTasks.resolver.base";
import { ScheduledTasks } from "./base/ScheduledTasks";
import { ScheduledTasksService } from "./scheduledTasks.service";

@common.UseGuards(GqlDefaultAuthGuard, gqlACGuard.GqlACGuard)
@graphql.Resolver(() => ScheduledTasks)
export class ScheduledTasksResolver extends ScheduledTasksResolverBase {
  constructor(
    protected readonly service: ScheduledTasksService,
    @nestAccessControl.InjectRolesBuilder()
    protected readonly rolesBuilder: nestAccessControl.RolesBuilder
  ) {
    super(service, rolesBuilder);
  }
}
