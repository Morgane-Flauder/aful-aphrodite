"use server";

import { revalidatePath } from "next/cache";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { ClerkAPIResponseError } from "@clerk/shared";
import { getTranslations } from "next-intl/server";
import { z } from "zod";

import { roleName } from "@/src/lib/constants";
import { getRole, hasAccess } from "@/src/lib/roles";
import { Role } from "@/src/lib/types";
import { ActionState, inviteUserSchema } from "@/src/lib/validation";

export async function inviteUser(
  currentState: ActionState,
  data: z.infer<typeof inviteUserSchema>,
): Promise<ActionState> {
  const t = await getTranslations("UserManagement.invitation.form");
  const tError = await getTranslations("Error");
  const tValidation = await getTranslations("Validation");

  const authObject = auth();

  // If there is no signed-in user, this will return a 404 error
  authObject.protect();

  if (
    !hasAccess({
      role: getRole(authObject.sessionClaims?.metadata.role),
      visibility: "admin",
    })
  ) {
    return { status: "error", message: tError("unauthorized_admin") };
  }

  const parsedBody = inviteUserSchema.safeParse(data);

  if (!parsedBody.success) {
    return {
      status: "error",
      message: parsedBody.error.errors
        .map((error) => tValidation(error.message))
        .join(", "),
    };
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
      return {
        status: "error",
        message: error.errors
          .map((e) => t(`clerkApiError.${e.code}`, { email }))
          .join(","),
      };
    }
  }

  revalidatePath("/invitation");
  return {
    status: "success",
    message: t("invitationSentSuccessfully", {
      email,
    }),
  };
}
