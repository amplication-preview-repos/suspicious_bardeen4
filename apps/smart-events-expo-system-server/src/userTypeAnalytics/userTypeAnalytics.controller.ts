import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import * as nestAccessControl from "nest-access-control";
import { UserTypeAnalyticsService } from "./userTypeAnalytics.service";
import { UserTypeAnalyticsControllerBase } from "./base/userTypeAnalytics.controller.base";

@swagger.ApiTags("userTypeAnalytics")
@common.Controller("userTypeAnalytics")
export class UserTypeAnalyticsController extends UserTypeAnalyticsControllerBase {
  constructor(
    protected readonly service: UserTypeAnalyticsService,
    @nestAccessControl.InjectRolesBuilder()
    protected readonly rolesBuilder: nestAccessControl.RolesBuilder
  ) {
    super(service, rolesBuilder);
  }
}
