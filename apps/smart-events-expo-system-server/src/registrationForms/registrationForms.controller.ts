import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import * as nestAccessControl from "nest-access-control";
import { RegistrationFormsService } from "./registrationForms.service";
import { RegistrationFormsControllerBase } from "./base/registrationForms.controller.base";

@swagger.ApiTags("registrationForms")
@common.Controller("registrationForms")
export class RegistrationFormsController extends RegistrationFormsControllerBase {
  constructor(
    protected readonly service: RegistrationFormsService,
    @nestAccessControl.InjectRolesBuilder()
    protected readonly rolesBuilder: nestAccessControl.RolesBuilder
  ) {
    super(service, rolesBuilder);
  }
}
