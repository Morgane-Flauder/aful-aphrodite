"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Avatar } from "react-daisyui";

import { Link } from "@/src/navigation";

export default function DevContact() {
  const t = useTranslations("Footer");

  return (
    <div className="flex flex-col justify-between gap-2 sm:flex-row">
      <div className="flex items-center gap-1 sm:gap-2">
        <Avatar
          src="/assets/images/photo-morgane.jpg"
          shape="circle"
          size={22}
          className="-z-10"
        />
        <div className="prose-sm">
          {t("doneBy")}{" "}
          <Link
            className="link"
            href="https://www.linkedin.com/in/morgane-f-055b9541/"
          >
            Morgane Flauder
          </Link>{" "}
          · {t("rights")}
        </div>
      </div>
    </div>
  );
}
