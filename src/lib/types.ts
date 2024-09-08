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
