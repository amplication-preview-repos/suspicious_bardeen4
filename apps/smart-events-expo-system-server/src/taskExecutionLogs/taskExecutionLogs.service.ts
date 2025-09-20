import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { TaskExecutionLogsServiceBase } from "./base/taskExecutionLogs.service.base";

@Injectable()
export class TaskExecutionLogsService extends TaskExecutionLogsServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
