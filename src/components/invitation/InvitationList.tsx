import { clerkClient } from "@clerk/nextjs/server";
import { getTranslations } from "next-intl/server";

import Invitations from "@/src/components/invitation/Invitations";
import SubTitle from "@/src/components/ui/SubTitle";
import { getRole } from "@/src/lib/roles";

export default async function InvitationList() {
  const t = await getTranslations("UserManagement.invitation.list");

  const { data: clerkInvitations } =
    await clerkClient().invitations.getInvitationList({ limit: 500 });
  const { data: revokedClerkInvitations } =
    await clerkClient().invitations.getInvitationList({
      status: "revoked",
      limit: 500,
    });

  const invitations = [...clerkInvitations, ...revokedClerkInvitations].map(
    (clerkInvitation) => {
      return {
        ...clerkInvitation,
        status: clerkInvitation.status as
          | "pending"
          | "accepted"
          | "revoked"
          | "expired",
        publicMetadata: {
          role: clerkInvitation.publicMetadata
            ? getRole(clerkInvitation.publicMetadata["role"] as string)
            : "all",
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
