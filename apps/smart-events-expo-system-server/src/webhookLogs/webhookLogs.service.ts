import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { WebhookLogsServiceBase } from "./base/webhookLogs.service.base";

@Injectable()
export class WebhookLogsService extends WebhookLogsServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
