"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { FiMail, FiMapPin, FiPhone } from "rocketicons/fi";

import ContactCard, {
  ContactDetail,
} from "@/src/components/data-display/ContactCard";

export default function ContactInfo() {
  const t = useTranslations("Contact");

  const contactDetails: ContactDetail[] = [
    { title: t("phone"), description: "04 68 40 74 94", icon: FiPhone },
    {
      title: t("email"),
      description: "afulaphrodite@hotmail.com",
      icon: FiMail,
    },
    {
      title: t("address"),
      description: "Aphrodite Village\n3, rue de la Nature\n11370 Leucate",
      icon: FiMapPin,
    },
  ];

  return (
    <div className="flex w-full flex-col justify-center gap-3 sm:flex-row">
      {contactDetails.map((contactDetail) => (
        <ContactCard key={contactDetail.title} {...contactDetail} />
      ))}
    </div>
  );
}
