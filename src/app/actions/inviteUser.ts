"use server";

import { revalidatePath } from "next/cache";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { ClerkAPIResponseError } from "@clerk/shared";
import { z } from "zod";

import { roleName } from "@/src/lib/constants";
import { getRole, hasAccess } from "@/src/lib/roles";
import { Role } from "@/src/lib/types";

const schema = z.object({
  email: z.string(),
  role: z.enum(Object.keys(roleName) as [string, ...string[]]),
  ignoreExisting: z.boolean().optional(),
});

export async function inviteUser(formData: z.infer<typeof schema>) {
  const authObject = auth();

  // If there is no signed in user, this will return a 404 error
  authObject.protect();

  if (
    !hasAccess({
      role: getRole(authObject.sessionClaims?.metadata.role),
      visibility: "admin",
    })
  ) {
    throw new Error("Unauthorized");
  }

  const parsedBody = schema.safeParse(formData);

  if (!parsedBody.success) {
    throw new Error("Bad payload");
  }

  const { email, role, ignoreExisting } = parsedBody.data;

  try {
    await clerkClient().invitations.createInvitation({
      emailAddress: email,
      redirectUrl: `${process.env.IS_PROD ? "https://aphrodite-aful.fr" : "https://clerk.aphrodite-aful.fr"}/inscription`,
      publicMetadata: {
        role: roleName[role as Role],
      },
      ignoreExisting,
    });
  } catch (error: unknown) {
    if (error instanceof ClerkAPIResponseError) {
      throw new Error(error.errors.map((e) => e.code).join(","));
    }
  }

  revalidatePath("/invitation");
}
