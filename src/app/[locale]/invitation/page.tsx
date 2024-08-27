import { getTranslations } from "next-intl/server";

import InvitationForm from "@/src/components/invitation/InvitationForm";
import InvitationList from "@/src/components/invitation/InvitationList";
import ProtectedPage from "@/src/components/user-management/ProtectedPage";

export default async function InvitationPage() {
  const t = await getTranslations("UserManagement.invitation");

  return (
    <ProtectedPage title={t("title")} visibility="admin">
      <InvitationForm />
      <InvitationList />
    </ProtectedPage>
  );
}
