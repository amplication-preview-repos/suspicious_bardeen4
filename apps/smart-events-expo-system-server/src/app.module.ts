import { Module } from "@nestjs/common";
import { ScheduledTasksModule } from "./scheduledTasks/scheduledTasks.module";
import { EventsModule } from "./events/events.module";
import { UserProfilesModule } from "./userProfiles/userProfiles.module";
import { RegistrationFormsModule } from "./registrationForms/registrationForms.module";
import { WebhookLogsModule } from "./webhookLogs/webhookLogs.module";
import { SystemAlertsModule } from "./systemAlerts/systemAlerts.module";
import { UserTypeAnalyticsModule } from "./userTypeAnalytics/userTypeAnalytics.module";
import { EventRegistrationsModule } from "./eventRegistrations/eventRegistrations.module";
import { EventAssignmentsModule } from "./eventAssignments/eventAssignments.module";
import { TaskExecutionLogsModule } from "./taskExecutionLogs/taskExecutionLogs.module";
import { UserModule } from "./user/user.module";
import { AiModule } from "./ai/ai.module";
import { AnalyticsModule } from "./analytics/analytics.module";
import { EmailServiceModule } from "./emailservice/emailservice.module";
import { EventManagementModule } from "./eventmanagement/eventmanagement.module";
import { PaymentsModule } from "./payments/payments.module";
import { HealthModule } from "./health/health.module";
import { PrismaModule } from "./prisma/prisma.module";
import { SecretsManagerModule } from "./providers/secrets/secretsManager.module";
import { ServeStaticModule } from "@nestjs/serve-static";
import { ServeStaticOptionsService } from "./serveStaticOptions.service";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { GraphQLModule } from "@nestjs/graphql";
import { ApolloDriver, ApolloDriverConfig } from "@nestjs/apollo";

import { ACLModule } from "./auth/acl.module";
import { AuthModule } from "./auth/auth.module";

@Module({
  controllers: [],
  imports: [
    ACLModule,
    AuthModule,
    ScheduledTasksModule,
    EventsModule,
    UserProfilesModule,
    RegistrationFormsModule,
    WebhookLogsModule,
    SystemAlertsModule,
    UserTypeAnalyticsModule,
    EventRegistrationsModule,
    EventAssignmentsModule,
    TaskExecutionLogsModule,
    UserModule,
    AiModule,
    AnalyticsModule,
    EmailServiceModule,
    EventManagementModule,
    PaymentsModule,
    HealthModule,
    PrismaModule,
    SecretsManagerModule,
    ConfigModule.forRoot({ isGlobal: true }),
    ServeStaticModule.forRootAsync({
      useClass: ServeStaticOptionsService,
    }),
    GraphQLModule.forRootAsync<ApolloDriverConfig>({
      driver: ApolloDriver,
      useFactory: (configService: ConfigService) => {
        const playground = configService.get("GRAPHQL_PLAYGROUND");
        const introspection = configService.get("GRAPHQL_INTROSPECTION");
        return {
          autoSchemaFile: "schema.graphql",
          sortSchema: true,
          playground,
          introspection: playground || introspection,
        };
      },
      inject: [ConfigService],
      imports: [ConfigModule],
    }),
  ],
  providers: [],
})
export class AppModule {}
