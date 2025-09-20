import * as graphql from "@nestjs/graphql";
import * as nestAccessControl from "nest-access-control";
import * as gqlACGuard from "../auth/gqlAC.guard";
import { GqlDefaultAuthGuard } from "../auth/gqlDefaultAuth.guard";
import * as common from "@nestjs/common";
import { EventRegistrationsResolverBase } from "./base/eventRegistrations.resolver.base";
import { EventRegistrations } from "./base/EventRegistrations";
import { EventRegistrationsService } from "./eventRegistrations.service";

@common.UseGuards(GqlDefaultAuthGuard, gqlACGuard.GqlACGuard)
@graphql.Resolver(() => EventRegistrations)
export class EventRegistrationsResolver extends EventRegistrationsResolverBase {
  constructor(
    protected readonly service: EventRegistrationsService,
    @nestAccessControl.InjectRolesBuilder()
    protected readonly rolesBuilder: nestAccessControl.RolesBuilder
  ) {
    super(service, rolesBuilder);
  }
}
