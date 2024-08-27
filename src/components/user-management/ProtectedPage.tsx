import { auth } from "@clerk/nextjs/server";
import { getTranslations } from "next-intl/server";

import ErrorPage from "@/src/components/ui/ErrorPage";
import Page from "@/src/components/ui/Page";
import SignInButton from "@/src/components/user-management/SignInButton";
import { isAdmin, isCommitte, isCoowner } from "@/src/lib/roles";
import { Visibility } from "@/src/lib/types";

type ProtectedPageProps = {
  title?: string;
  visibility: Visibility;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>;

export default async function ProtectedPage({
  title,
  visibility,
  children,
  ...props
}: ProtectedPageProps) {
  const t = await getTranslations("Error");
  const authObject = auth();

  if (visibility === "copropriétaire" && !isCoowner(authObject)) {
    return (
      <ErrorPage errorMessage={t("unauthorizedCoowner")} {...props}>
        {!authObject.userId && <SignInButton />}
      </ErrorPage>
    );
  }

  if (visibility === "comité" && !isCommitte(authObject)) {
    return (
      <ErrorPage errorMessage={t("unauthorizedCommittee")} {...props}>
        {!authObject.userId && <SignInButton />}
      </ErrorPage>
    );
  }

  if (visibility === "admin" && !isAdmin(authObject)) {
    return (
      <ErrorPage errorMessage={t("unauthorizedAdmin")} {...props}>
        {!authObject.userId && <SignInButton />}
      </ErrorPage>
    );
  }

  return (
    <Page title={title} {...props}>
      {children}
    </Page>
  );
}
