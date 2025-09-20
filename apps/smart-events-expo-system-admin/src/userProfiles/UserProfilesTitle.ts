import { UserProfiles as TUserProfiles } from "../api/userProfiles/UserProfiles";

export const USERPROFILES_TITLE_FIELD = "fullName";

export const UserProfilesTitle = (record: TUserProfiles): string => {
  return record.fullName?.toString() || String(record.id);
};
