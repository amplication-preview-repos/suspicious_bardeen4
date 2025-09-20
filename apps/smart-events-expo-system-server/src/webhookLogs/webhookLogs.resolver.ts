import * as graphql from "@nestjs/graphql";
import * as nestAccessControl from "nest-access-control";
import * as gqlACGuard from "../auth/gqlAC.guard";
import { GqlDefaultAuthGuard } from "../auth/gqlDefaultAuth.guard";
import * as common from "@nestjs/common";
import { WebhookLogsResolverBase } from "./base/webhookLogs.resolver.base";
import { WebhookLogs } from "./base/WebhookLogs";
import { WebhookLogsService } from "./webhookLogs.service";

@common.UseGuards(GqlDefaultAuthGuard, gqlACGuard.GqlACGuard)
@graphql.Resolver(() => WebhookLogs)
export class WebhookLogsResolver extends WebhookLogsResolverBase {
  constructor(
    protected readonly service: WebhookLogsService,
    @nestAccessControl.InjectRolesBuilder()
    protected readonly rolesBuilder: nestAccessControl.RolesBuilder
  ) {
    super(service, rolesBuilder);
  }
}
