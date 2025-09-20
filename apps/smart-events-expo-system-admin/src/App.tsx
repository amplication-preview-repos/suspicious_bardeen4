import React, { useEffect, useState } from "react";
import { Admin, DataProvider, Resource } from "react-admin";
import dataProvider from "./data-provider/graphqlDataProvider";
import { theme } from "./theme/theme";
import Login from "./Login";
import "./App.scss";
import Dashboard from "./pages/Dashboard";
import { ScheduledTasksList } from "./scheduledTasks/ScheduledTasksList";
import { ScheduledTasksCreate } from "./scheduledTasks/ScheduledTasksCreate";
import { ScheduledTasksEdit } from "./scheduledTasks/ScheduledTasksEdit";
import { ScheduledTasksShow } from "./scheduledTasks/ScheduledTasksShow";
import { EventsList } from "./events/EventsList";
import { EventsCreate } from "./events/EventsCreate";
import { EventsEdit } from "./events/EventsEdit";
import { EventsShow } from "./events/EventsShow";
import { UserProfilesList } from "./userProfiles/UserProfilesList";
import { UserProfilesCreate } from "./userProfiles/UserProfilesCreate";
import { UserProfilesEdit } from "./userProfiles/UserProfilesEdit";
import { UserProfilesShow } from "./userProfiles/UserProfilesShow";
import { RegistrationFormsList } from "./registrationForms/RegistrationFormsList";
import { RegistrationFormsCreate } from "./registrationForms/RegistrationFormsCreate";
import { RegistrationFormsEdit } from "./registrationForms/RegistrationFormsEdit";
import { RegistrationFormsShow } from "./registrationForms/RegistrationFormsShow";
import { WebhookLogsList } from "./webhookLogs/WebhookLogsList";
import { WebhookLogsCreate } from "./webhookLogs/WebhookLogsCreate";
import { WebhookLogsEdit } from "./webhookLogs/WebhookLogsEdit";
import { WebhookLogsShow } from "./webhookLogs/WebhookLogsShow";
import { SystemAlertsList } from "./systemAlerts/SystemAlertsList";
import { SystemAlertsCreate } from "./systemAlerts/SystemAlertsCreate";
import { SystemAlertsEdit } from "./systemAlerts/SystemAlertsEdit";
import { SystemAlertsShow } from "./systemAlerts/SystemAlertsShow";
import { UserTypeAnalyticsList } from "./userTypeAnalytics/UserTypeAnalyticsList";
import { UserTypeAnalyticsCreate } from "./userTypeAnalytics/UserTypeAnalyticsCreate";
import { UserTypeAnalyticsEdit } from "./userTypeAnalytics/UserTypeAnalyticsEdit";
import { UserTypeAnalyticsShow } from "./userTypeAnalytics/UserTypeAnalyticsShow";
import { EventRegistrationsList } from "./eventRegistrations/EventRegistrationsList";
import { EventRegistrationsCreate } from "./eventRegistrations/EventRegistrationsCreate";
import { EventRegistrationsEdit } from "./eventRegistrations/EventRegistrationsEdit";
import { EventRegistrationsShow } from "./eventRegistrations/EventRegistrationsShow";
import { EventAssignmentsList } from "./eventAssignments/EventAssignmentsList";
import { EventAssignmentsCreate } from "./eventAssignments/EventAssignmentsCreate";
import { EventAssignmentsEdit } from "./eventAssignments/EventAssignmentsEdit";
import { EventAssignmentsShow } from "./eventAssignments/EventAssignmentsShow";
import { TaskExecutionLogsList } from "./taskExecutionLogs/TaskExecutionLogsList";
import { TaskExecutionLogsCreate } from "./taskExecutionLogs/TaskExecutionLogsCreate";
import { TaskExecutionLogsEdit } from "./taskExecutionLogs/TaskExecutionLogsEdit";
import { TaskExecutionLogsShow } from "./taskExecutionLogs/TaskExecutionLogsShow";
import { UserList } from "./user/UserList";
import { UserCreate } from "./user/UserCreate";
import { UserEdit } from "./user/UserEdit";
import { UserShow } from "./user/UserShow";
import { jwtAuthProvider } from "./auth-provider/ra-auth-jwt";

const App = (): React.ReactElement => {
  return (
    <div className="App">
      <Admin
        title={"smart events expo system"}
        dataProvider={dataProvider}
        authProvider={jwtAuthProvider}
        theme={theme}
        dashboard={Dashboard}
        loginPage={Login}
      >
        <Resource
          name="ScheduledTasks"
          list={ScheduledTasksList}
          edit={ScheduledTasksEdit}
          create={ScheduledTasksCreate}
          show={ScheduledTasksShow}
        />
        <Resource
          name="Events"
          list={EventsList}
          edit={EventsEdit}
          create={EventsCreate}
          show={EventsShow}
        />
        <Resource
          name="UserProfiles"
          list={UserProfilesList}
          edit={UserProfilesEdit}
          create={UserProfilesCreate}
          show={UserProfilesShow}
        />
        <Resource
          name="RegistrationForms"
          list={RegistrationFormsList}
          edit={RegistrationFormsEdit}
          create={RegistrationFormsCreate}
          show={RegistrationFormsShow}
        />
        <Resource
          name="WebhookLogs"
          list={WebhookLogsList}
          edit={WebhookLogsEdit}
          create={WebhookLogsCreate}
          show={WebhookLogsShow}
        />
        <Resource
          name="SystemAlerts"
          list={SystemAlertsList}
          edit={SystemAlertsEdit}
          create={SystemAlertsCreate}
          show={SystemAlertsShow}
        />
        <Resource
          name="UserTypeAnalytics"
          list={UserTypeAnalyticsList}
          edit={UserTypeAnalyticsEdit}
          create={UserTypeAnalyticsCreate}
          show={UserTypeAnalyticsShow}
        />
        <Resource
          name="EventRegistrations"
          list={EventRegistrationsList}
          edit={EventRegistrationsEdit}
          create={EventRegistrationsCreate}
          show={EventRegistrationsShow}
        />
        <Resource
          name="EventAssignments"
          list={EventAssignmentsList}
          edit={EventAssignmentsEdit}
          create={EventAssignmentsCreate}
          show={EventAssignmentsShow}
        />
        <Resource
          name="TaskExecutionLogs"
          list={TaskExecutionLogsList}
          edit={TaskExecutionLogsEdit}
          create={TaskExecutionLogsCreate}
          show={TaskExecutionLogsShow}
        />
        <Resource
          name="User"
          list={UserList}
          edit={UserEdit}
          create={UserCreate}
          show={UserShow}
        />
      </Admin>
    </div>
  );
};

export default App;
