import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { ScheduledTasksServiceBase } from "./base/scheduledTasks.service.base";

@Injectable()
export class ScheduledTasksService extends ScheduledTasksServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
