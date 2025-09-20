import { Module, forwardRef } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { EventAssignmentsModuleBase } from "./base/eventAssignments.module.base";
import { EventAssignmentsService } from "./eventAssignments.service";
import { EventAssignmentsController } from "./eventAssignments.controller";
import { EventAssignmentsResolver } from "./eventAssignments.resolver";

@Module({
  imports: [EventAssignmentsModuleBase, forwardRef(() => AuthModule)],
  controllers: [EventAssignmentsController],
  providers: [EventAssignmentsService, EventAssignmentsResolver],
  exports: [EventAssignmentsService],
})
export class EventAssignmentsModule {}
