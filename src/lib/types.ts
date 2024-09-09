import { roleName } from "@/src/lib/constants";

export type Role = keyof typeof roleName;

export type RoleNames = (typeof roleName)[keyof typeof roleName];

export type ContactType = "email" | "phone" | "address";

export type DaisyuiColor =
  | "neutral"
  | "primary"
  | "secondary"
  | "accent"
  | "ghost"
  | "info"
  | "success"
  | "warning"
  | "error";

export type DaisyuiSize = "xs" | "sm" | "md" | "lg" | "xl";

export type NavigationLink = {
  title: string;
  href: string;
  visibility: Role;
};

export type NavigationCategory = {
  title: string;
  visibility: Role;
  slug: string;
  links: NavigationLink[];
};

export type NavigationItem = NavigationLink | NavigationCategory;
