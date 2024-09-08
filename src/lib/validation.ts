import { z } from "zod";

import { roleName } from "@/src/lib/constants";

export type ActionState = {
  status: "success" | "error" | "initial";
  message: string;
};

export const inviteUserSchema = z.object({
  email: z
    .string()
    .min(1, { message: "required" })
    .email({ message: "email.valid" }),
  role: z.enum(Object.keys(roleName) as [string, ...string[]], {
    required_error: "required",
    invalid_type_error: "role.invalidType",
  }),
  ignoreExisting: z.boolean().optional(),
});

export const revokeInvitationSchema = z.object({
  invitationId: z.string(),
});
