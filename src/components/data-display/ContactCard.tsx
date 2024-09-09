"use client";

import React from "react";
import { PortableTextBlock } from "@portabletext/react";
import { useTranslations } from "next-intl";
import { Card } from "react-daisyui";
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
    <Card bordered className={cn("-z-10 bg-base-200", className)}>
      <Card.Body>
        <Icon className="icon-primary-xl" />
        <Card.Title>{contactCardDisplay[type].title}</Card.Title>
        <CustomPortableText blockContent={description} className="not-prose" />
      </Card.Body>
    </Card>
  );
}
