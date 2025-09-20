import { SortOrder } from "../../util/SortOrder";

export type UserProfilesOrderByInput = {
  createdAt?: SortOrder;
  email?: SortOrder;
  fullName?: SortOrder;
  id?: SortOrder;
  isActive?: SortOrder;
  lastLogin?: SortOrder;
  passwordHash?: SortOrder;
  role?: SortOrder;
  typeField?: SortOrder;
  updatedAt?: SortOrder;
};
