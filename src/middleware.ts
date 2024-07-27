import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import createMiddleware from "next-intl/middleware";

import { defaultLocale, locales } from "@/src/lib/locales";

const intlMiddleware = createMiddleware({
  // A list of all locales that are supported
  locales,
  // Used when no locale matches
  defaultLocale,
});

const isProtectedRoute = createRouteMatcher([
  "/:locale/historique(.*)",
  "/:locale/comite-aful(.*)",
]);

export default clerkMiddleware((auth, req) => {
  if (!auth().userId && isProtectedRoute(req)) {
    return auth().redirectToSignIn();
  }

  return intlMiddleware(req);
});

export const config = {
  // Match only internationalized pathnames
  matcher: [
    "/((?!api|_next|_vercel|admin|staging|.*\\..*).*)",
    "/(en|fr|de)/:path*",
  ],
};
