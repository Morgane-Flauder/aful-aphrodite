import { auth } from "@clerk/nextjs/server";

import { Visibility } from "@/src/lib/types";

export const checkRole = (role: Visibility) => {
  const { sessionClaims } = auth();

  return sessionClaims?.metadata.role === role;
};
