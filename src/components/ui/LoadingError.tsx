"use client";

import React, { useTransition } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button } from "react-daisyui";

import H3 from "@/src/components/ui/H3";

export default function LoadingError() {
  const t = useTranslations("Error");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function retry() {
    startTransition(() => router.refresh());
  }

  return (
    <div className="flex flex-col items-center gap-3 text-error">
      <H3>{t("loadingError")}</H3>
      <Button
        size="sm"
        onClick={retry}
        loading={isPending}
        disabled={isPending}
        className="w-fit"
      >
        {t("retry")}
      </Button>
    </div>
  );
}
