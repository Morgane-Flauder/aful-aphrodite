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
    { title: t("phone"), description: "01.23.45.67.89", icon: FiPhone },
    { title: t("email"), description: "contact@support.com", icon: FiMail },
    {
      title: t("address"),
      description: "1234 Lorem Ipsum St, 12345, Miami, EEUU",
      icon: FiMapPin,
    },
  ];

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      {contactDetails.map((contactDetail) => (
        <ContactCard
          key={contactDetail.title}
          className="w-full sm:w-1/3"
          {...contactDetail}
        />
      ))}
    </div>
  );
}
