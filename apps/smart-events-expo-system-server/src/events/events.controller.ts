import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import * as nestAccessControl from "nest-access-control";
import { EventsService } from "./events.service";
import { EventsControllerBase } from "./base/events.controller.base";

@swagger.ApiTags("events")
@common.Controller("events")
export class EventsController extends EventsControllerBase {
  constructor(
    protected readonly service: EventsService,
    @nestAccessControl.InjectRolesBuilder()
    protected readonly rolesBuilder: nestAccessControl.RolesBuilder
  ) {
    super(service, rolesBuilder);
  }
}
