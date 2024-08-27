import React from "react";
import { useTranslations } from "next-intl";

import ContactInfo from "@/src/components/ContactInfo";
import Page from "@/src/components/ui/Page";

export default function Contact() {
  const t = useTranslations("Contact");

  return (
    <Page title={t("title")}>
      <ContactInfo />
    </Page>
  );
}
