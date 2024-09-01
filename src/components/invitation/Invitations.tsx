"use client";

import React, { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { Button, Loading } from "react-daisyui";
import { FiCheck, FiRepeat, FiX, FiXCircle } from "rocketicons/fi";

import { api } from "@/src/lib/api";
import { Visibility } from "@/src/lib/types";
import { cn } from "@/src/lib/utils";
import { useRouter } from "@/src/navigation";

type Invitation = {
  id: string;
  emailAddress: string;
  publicMetadata: { role?: Visibility };
  createdAt: number;
  updatedAt: number;
  status: "pending" | "accepted" | "revoked";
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
    return <Loading className="self-center" />;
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
  const role =
    invitation.publicMetadata.role === "copropriétaire"
      ? "coowner"
      : "committee";

  return (
    <div className="grid grid-cols-8 gap-1 sm:grid-cols-7 sm:gap-2">
      <div className="col-span-4 my-auto text-xs sm:col-span-2 sm:text-sm">
        {invitation.emailAddress}
      </div>
      <div
        className={cn(
          "badge my-auto hidden sm:flex",
          role === "coowner" && "badge-primary",
          role === "committee" && "badge-secondary",
        )}
      >
        <div
          className={cn(
            role === "coowner" && "text-primary-content",
            role === "committee" && "text-secondary-content",
          )}
        >
          {t(`role.${role}`)}
        </div>
      </div>
      <div
        className={cn(
          "badge col-span-2 mx-auto my-auto w-fit sm:col-span-1 sm:w-full",
          invitation.status === "accepted" && "badge-success",
          invitation.status === "pending" && "badge-warning",
          invitation.status === "revoked" && "badge-error",
        )}
      >
        <div
          className={cn(
            "flex flex-row gap-1",
            invitation.status === "accepted" && "text-success-content",
            invitation.status === "pending" && "text-warning-content",
            invitation.status === "revoked" && "text-error-content",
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
  const router = useRouter();

  const inviteMutation = useMutation({
    mutationFn: () => {
      return api
        .post(
          {
            role: invitation.publicMetadata.role,
            email: invitation.emailAddress,
            ignoreExisting: true,
          },
          "/invitation/invite",
        )
        .res();
    },
    onSuccess: () => router.refresh(),
  });

  const revokeMutation = useMutation({
    mutationFn: () => {
      return api
        .post({ invitationId: invitation.id }, "/invitation/revoke")
        .res();
    },
    onSuccess: () => router.refresh(),
  });

  return (
    <div className="flex flex-col items-center gap-1">
      <Button
        color="primary"
        variant="outline"
        size="xs"
        onClick={() => {
          revokeMutation.mutate();
          inviteMutation.mutate();
        }}
        loading={inviteMutation.isPending}
        disabled={inviteMutation.isPending}
        startIcon={
          inviteMutation.isSuccess ? (
            <>
              <FiCheck className="icon-sm icon-success flex sm:hidden" />
              <FiRepeat className="icon-sm icon-primary hidden sm:flex" />
            </>
          ) : (
            <FiRepeat className="icon-sm icon-primary" />
          )
        }
        className={cn(
          "px-1 sm:px-2",
          inviteMutation.isSuccess && "btn-success sm:btn-primary",
        )}
      >
        <div className="hidden sm:block">{t("list.table.actions.resend")}</div>
      </Button>
      {inviteMutation.isError && (
        <div className="text-xs text-error">{inviteMutation.error.message}</div>
      )}
      {inviteMutation.isSuccess && (
        <div className="hidden flex-row items-center sm:flex">
          <div className="text-xs text-success">
            {t("form.invitationSentSuccessfully")}
          </div>
          <Button
            size="xs"
            startIcon={<FiXCircle className="icon-sm icon-success" />}
            onClick={() => inviteMutation.reset()}
            className="btn-link"
          />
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
  const router = useRouter();

  const revokeMutation = useMutation({
    mutationFn: () => {
      return api
        .post({ invitationId: invitation.id }, "/invitation/revoke")
        .res();
    },
    onSuccess: () => router.refresh(),
  });

  return (
    <div className="flex flex-col items-center gap-1">
      <Button
        color="error"
        variant="outline"
        size="xs"
        onClick={() => revokeMutation.mutate()}
        loading={revokeMutation.isPending}
        disabled={revokeMutation.isPending}
        startIcon={<FiX className="icon-sm icon-error" />}
        className="px-1 sm:px-2"
      >
        <div className="hidden sm:block">{t("list.table.actions.cancel")}</div>
      </Button>
      {revokeMutation.isError && (
        <div className="text-error">{revokeMutation.error.message}</div>
      )}
    </div>
  );
}
