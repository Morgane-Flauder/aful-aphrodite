"use client";

import { useSearchParams } from "next/navigation";
import { SignUp } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";

import ErrorPage from "@/src/components/ui/ErrorPage";
import Page from "@/src/components/ui/Page";

export default function SignUpPage() {
  const t = useTranslations("UserManagement.signUp");
  const { resolvedTheme } = useTheme();
  const params = useSearchParams();

  const ticket = params.get("__clerk_ticket");

  if (!ticket) {
    // TODO: button "ask for invitation"?
    return <ErrorPage errorMessage={t("errorNoInvitation")} />;
  }

  return (
    <Page title={t("title")}>
      <SignUp
        appearance={{
          ...(resolvedTheme === "dark" && { baseTheme: dark }),
        }}
      />
    </Page>
  );
}
