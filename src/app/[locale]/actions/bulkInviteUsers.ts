"use server";

import { revalidatePath } from "next/cache";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { ClerkAPIResponseError } from "@clerk/shared";
import { getTranslations } from "next-intl/server";
import { z } from "zod";

import { roleName } from "@/src/lib/constants";
import { getRole, hasAccess } from "@/src/lib/roles";
import { Role } from "@/src/lib/types";
import { ActionState, bulkInviteUserSchema } from "@/src/lib/validation";

export async function bulkInviteUsers(
  currentState: ActionState,
  data: z.infer<typeof bulkInviteUserSchema>,
): Promise<ActionState> {
  const t = await getTranslations("UserManagement.invitation.bulkForm");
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

  const parsedBody = bulkInviteUserSchema.safeParse(data);

  if (!parsedBody.success) {
    return {
      status: "error",
      message: parsedBody.error.errors
        .map((error) => tValidation(error.message))
        .join("\n"),
    };
  }

  const { emails, role } = parsedBody.data;

  const result: { emailsError: string[]; emailsSuccess: string[] } = {
    emailsError: [],
    emailsSuccess: [],
  };

  const sendEmail = emails.map(async (email) => {
    try {
      await clerkClient().invitations.createInvitation({
        emailAddress: email,
        redirectUrl: `${process.env.IS_PROD ? "https://aphrodite-aful.fr" : "https://clerk.aphrodite-aful.fr"}/inscription`,
        publicMetadata: {
          role: roleName[role as Role],
        },
      });

      result.emailsSuccess.push(email);
    } catch (error: unknown) {
      if (error instanceof ClerkAPIResponseError) {
        result.emailsError.push(
          error.errors
            .map((e) => t(`clerkApiError.${e.code}`, { email }))
            .join(", "),
        );
      }
    }
  });

  await Promise.all(sendEmail);

  revalidatePath("/invitation");

  if (result.emailsError.length === 0) {
    return {
      status: "success",
      message: `${t("invitationsSentSuccessfully")}${result.emailsSuccess.join(", ")}`,
    };
  } else if (result.emailsSuccess.length === 0) {
    return {
      status: "error",
      message: result.emailsError.join("\n"),
    };
  } else {
    return {
      status: "mixed",
      message: `${t("invitationsSentSuccessfully")}${result.emailsSuccess.join(", ")}|${result.emailsError.join("\n")}`,
    };
  }
}
