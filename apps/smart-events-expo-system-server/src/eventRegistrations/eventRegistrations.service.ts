import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { EventRegistrationsServiceBase } from "./base/eventRegistrations.service.base";

@Injectable()
export class EventRegistrationsService extends EventRegistrationsServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
