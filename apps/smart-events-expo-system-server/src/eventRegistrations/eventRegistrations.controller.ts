import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import * as nestAccessControl from "nest-access-control";
import { EventRegistrationsService } from "./eventRegistrations.service";
import { EventRegistrationsControllerBase } from "./base/eventRegistrations.controller.base";

@swagger.ApiTags("eventRegistrations")
@common.Controller("eventRegistrations")
export class EventRegistrationsController extends EventRegistrationsControllerBase {
  constructor(
    protected readonly service: EventRegistrationsService,
    @nestAccessControl.InjectRolesBuilder()
    protected readonly rolesBuilder: nestAccessControl.RolesBuilder
  ) {
    super(service, rolesBuilder);
  }
}
