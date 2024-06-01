import React from "react";
import { useTranslations } from "next-intl";

import ContactInfo from "@/src/components/ContactInfo";

export default function Contact() {
  const t = useTranslations("Contact");

  return (
    <main>
      <div className="flex flex-col items-center gap-20">
        <h1 className="text-5xl tracking-tighter sm:text-6xl">{t("title")}</h1>
        <ContactInfo />
      </div>
    </main>
  );
}
