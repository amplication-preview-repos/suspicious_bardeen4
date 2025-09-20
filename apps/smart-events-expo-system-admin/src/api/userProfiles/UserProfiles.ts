export type UserProfiles = {
  createdAt: Date;
  email: string | null;
  fullName: string | null;
  id: string;
  isActive: boolean | null;
  lastLogin: Date | null;
  passwordHash: string | null;
  role?: "Option1" | null;
  typeField?: "Option1" | null;
  updatedAt: Date;
};
