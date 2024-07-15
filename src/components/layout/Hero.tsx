"use client";

import React from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import Title from "../ui/Title";

export default function Hero() {
  const t = useTranslations("Hero");

  return (
    <div className="flex flex-col items-center gap-10">
      <div className="flex flex-col items-center gap-4 text-center">
        <Title>{t("title")}</Title>
        <p className="w-3/4 text-base sm:w-full">{t("subtitle")}</p>
      </div>
      <Image
        src="/assets/images/port.jpeg"
        alt="Port"
        width="1000"
        height="1000"
        className="img-shadow aspect-video w-full max-w-screen-md rounded-xl bg-cover shadow-md"
      />
    </div>
  );
}
