import * as graphql from "@nestjs/graphql";
import * as nestAccessControl from "nest-access-control";
import * as gqlACGuard from "../auth/gqlAC.guard";
import { GqlDefaultAuthGuard } from "../auth/gqlDefaultAuth.guard";
import * as common from "@nestjs/common";
import { UserTypeAnalyticsResolverBase } from "./base/userTypeAnalytics.resolver.base";
import { UserTypeAnalytics } from "./base/UserTypeAnalytics";
import { UserTypeAnalyticsService } from "./userTypeAnalytics.service";

@common.UseGuards(GqlDefaultAuthGuard, gqlACGuard.GqlACGuard)
@graphql.Resolver(() => UserTypeAnalytics)
export class UserTypeAnalyticsResolver extends UserTypeAnalyticsResolverBase {
  constructor(
    protected readonly service: UserTypeAnalyticsService,
    @nestAccessControl.InjectRolesBuilder()
    protected readonly rolesBuilder: nestAccessControl.RolesBuilder
  ) {
    super(service, rolesBuilder);
  }
}
