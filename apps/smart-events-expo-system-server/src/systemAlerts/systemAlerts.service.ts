import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { SystemAlertsServiceBase } from "./base/systemAlerts.service.base";

@Injectable()
export class SystemAlertsService extends SystemAlertsServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
