"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { useFormState } from "react-dom";
import { FiXCircle } from "rocketicons/fi";
import { z } from "zod";

import { bulkInviteUsers } from "@/src/app/[locale]/actions/bulkInviteUsers";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/src/components/ui/form";
import { Input } from "@/src/components/ui/input";
import Loader from "@/src/components/ui/Loader";
import { RadioGroup, RadioGroupItem } from "@/src/components/ui/radio-group";
import SubTitle from "@/src/components/ui/SubTitle";
import { roleName } from "@/src/lib/constants";
import { useZodForm } from "@/src/lib/hooks";
import { Role } from "@/src/lib/types";
import { cn } from "@/src/lib/utils";
import { ActionState } from "@/src/lib/validation";

const availableRoles: Role[] = ["coowner", "delegate", "committee"];

const bulkInviteUserSchemaForm = z.object({
  emailFile: z.instanceof(FileList),
  role: z.enum(Object.keys(roleName) as [string, ...string[]], {
    required_error: "required",
    invalid_type_error: "role.invalidType",
  }),
});

export default function BulkInvitationForm() {
  const t = useTranslations("UserManagement.invitation.bulkForm");
  const tValidation = useTranslations("Validation");
  const [isPending, startTransition] = useTransition();
  const [invalidEmailsMessage, setInvalidEmailsMessage] = useState<string>();

  const form = useZodForm({
    schema: bulkInviteUserSchemaForm,
    defaultValues: {
      emailFile: undefined,
      role: "coowner",
    },
  });
  const fileRef = form.register("emailFile");

  const [state, formAction] = useFormState(bulkInviteUsers, {
    status: "initial",
    message: "",
  } as ActionState);

  return (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <SubTitle>{t("title")}</SubTitle>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(() => {
            startTransition(async () => {
              setInvalidEmailsMessage(undefined);
              state.status = "initial";
              const submittedFile = form.getValues().emailFile.item(0);
              if (!submittedFile) {
                form.setError("emailFile", {
                  type: "required",
                  message: "file.required",
                });
              } else {
                const emailsString = await submittedFile.text();
                if (!emailsString) {
                  form.setError("emailFile", {
                    type: "parsingError",
                    message: "file.parsingerror",
                  });
                } else {
                  const notEmails: string[] = [];
                  const parsedEmails: string[] = [];
                  emailsString
                    .split("\n")
                    .flatMap((line) => line.split(","))
                    .map((email) => email.trim())
                    .map((email) => {
                      const parsedEmail = z.string().email().safeParse(email);
                      if (parsedEmail.success) {
                        parsedEmails.push(parsedEmail.data);
                      } else {
                        notEmails.push(email);
                      }
                    });

                  if (parsedEmails.length === 0) {
                    form.setError("emailFile", {
                      type: "emailsInvalid",
                      message: "file.invalidemails",
                    });
                  } else {
                    if (notEmails.length > 0) {
                      setInvalidEmailsMessage(
                        tValidation("emails.invalid", {
                          emails: notEmails.join(", "),
                        }),
                      );
                    } else {
                      setInvalidEmailsMessage(undefined);
                    }
                    formAction({
                      role: form.getValues().role,
                      emails: parsedEmails,
                    });
                    form.reset();
                  }
                }
              }
            });
          })}
          className="flex flex-col gap-6"
        >
          <FormField
            control={form.control}
            name="emailFile"
            render={() => (
              <FormItem>
                <FormLabel>{t("fields.emailFile.title")}</FormLabel>
                <FormControl>
                  <Input type="file" accept="text/plain" {...fileRef} />
                </FormControl>
                <FormMessage />
                <FormDescription>
                  {t("fields.emailFile.description")}
                </FormDescription>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="role"
            render={({ field }) => (
              <FormItem>
                <input type="hidden" name={field.name} value={field.value} />
                <FormLabel>{t("fields.role.title")}</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="flex flex-col space-y-1"
                  >
                    {availableRoles.map((role) => {
                      return (
                        <FormItem
                          key={role}
                          className="flex items-center space-x-3 space-y-0"
                        >
                          <FormControl>
                            <RadioGroupItem value={role} />
                          </FormControl>
                          <FormLabel className="font-normal">
                            {t(`fields.role.${role}`)}
                          </FormLabel>
                        </FormItem>
                      );
                    })}
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <button
            type="submit"
            className={cn(
              "btn btn-primary disabled:bg-base-300 disabled:text-opacity-50",
            )}
            disabled={
              isPending ||
              (form.formState.isSubmitted && !form.formState.isValid)
            }
          >
            {isPending ? <Loader /> : t("button.sendInvitations")}
          </button>
        </form>
      </Form>

      {invalidEmailsMessage && (
        <div className="text-error">{invalidEmailsMessage}</div>
      )}

      {state.status === "success" && (
        <div className="flex flex-row items-center">
          <div className="whitespace-pre-line text-success">
            {state.message}
          </div>
          <button
            onClick={() => {
              state.status = "initial";
              form.reset();
            }}
            className="btn btn-link"
          >
            <FiXCircle className="icon-success" />
          </button>
        </div>
      )}

      {state.status === "error" && (
        <div className="whitespace-pre-line text-error">{state.message}</div>
      )}

      {state.status === "mixed" && (
        <div className="flex flex-col gap-4">
          <div className="whitespace-pre-line text-error">
            {state.message.split("|")[1]}
          </div>
          <div className="whitespace-pre-line text-success">
            {state.message.split("|")[0]}
          </div>
        </div>
      )}
    </div>
  );
}
