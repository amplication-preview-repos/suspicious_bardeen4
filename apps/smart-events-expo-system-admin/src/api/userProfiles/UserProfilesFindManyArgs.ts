import { UserProfilesWhereInput } from "./UserProfilesWhereInput";
import { UserProfilesOrderByInput } from "./UserProfilesOrderByInput";

export type UserProfilesFindManyArgs = {
  where?: UserProfilesWhereInput;
  orderBy?: Array<UserProfilesOrderByInput>;
  skip?: number;
  take?: number;
};
