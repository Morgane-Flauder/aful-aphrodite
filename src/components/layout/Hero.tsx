"use client";

import React from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("Hero");

  return (
    <div className="flex flex-col items-center gap-10">
      <div className="flex flex-col items-center gap-4 text-center">
        <h1 className="text-5xl tracking-tighter sm:text-6xl">{t("title")}</h1>
        <p className="w-3/4 text-base sm:w-full">{t("subtitle")}</p>
      </div>
      <Image
        src="/assets/images/port.jpeg"
        alt="Port"
        width="1000"
        height="1000"
        className="aspect-video w-full rounded-xl bg-cover"
      />
    </div>
  );
}
