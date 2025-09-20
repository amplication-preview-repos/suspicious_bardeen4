import * as graphql from "@nestjs/graphql";
import { EventManagementService } from "./eventmanagement.service";

export class EventManagementResolver {
  constructor(protected readonly service: EventManagementService) {}
}
