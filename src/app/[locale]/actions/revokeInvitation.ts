"use server";

import { revalidatePath } from "next/cache";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { ClerkAPIResponseError } from "@clerk/shared";
import { getTranslations } from "next-intl/server";
import { z } from "zod";

import { getRole, hasAccess } from "@/src/lib/roles";
import { ActionState, revokeInvitationSchema } from "@/src/lib/validation";

export async function revokeInvitation(
  formData: z.infer<typeof revokeInvitationSchema>,
): Promise<ActionState> {
  const tError = await getTranslations("Error");
  const tValidation = await getTranslations("Validation");

  const authObject = auth();

  // If there is no signed in user, this will return a 404 error
  authObject.protect();

  if (
    !hasAccess({
      role: getRole(authObject.sessionClaims?.metadata.role),
      visibility: "admin",
    })
  ) {
    return { status: "error", message: tError("unauthorized_admin") };
  }

  const parsedBody = revokeInvitationSchema.safeParse(formData);

  if (!parsedBody.success) {
    return {
      status: "error",
      message: parsedBody.error.errors
        .map((error) => tValidation(error.message))
        .join(", "),
    };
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
  return { status: "success", message: "" };
}
