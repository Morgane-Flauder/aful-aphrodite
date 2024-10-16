"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import BulkInvitationForm from "@/src/components/invitation/BulkInvitationForm";
import SingleInvitationForm from "@/src/components/invitation/SingleInvitationForm";
import { cn } from "@/src/lib/utils";

export default function InvitationForms() {
  const t = useTranslations("UserManagement.invitation");

  const [formType, setFormType] = useState<"single" | "bulk">("single");

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex flex-row gap-4">
        <button
          onClick={() => setFormType("single")}
          className={cn(
            "btn btn-outline btn-secondary",
            formType === "single" && "btn-active",
          )}
        >
          {t("form.title")}
        </button>
        <button
          onClick={() => setFormType("bulk")}
          className={cn(
            "btn btn-outline btn-secondary",
            formType === "bulk" && "btn-active",
          )}
        >
          {t("bulkForm.title")}
        </button>
      </div>
      {formType === "single" ? (
        <SingleInvitationForm />
      ) : (
        <BulkInvitationForm />
      )}
    </div>
  );
}
