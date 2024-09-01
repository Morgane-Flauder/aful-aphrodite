import { auth } from "@clerk/nextjs/server";
import { getTranslations } from "next-intl/server";

import ErrorPage from "@/src/components/ui/ErrorPage";
import Page from "@/src/components/ui/Page";
import SignInButton from "@/src/components/user-management/SignInButton";
import { getRole, hasAccess } from "@/src/lib/roles";
import { Role } from "@/src/lib/types";

type ProtectedPageProps = {
  title?: string;
  visibility: Role;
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

  if (
    !hasAccess({
      role: getRole(authObject.sessionClaims?.metadata.role),
      visibility,
    })
  ) {
    return (
      <ErrorPage errorMessage={t(`unauthorized_${visibility}`)} {...props}>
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
