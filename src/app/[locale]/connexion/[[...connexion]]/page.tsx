"use client";

import { SignIn } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";

import Page from "@/src/components/ui/Page";

export default function SignInPage() {
  const t = useTranslations("UserManagement.signIn");
  const { resolvedTheme } = useTheme();

  return (
    <Page title={t("title")}>
      <SignIn
        appearance={{
          ...(resolvedTheme === "dark" && { baseTheme: dark }),
          elements: {
            footerAction: { display: "none" }, // Remove signup link
          },
        }}
      />
    </Page>
  );
}
