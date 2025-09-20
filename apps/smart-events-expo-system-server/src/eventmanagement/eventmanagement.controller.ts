import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import * as errors from "../errors";
import { EventManagementService } from "./eventmanagement.service";

@swagger.ApiTags("eventManagements")
@common.Controller("eventManagements")
export class EventManagementController {
  constructor(protected readonly service: EventManagementService) {}
}
