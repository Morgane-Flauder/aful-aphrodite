import { getTranslations } from "next-intl/server";

import Title from "@/src/components/ui/Title";
import { checkRole } from "@/src/lib/roles";
import { Visibility } from "@/src/lib/types";

type ProtectedPageProps = {
  visibility: Visibility;
  children: React.ReactNode;
};

export default async function ProtectedPage({
  visibility,
  children,
}: ProtectedPageProps) {
  const t = await getTranslations("Error");

  if (
    visibility === "copropriétaire" &&
    !checkRole("copropriétaire") &&
    !checkRole("comité")
  ) {
    return <Title className="text-error">{t("unauthorizedCoowner")}</Title>;
  }

  if (visibility === "comité" && !checkRole("comité")) {
    return <Title className="text-error">{t("unauthorizedCommittee")}</Title>;
  }

  return <>{children}</>;
}
