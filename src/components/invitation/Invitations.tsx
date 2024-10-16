"use client";

import React, { useEffect, useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { FiCheck, FiRepeat, FiX, FiXCircle } from "rocketicons/fi";

import { inviteUser } from "@/src/app/[locale]/actions/inviteUser";
import { revokeInvitation } from "@/src/app/[locale]/actions/revokeInvitation";
import Loader from "@/src/components/ui/Loader";
import { roleColor } from "@/src/lib/constants";
import { Role } from "@/src/lib/types";
import { cn } from "@/src/lib/utils";
import { ActionState } from "@/src/lib/validation";

type Invitation = {
  id: string;
  emailAddress: string;
  publicMetadata: { role?: Role };
  createdAt: number;
  updatedAt: number;
  status: "pending" | "accepted" | "revoked" | "expired";
  revoked?: boolean | undefined;
};

type InvitationsProps = {
  invitations: Invitation[];
};

export default function Invitations({ invitations }: InvitationsProps) {
  const t = useTranslations("UserManagement.invitation.list.table");

  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return <Loader className="self-center" />;
  }

  const invitationsByEmail = invitations.reduce<Record<string, Invitation[]>>(
    (acc, invitation) => {
      const email = invitation.emailAddress;

      if (!Object.keys(acc).includes(email)) {
        acc[email] = [];
      }

      acc[email].push(invitation);
      return acc;
    },
    {},
  );

  return (
    <>
      <div className="hidden flex-col gap-2 sm:flex">
        <div className="mb-2 grid grid-cols-7 gap-2 font-bold">
          <div className="col-span-2">{t("email")}</div>
          <div>{t("role")}</div>
          <div className="col-span-1">{t("status")}</div>
          <div>{t("sendDate")}</div>
          <div className="col-span-2">{t("actions.title")}</div>
        </div>
        {Object.keys(invitationsByEmail).map((email) => {
          return (
            <Invitation key={email} invitation={invitationsByEmail[email][0]} />
          );
        })}
      </div>
      <div className="flex flex-col gap-1 sm:hidden">
        <div className="mb-2 grid grid-cols-8 gap-2 font-bold">
          <div className="col-span-4">{t("email")}</div>
          <div className="col-span-2 mx-auto">{t("status")}</div>
          <div className="col-span-2">{t("actions.title")}</div>
        </div>
        {Object.keys(invitationsByEmail).map((email) => {
          return (
            <Invitation key={email} invitation={invitationsByEmail[email][0]} />
          );
        })}
      </div>
    </>
  );
}

type InvitationProps = {
  invitation: Invitation;
};

