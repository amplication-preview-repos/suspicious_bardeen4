import * as graphql from "@nestjs/graphql";
import * as nestAccessControl from "nest-access-control";
import * as gqlACGuard from "../auth/gqlAC.guard";
import { GqlDefaultAuthGuard } from "../auth/gqlDefaultAuth.guard";
import * as common from "@nestjs/common";
import { RegistrationFormsResolverBase } from "./base/registrationForms.resolver.base";
import { RegistrationForms } from "./base/RegistrationForms";
import { RegistrationFormsService } from "./registrationForms.service";

@common.UseGuards(GqlDefaultAuthGuard, gqlACGuard.GqlACGuard)
@graphql.Resolver(() => RegistrationForms)
export class RegistrationFormsResolver extends RegistrationFormsResolverBase {
  constructor(
    protected readonly service: RegistrationFormsService,
    @nestAccessControl.InjectRolesBuilder()
    protected readonly rolesBuilder: nestAccessControl.RolesBuilder
  ) {
    super(service, rolesBuilder);
  }
}
