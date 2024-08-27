import { ClerkMiddlewareAuthObject } from "@clerk/nextjs/server";

import { Visibility } from "@/src/lib/types";

export function checkRole({
  authObject,
  role,
}: {
  authObject: ClerkMiddlewareAuthObject;
  role: Visibility;
}) {
  return authObject.sessionClaims?.metadata.role === role;
}

export function isAdmin(authObject: ClerkMiddlewareAuthObject) {
  return checkRole({ authObject, role: "admin" });
}

export function isCommitte(authObject: ClerkMiddlewareAuthObject) {
  return (
    checkRole({ authObject, role: "admin" }) ||
    checkRole({ authObject, role: "comité" })
  );
}

export function isCoowner(authObject: ClerkMiddlewareAuthObject) {
  return (
    checkRole({ authObject, role: "admin" }) ||
    checkRole({ authObject, role: "comité" }) ||
    checkRole({ authObject, role: "copropriétaire" })
  );
}
