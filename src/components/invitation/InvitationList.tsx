import { clerkClient } from "@clerk/nextjs/server";
import { getTranslations } from "next-intl/server";

import Invitations from "@/src/components/invitation/Invitations";
import SubTitle from "@/src/components/ui/SubTitle";
import { Visibility } from "@/src/lib/types";

export default async function InvitationList() {
  const t = await getTranslations("UserManagement.invitation.list");

  const { data: clerkInvitations } =
    await clerkClient().invitations.getInvitationList();
  const { data: revokedClerkInvitations } =
    await clerkClient().invitations.getInvitationList({ status: "revoked" });

  const invitations = [...clerkInvitations, ...revokedClerkInvitations].map(
    (clerkInvitation) => {
      return {
        ...clerkInvitation,
        status: clerkInvitation.status as "pending" | "accepted" | "revoked",
        publicMetadata: {
          role: clerkInvitation.publicMetadata
            ? (clerkInvitation.publicMetadata["role"] as Visibility)
            : "copropriétaire",
        },
      };
    },
  );

  return (
    <div className="flex flex-col gap-8">
      <SubTitle>{t("title")}</SubTitle>
      <Invitations invitations={invitations} />
    </div>
  );
}
