export type UserProfilesUpdateInput = {
  email?: string | null;
  fullName?: string | null;
  isActive?: boolean | null;
  lastLogin?: Date | null;
  passwordHash?: string | null;
  role?: "Option1" | null;
  typeField?: "Option1" | null;
};
