import * as graphql from "@nestjs/graphql";
import * as nestAccessControl from "nest-access-control";
import * as gqlACGuard from "../auth/gqlAC.guard";
import { GqlDefaultAuthGuard } from "../auth/gqlDefaultAuth.guard";
import * as common from "@nestjs/common";
import { EventAssignmentsResolverBase } from "./base/eventAssignments.resolver.base";
import { EventAssignments } from "./base/EventAssignments";
import { EventAssignmentsService } from "./eventAssignments.service";

@common.UseGuards(GqlDefaultAuthGuard, gqlACGuard.GqlACGuard)
@graphql.Resolver(() => EventAssignments)
export class EventAssignmentsResolver extends EventAssignmentsResolverBase {
  constructor(
    protected readonly service: EventAssignmentsService,
    @nestAccessControl.InjectRolesBuilder()
    protected readonly rolesBuilder: nestAccessControl.RolesBuilder
  ) {
    super(service, rolesBuilder);
  }
}
