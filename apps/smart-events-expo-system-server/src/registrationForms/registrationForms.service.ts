import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { RegistrationFormsServiceBase } from "./base/registrationForms.service.base";

@Injectable()
export class RegistrationFormsService extends RegistrationFormsServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
