import { registerEnumType } from "@nestjs/graphql";

export enum UserType {
    Individual = "individual",
    Corporate = "corporate",
    Government = "government",
    Sponsor = "sponsor"
}

registerEnumType(UserType, {
    name: "UserType",
  });