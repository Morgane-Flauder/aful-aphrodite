"use server";

import { revalidatePath } from "next/cache";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { ClerkAPIResponseError } from "@clerk/shared";
import { z } from "zod";

import { getRole, hasAccess } from "@/src/lib/roles";

const schema = z.object({
  invitationId: z.string(),
});

export async function revokeInvitation(formData: z.infer<typeof schema>) {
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

  const { invitationId } = parsedBody.data;

  try {
    await clerkClient().invitations.revokeInvitation(invitationId);
  } catch (error: unknown) {
    if (error instanceof ClerkAPIResponseError) {
      throw new Error(error.errors.map((e) => e.code).join(","));
    }
  }

  revalidatePath("/invitation");
}
