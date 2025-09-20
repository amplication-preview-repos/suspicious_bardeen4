import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import * as nestAccessControl from "nest-access-control";
import { EventAssignmentsService } from "./eventAssignments.service";
import { EventAssignmentsControllerBase } from "./base/eventAssignments.controller.base";

@swagger.ApiTags("eventAssignments")
@common.Controller("eventAssignments")
export class EventAssignmentsController extends EventAssignmentsControllerBase {
  constructor(
    protected readonly service: EventAssignmentsService,
    @nestAccessControl.InjectRolesBuilder()
    protected readonly rolesBuilder: nestAccessControl.RolesBuilder
  ) {
    super(service, rolesBuilder);
  }
}
