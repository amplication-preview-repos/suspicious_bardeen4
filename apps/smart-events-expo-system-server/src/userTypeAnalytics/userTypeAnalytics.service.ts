import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { UserTypeAnalyticsServiceBase } from "./base/userTypeAnalytics.service.base";

@Injectable()
export class UserTypeAnalyticsService extends UserTypeAnalyticsServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
