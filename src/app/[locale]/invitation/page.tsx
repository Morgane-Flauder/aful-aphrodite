import { getTranslations } from "next-intl/server";

import ClientOnly from "@/src/components/invitation/ClientOnly";
import InvitationForms from "@/src/components/invitation/InvitationForms";
import InvitationList from "@/src/components/invitation/InvitationList";
import ProtectedPage from "@/src/components/user-management/ProtectedPage";

export default async function InvitationPage() {
  const t = await getTranslations("UserManagement.invitation");

  return (
    <ProtectedPage title={t("title")} visibility="admin">
      <ClientOnly>
        <InvitationForms />
      </ClientOnly>
      <InvitationList />
    </ProtectedPage>
  );
}
