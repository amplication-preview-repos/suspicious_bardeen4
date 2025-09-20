import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import * as errors from "../errors";
import { EmailServiceService } from "./emailservice.service";

@swagger.ApiTags("emailServices")
@common.Controller("emailServices")
export class EmailServiceController {
  constructor(protected readonly service: EmailServiceService) {}
}
