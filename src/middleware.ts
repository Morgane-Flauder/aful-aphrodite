import createMiddleware from "next-intl/middleware";

import { defaultLocale, locales } from "@/src/lib/locales";

export default createMiddleware({
  // A list of all locales that are supported
  locales,
  // Used when no locale matches
  defaultLocale,
});

export const config = {
  // Match only internationalized pathnames
  matcher: [
    "/((?!api|_next|_vercel|admin|staging|.*\\..*).*)",
    "/(en|fr)/:path*",
  ],
};
