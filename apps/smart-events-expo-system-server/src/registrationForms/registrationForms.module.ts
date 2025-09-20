import { Module, forwardRef } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { RegistrationFormsModuleBase } from "./base/registrationForms.module.base";
import { RegistrationFormsService } from "./registrationForms.service";
import { RegistrationFormsController } from "./registrationForms.controller";
import { RegistrationFormsResolver } from "./registrationForms.resolver";

@Module({
  imports: [RegistrationFormsModuleBase, forwardRef(() => AuthModule)],
  controllers: [RegistrationFormsController],
  providers: [RegistrationFormsService, RegistrationFormsResolver],
  exports: [RegistrationFormsService],
})
export class RegistrationFormsModule {}
