import { Module, forwardRef } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { EventRegistrationsModuleBase } from "./base/eventRegistrations.module.base";
import { EventRegistrationsService } from "./eventRegistrations.service";
import { EventRegistrationsController } from "./eventRegistrations.controller";
import { EventRegistrationsResolver } from "./eventRegistrations.resolver";

@Module({
  imports: [EventRegistrationsModuleBase, forwardRef(() => AuthModule)],
  controllers: [EventRegistrationsController],
  providers: [EventRegistrationsService, EventRegistrationsResolver],
  exports: [EventRegistrationsService],
})
export class EventRegistrationsModule {}
