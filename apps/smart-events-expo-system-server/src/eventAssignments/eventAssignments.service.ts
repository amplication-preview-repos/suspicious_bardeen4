import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { EventAssignmentsServiceBase } from "./base/eventAssignments.service.base";

@Injectable()
export class EventAssignmentsService extends EventAssignmentsServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
