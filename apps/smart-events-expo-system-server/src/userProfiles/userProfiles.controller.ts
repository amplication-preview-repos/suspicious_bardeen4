import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import * as nestAccessControl from "nest-access-control";
import { UserProfilesService } from "./userProfiles.service";
import { UserProfilesControllerBase } from "./base/userProfiles.controller.base";

@swagger.ApiTags("userProfiles")
@common.Controller("userProfiles")
export class UserProfilesController extends UserProfilesControllerBase {
  constructor(
    protected readonly service: UserProfilesService,
    @nestAccessControl.InjectRolesBuilder()
    protected readonly rolesBuilder: nestAccessControl.RolesBuilder
  ) {
    super(service, rolesBuilder);
  }
}
