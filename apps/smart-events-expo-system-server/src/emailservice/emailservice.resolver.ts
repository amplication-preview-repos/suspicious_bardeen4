import * as graphql from "@nestjs/graphql";
import { EmailServiceService } from "./emailservice.service";

export class EmailServiceResolver {
  constructor(protected readonly service: EmailServiceService) {}
}