function Invitation({ invitation }: InvitationProps) {
  const t = useTranslations("UserManagement");

  const createdAt = new Date(invitation.createdAt);

  return (
    <div className="grid grid-cols-8 gap-1 sm:grid-cols-7 sm:gap-2">
      <div className="col-span-4 my-auto text-xs sm:col-span-2 sm:text-sm">
        {invitation.emailAddress}
      </div>
      <div
        className={cn(
          "badge my-auto hidden sm:flex",
          invitation.publicMetadata.role &&
            `badge-${roleColor[invitation.publicMetadata.role]}`,
        )}
      >
        <div
          className={cn(
            invitation.publicMetadata.role &&
              `text-${roleColor[invitation.publicMetadata.role]}-content`,
          )}
        >
          {t(`role.${invitation.publicMetadata.role}`)}
        </div>
      </div>
      <div
        className={cn(
          "badge col-span-2 mx-auto my-auto w-fit sm:col-span-1 sm:w-full",
          invitation.status === "accepted" && "badge-success",
          invitation.status === "pending" && "badge-warning",
          (invitation.status === "revoked" ||
            invitation.status === "expired") &&
            "badge-error",
        )}
      >
        <div
          className={cn(
            "flex flex-row gap-1",
            invitation.status === "accepted" && "text-success-content",
            invitation.status === "pending" && "text-warning-content",
            (invitation.status === "revoked" ||
              invitation.status === "expired") &&
              "text-error-content",
          )}
        >
          <div className="hidden sm:flex">
            {t(`invitation.status.${invitation.status}.text`)}
          </div>
          <div>{t(`invitation.status.${invitation.status}.emoji`)}</div>
        </div>
      </div>
      <div className="my-auto hidden sm:block">
        {createdAt.toLocaleDateString()}
      </div>
      <div className="col-span-2">
        {invitation.status !== "accepted" && (
          <div className="flex flex-row items-center gap-1 sm:gap-2">
            <ResendInvitationButton invitation={invitation} />
            {invitation.status === "pending" && (
              <RevokeInvitationButton invitation={invitation} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

type ResendInvitationButtonProps = {
  invitation: Invitation;
};

function ResendInvitationButton({ invitation }: ResendInvitationButtonProps) {
  const t = useTranslations("UserManagement.invitation");

  const [isPending, startTransition] = useTransition();
  const [actionState, setActionState] = useState<ActionState>({
    status: "initial",
    message: "",
  });

  return (
    <div className="flex flex-col items-center gap-1">
      <button
        onClick={() => {
          startTransition(async () => {
            if (!invitation.revoked) {
              await revokeInvitation({ invitationId: invitation.id });
            }
            const newActionState = await inviteUser(actionState, {
              email: invitation.emailAddress,
              role: invitation.publicMetadata.role ?? "all",
              ignoreExisting: true,
            });
            setActionState(newActionState);
          });
        }}
        disabled={isPending}
        className={cn(
          "btn btn-outline btn-primary btn-xs",
          "px-1 sm:px-2",
          actionState.status === "success" && "btn-success sm:btn-primary",
        )}
      >
        <div className="hidden sm:block">
          {isPending ? (
            <Loader />
          ) : (
            <div className="flex flex-row items-center gap-1">
              {actionState.status === "success" ? (
                <>
                  <FiCheck className="icon-sm icon-success flex sm:hidden" />
                  <FiRepeat className="icon-sm icon-primary hidden sm:flex" />
                </>
              ) : (
                <FiRepeat className="icon-sm icon-primary" />
              )}
              {t("list.table.actions.resend")}
            </div>
          )}
        </div>
      </button>
      {actionState.status === "error" && (
        <div className="text-xs text-error">{actionState.message}</div>
      )}
      {actionState.status === "success" && (
        <div className="hidden flex-row items-center sm:flex">
          <div className="text-xs text-success">
            {t("form.invitationSentSuccessfully")}
          </div>
          <button
            onClick={() => setActionState({ status: "initial", message: "" })}
            className="btn btn-link btn-xs"
          >
            <FiXCircle className="icon-sm icon-success" />
          </button>
        </div>
      )}
    </div>
  );
}

type RevokeInvitationButtonProps = {
  invitation: Invitation;
};

function RevokeInvitationButton({ invitation }: RevokeInvitationButtonProps) {
  const t = useTranslations("UserManagement.invitation");

  const [isPending, startTransition] = useTransition();
  const [actionState, setActionState] = useState<ActionState>({
    status: "initial",
    message: "",
  });

  return (
    <div className="flex flex-col items-center gap-1">
      <button
        onClick={() => {
          startTransition(async () => {
            const newActionState = await revokeInvitation({
              invitationId: invitation.id,
            });
            setActionState(newActionState);
          });
        }}
        disabled={isPending}
        className="btn btn-outline btn-error btn-xs px-1 sm:px-2"
      >
        <div className="hidden sm:block">
          {isPending ? (
            <Loader />
          ) : (
            <div>
              <FiX className="icon-sm icon-error" />
              {t("list.table.actions.cancel")}
            </div>
          )}
        </div>
      </button>
      {actionState.status === "error" && (
        <div className="text-error">{actionState.message}</div>
      )}
    </div>
  );
}
