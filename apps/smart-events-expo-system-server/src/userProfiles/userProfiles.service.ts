import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { UserProfilesServiceBase } from "./base/userProfiles.service.base";

@Injectable()
export class UserProfilesService extends UserProfilesServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
