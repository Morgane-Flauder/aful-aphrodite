"use client";

import { useState } from "react";
import { Button } from "react-daisyui";

import BulkInvitationForm from "@/src/components/invitation/BulkInvitationForm";
import SingleInvitationForm from "@/src/components/invitation/SingleInvitationForm";

export default function InvitationForms() {
  const [formType, setFormType] = useState<"single" | "bulk">("single");

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex flex-row gap-4">
        <Button
          active={formType === "single"}
          color="secondary"
          variant="outline"
          onClick={() => setFormType("single")}
        >
          Envoyer une invitation
        </Button>
        <Button
          active={formType === "bulk"}
          color="secondary"
          variant="outline"
          onClick={() => setFormType("bulk")}
        >
          Envoyer plusieurs invitations
        </Button>
      </div>
      {formType === "single" ? (
        <SingleInvitationForm />
      ) : (
        <BulkInvitationForm />
      )}
    </div>
  );
}
