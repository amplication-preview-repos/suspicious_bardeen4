import * as graphql from "@nestjs/graphql";
import * as nestAccessControl from "nest-access-control";
import * as gqlACGuard from "../auth/gqlAC.guard";
import { GqlDefaultAuthGuard } from "../auth/gqlDefaultAuth.guard";
import * as common from "@nestjs/common";
import { UserProfilesResolverBase } from "./base/userProfiles.resolver.base";
import { UserProfiles } from "./base/UserProfiles";
import { UserProfilesService } from "./userProfiles.service";

@common.UseGuards(GqlDefaultAuthGuard, gqlACGuard.GqlACGuard)
@graphql.Resolver(() => UserProfiles)
export class UserProfilesResolver extends UserProfilesResolverBase {
  constructor(
    protected readonly service: UserProfilesService,
    @nestAccessControl.InjectRolesBuilder()
    protected readonly rolesBuilder: nestAccessControl.RolesBuilder
  ) {
    super(service, rolesBuilder);
  }
}
