import * as graphql from "@nestjs/graphql";
import * as nestAccessControl from "nest-access-control";
import * as gqlACGuard from "../auth/gqlAC.guard";
import { GqlDefaultAuthGuard } from "../auth/gqlDefaultAuth.guard";
import * as common from "@nestjs/common";
import { SystemAlertsResolverBase } from "./base/systemAlerts.resolver.base";
import { SystemAlerts } from "./base/SystemAlerts";
import { SystemAlertsService } from "./systemAlerts.service";

@common.UseGuards(GqlDefaultAuthGuard, gqlACGuard.GqlACGuard)
@graphql.Resolver(() => SystemAlerts)
export class SystemAlertsResolver extends SystemAlertsResolverBase {
  constructor(
    protected readonly service: SystemAlertsService,
    @nestAccessControl.InjectRolesBuilder()
    protected readonly rolesBuilder: nestAccessControl.RolesBuilder
  ) {
    super(service, rolesBuilder);
  }
}
