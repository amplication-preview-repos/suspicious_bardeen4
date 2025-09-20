import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import * as nestAccessControl from "nest-access-control";
import { WebhookLogsService } from "./webhookLogs.service";
import { WebhookLogsControllerBase } from "./base/webhookLogs.controller.base";

@swagger.ApiTags("webhookLogs")
@common.Controller("webhookLogs")
export class WebhookLogsController extends WebhookLogsControllerBase {
  constructor(
    protected readonly service: WebhookLogsService,
    @nestAccessControl.InjectRolesBuilder()
    protected readonly rolesBuilder: nestAccessControl.RolesBuilder
  ) {
    super(service, rolesBuilder);
  }
}
