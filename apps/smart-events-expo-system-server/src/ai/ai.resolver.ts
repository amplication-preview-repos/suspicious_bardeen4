import * as graphql from "@nestjs/graphql";
import { AiService } from "./ai.service";

export class AiResolver {
  constructor(protected readonly service: AiService) {}
}
