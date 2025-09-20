import { Module, forwardRef } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { UserProfilesModuleBase } from "./base/userProfiles.module.base";
import { UserProfilesService } from "./userProfiles.service";
import { UserProfilesController } from "./userProfiles.controller";
import { UserProfilesResolver } from "./userProfiles.resolver";

@Module({
  imports: [UserProfilesModuleBase, forwardRef(() => AuthModule)],
  controllers: [UserProfilesController],
  providers: [UserProfilesService, UserProfilesResolver],
  exports: [UserProfilesService],
})
export class UserProfilesModule {}
