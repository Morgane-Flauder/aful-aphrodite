import React from "react";
import { Card } from "react-daisyui";
import type { IconType } from "rocketicons";

import { cn } from "@/src/lib/utils";

export type ContactDetail = {
  title: string;
  description: string;
  icon: IconType;
};

type ContactCardProps = ContactDetail & {
  className?: React.ComponentProps<"div">["className"];
};

export default function ContactCard({
  title,
  description,
  icon: Icon,
  className,
}: ContactCardProps) {
  return (
    <Card bordered className={cn("-z-10 bg-base-300", className)}>
      <Card.Body>
        <Icon className="icon-primary-xl" />
        <Card.Title>{title}</Card.Title>
        <p className="whitespace-pre-wrap">{description}</p>
      </Card.Body>
    </Card>
  );
}
