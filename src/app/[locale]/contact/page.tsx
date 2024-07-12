import React from "react";
import { useTranslations } from "next-intl";

import ContactInfo from "@/src/components/ContactInfo";
import Title from "@/src/components/ui/Title";

export default function Contact() {
  const t = useTranslations("Contact");

  return (
    <main>
      <div className="flex flex-col items-center gap-20">
        <Title>{t("title")}</Title>
        <ContactInfo />
      </div>
    </main>
  );
}
