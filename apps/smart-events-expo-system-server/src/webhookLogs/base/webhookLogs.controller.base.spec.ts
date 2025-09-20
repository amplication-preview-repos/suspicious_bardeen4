import { Test } from "@nestjs/testing";
import {
  INestApplication,
  HttpStatus,
  ExecutionContext,
  CallHandler,
} from "@nestjs/common";
import request from "supertest";
import { ACGuard } from "nest-access-control";
import { DefaultAuthGuard } from "../../auth/defaultAuth.guard";
import { ACLModule } from "../../auth/acl.module";
import { AclFilterResponseInterceptor } from "../../interceptors/aclFilterResponse.interceptor";
import { AclValidateRequestInterceptor } from "../../interceptors/aclValidateRequest.interceptor";
import { map } from "rxjs";
import { WebhookLogsController } from "../webhookLogs.controller";
import { WebhookLogsService } from "../webhookLogs.service";

const nonExistingId = "nonExistingId";
const existingId = "existingId";
const CREATE_INPUT = {
  createdAt: new Date(),
  errorMessage: "exampleErrorMessage",
  externalService: "exampleExternalService",
  id: "exampleId",
  statusCode: 42,
  timestamp: new Date(),
  updatedAt: new Date(),
  webhookEvent: "exampleWebhookEvent",
};
const CREATE_RESULT = {
  createdAt: new Date(),
  errorMessage: "exampleErrorMessage",
  externalService: "exampleExternalService",
  id: "exampleId",
  statusCode: 42,
  timestamp: new Date(),
  updatedAt: new Date(),
  webhookEvent: "exampleWebhookEvent",
};
const FIND_MANY_RESULT = [
  {
    createdAt: new Date(),
    errorMessage: "exampleErrorMessage",
    externalService: "exampleExternalService",
    id: "exampleId",
    statusCode: 42,
    timestamp: new Date(),
    updatedAt: new Date(),
    webhookEvent: "exampleWebhookEvent",
  },
];
const FIND_ONE_RESULT = {
  createdAt: new Date(),
  errorMessage: "exampleErrorMessage",
  externalService: "exampleExternalService",
  id: "exampleId",
  statusCode: 42,
  timestamp: new Date(),
  updatedAt: new Date(),
  webhookEvent: "exampleWebhookEvent",
};

const service = {
  createWebhookLogs() {
    return CREATE_RESULT;
  },
  webhookLogsItems: () => FIND_MANY_RESULT,
  webhookLogs: ({ where }: { where: { id: string } }) => {
    switch (where.id) {
      case existingId:
        return FIND_ONE_RESULT;
      case nonExistingId:
        return null;
    }
  },
};

const basicAuthGuard = {
  canActivate: (context: ExecutionContext) => {
    const argumentHost = context.switchToHttp();
    const request = argumentHost.getRequest();
    request.user = {
      roles: ["user"],
    };
    return true;
  },
};

const acGuard = {
  canActivate: () => {
    return true;
  },
};

const aclFilterResponseInterceptor = {
  intercept: (context: ExecutionContext, next: CallHandler) => {
    return next.handle().pipe(
      map((data) => {
        return data;
      })
    );
  },
};
const aclValidateRequestInterceptor = {
  intercept: (context: ExecutionContext, next: CallHandler) => {
    return next.handle();
  },
};

describe("WebhookLogs", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        {
          provide: WebhookLogsService,
          useValue: service,
        },
      ],
      controllers: [WebhookLogsController],
      imports: [ACLModule],
    })
      .overrideGuard(DefaultAuthGuard)
      .useValue(basicAuthGuard)
      .overrideGuard(ACGuard)
      .useValue(acGuard)
      .overrideInterceptor(AclFilterResponseInterceptor)
      .useValue(aclFilterResponseInterceptor)
      .overrideInterceptor(AclValidateRequestInterceptor)
      .useValue(aclValidateRequestInterceptor)
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  test("POST /webhookLogs", async () => {
    await request(app.getHttpServer())
      .post("/webhookLogs")
      .send(CREATE_INPUT)
      .expect(HttpStatus.CREATED)
      .expect({
        ...CREATE_RESULT,
        createdAt: CREATE_RESULT.createdAt.toISOString(),
        timestamp: CREATE_RESULT.timestamp.toISOString(),
        updatedAt: CREATE_RESULT.updatedAt.toISOString(),
      });
  });

  test("GET /webhookLogs", async () => {
    await request(app.getHttpServer())
      .get("/webhookLogs")
      .expect(HttpStatus.OK)
      .expect([
        {
          ...FIND_MANY_RESULT[0],
          createdAt: FIND_MANY_RESULT[0].createdAt.toISOString(),
          timestamp: FIND_MANY_RESULT[0].timestamp.toISOString(),
          updatedAt: FIND_MANY_RESULT[0].updatedAt.toISOString(),
        },
      ]);
  });

  test("GET /webhookLogs/:id non existing", async () => {
    await request(app.getHttpServer())
      .get(`${"/webhookLogs"}/${nonExistingId}`)
      .expect(HttpStatus.NOT_FOUND)
      .expect({
        statusCode: HttpStatus.NOT_FOUND,
        message: `No resource was found for {"${"id"}":"${nonExistingId}"}`,
        error: "Not Found",
      });
  });

  test("GET /webhookLogs/:id existing", async () => {
    await request(app.getHttpServer())
      .get(`${"/webhookLogs"}/${existingId}`)
      .expect(HttpStatus.OK)
      .expect({
        ...FIND_ONE_RESULT,
        createdAt: FIND_ONE_RESULT.createdAt.toISOString(),
        timestamp: FIND_ONE_RESULT.timestamp.toISOString(),
        updatedAt: FIND_ONE_RESULT.updatedAt.toISOString(),
      });
  });

  test("POST /webhookLogs existing resource", async () => {
    const agent = request(app.getHttpServer());
    await agent
      .post("/webhookLogs")
      .send(CREATE_INPUT)
      .expect(HttpStatus.CREATED)
      .expect({
        ...CREATE_RESULT,
        createdAt: CREATE_RESULT.createdAt.toISOString(),
        timestamp: CREATE_RESULT.timestamp.toISOString(),
        updatedAt: CREATE_RESULT.updatedAt.toISOString(),
      })
      .then(function () {
        agent
          .post("/webhookLogs")
          .send(CREATE_INPUT)
          .expect(HttpStatus.CONFLICT)
          .expect({
            statusCode: HttpStatus.CONFLICT,
          });
      });
  });

  afterAll(async () => {
    await app.close();
  });
});
