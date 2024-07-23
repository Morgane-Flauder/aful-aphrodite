import { Visibility } from "@/src/lib/types";

export {};

declare global {
  // eslint-disable-next-line @typescript-eslint/consistent-type-definitions
  interface UserPublicMetadata {
    role?: Visibility;
  }
  // eslint-disable-next-line @typescript-eslint/consistent-type-definitions
  interface CustomJwtSessionClaims {
    metadata: UserPublicMetadata;
  }
}
