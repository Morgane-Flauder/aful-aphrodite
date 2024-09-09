import React from "react";
import { getTranslations } from "next-intl/server";

import Page from "@/src/components/ui/Page";
import SubTitle from "@/src/components/ui/SubTitle";
import { cn } from "@/src/lib/utils";

type ErrorPageProps = {
  errorMessage?: string;
  children?: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>;

export default async function ErrorPage({
  errorMessage,
  children,
  ...props
}: ErrorPageProps) {
  const t = await getTranslations("Error");

  return (
    <Page
      title={t("title")}
      className={cn("max-w-xl text-error", props.className)}
    >
      {errorMessage && <SubTitle>{errorMessage}</SubTitle>}
      {children}
    </Page>
  );
}
