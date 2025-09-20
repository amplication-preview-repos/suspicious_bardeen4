import { Module, forwardRef } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { EventsModuleBase } from "./base/events.module.base";
import { EventsService } from "./events.service";
import { EventsController } from "./events.controller";
import { EventsResolver } from "./events.resolver";

@Module({
  imports: [EventsModuleBase, forwardRef(() => AuthModule)],
  controllers: [EventsController],
  providers: [EventsService, EventsResolver],
  exports: [EventsService],
})
export class EventsModule {}
