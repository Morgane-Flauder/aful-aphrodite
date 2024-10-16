"use client";

import React from "react";
import { PortableTextBlock } from "@portabletext/react";
import { useTranslations } from "next-intl";
import type { IconType } from "rocketicons";
import { FiMail, FiMapPin, FiPhone } from "rocketicons/fi";

import CustomPortableText from "@/src/components/ui/portable-text/CustomPortableText";
import { ContactType } from "@/src/lib/types";
import { cn } from "@/src/lib/utils";

type ContactCardProps = {
  type: ContactType;
  description: PortableTextBlock[];
} & {
  className?: React.ComponentProps<"div">["className"];
};

export default function ContactCard({
  type,
  description,
  className,
}: ContactCardProps) {
  const t = useTranslations("Contact");

  const contactCardDisplay: Record<
    ContactType,
    { title: string; icon: IconType }
  > = {
    phone: { title: t("phone"), icon: FiPhone },
    email: {
      title: t("email"),
      icon: FiMail,
    },
    address: {
      title: t("address"),
      icon: FiMapPin,
    },
  };

  const Icon = contactCardDisplay[type].icon;

  return (
    <div className={cn("card card-bordered -z-10 bg-base-200", className)}>
      <div className="card-body">
        <Icon className="icon-primary-xl" />
        <div className="card-title">{contactCardDisplay[type].title}</div>
        <CustomPortableText blockContent={description} className="not-prose" />
      </div>
    </div>
  );
}
