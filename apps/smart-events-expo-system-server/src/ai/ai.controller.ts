import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import * as errors from "../errors";
import { AiService } from "./ai.service";

@swagger.ApiTags("ais")
@common.Controller("ais")
export class AiController {
  constructor(protected readonly service: AiService) {}
}
