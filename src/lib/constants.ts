import resolveConfig from "tailwindcss/resolveConfig";

import { DaisyuiColor, Role } from "@/src/lib/types";

import tailwindConfig from "../../tailwind.config";

const fullConfig = resolveConfig(tailwindConfig);

export const SM_SCREEN_WIDTH = Number(
  fullConfig.theme.screens.sm.replace("px", ""),
);

export const roleName = {
  admin: "admin",
  committee: "comité",
  representative: "délégué",
  coowner: "copropriétaire",
  all: "tous",
};

export const roleColor: Record<Role, DaisyuiColor> = {
  admin: "error",
  committee: "secondary",
  representative: "accent",
  coowner: "primary",
  all: "ghost",
};

// Key = role, value = list of what protected pages this role can access
export const roleVisibility: Record<Role, Role[]> = {
  admin: ["coowner", "representative", "committee", "admin"], // admins can access everything
  committee: ["coowner", "representative", "committee"], // committee members can access everything except admin pages
  representative: ["coowner", "representative"], // representatives can access representative and coowner pages
  coowner: ["coowner"], // coowners can only access coowner pages
  all: [], // non-logged in user can't access any protected page
};
