import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import * as nestAccessControl from "nest-access-control";
import { SystemAlertsService } from "./systemAlerts.service";
import { SystemAlertsControllerBase } from "./base/systemAlerts.controller.base";

@swagger.ApiTags("systemAlerts")
@common.Controller("systemAlerts")
export class SystemAlertsController extends SystemAlertsControllerBase {
  constructor(
    protected readonly service: SystemAlertsService,
    @nestAccessControl.InjectRolesBuilder()
    protected readonly rolesBuilder: nestAccessControl.RolesBuilder
  ) {
    super(service, rolesBuilder);
  }
}
