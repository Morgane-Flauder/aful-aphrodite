import { createSharedPathnamesNavigation } from "next-intl/navigation";

import { locales } from "@/src/lib/locales";

export const localePrefix = "always";

export const { Link, redirect, usePathname, useRouter } =
  createSharedPathnamesNavigation({ locales, localePrefix });
