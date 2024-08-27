import React from "react";
import { useTranslations } from "next-intl";

import Page from "@/src/components/ui/Page";
import SubTitle from "@/src/components/ui/SubTitle";
import { cn } from "@/src/lib/utils";

type ErrorPageProps = {
  errorMessage: string;
  children?: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>;

export default function ErrorPage({
  errorMessage,
  children,
  ...props
}: ErrorPageProps) {
  const t = useTranslations("Error");

  return (
    <Page
      title={t("title")}
      className={cn("max-w-xl text-error", props.className)}
    >
      <SubTitle>{errorMessage}</SubTitle>
      {children}
    </Page>
  );
}
