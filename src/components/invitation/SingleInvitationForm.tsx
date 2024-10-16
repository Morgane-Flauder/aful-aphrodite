"use client";

import { useTransition } from "react";
import { useTranslations } from "next-intl";
import { useFormState } from "react-dom";
import { FiXCircle } from "rocketicons/fi";

import { inviteUser } from "@/src/app/[locale]/actions/inviteUser";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/src/components/ui/form";
import { Input } from "@/src/components/ui/input";
import Loader from "@/src/components/ui/Loader";
import { RadioGroup, RadioGroupItem } from "@/src/components/ui/radio-group";
import SubTitle from "@/src/components/ui/SubTitle";
import { useZodForm } from "@/src/lib/hooks";
import { Role } from "@/src/lib/types";
import { cn } from "@/src/lib/utils";
import { ActionState, inviteUserSchema } from "@/src/lib/validation";

const availableRoles: Role[] = ["coowner", "delegate", "committee"];

export default function SingleInvitationForm() {
  const t = useTranslations("UserManagement.invitation.form");
  const [isPending, startTransition] = useTransition();

  const form = useZodForm({
    schema: inviteUserSchema,
    defaultValues: {
      email: "",
      role: "coowner",
    },
  });

  const [state, formAction] = useFormState(inviteUser, {
    status: "initial",
    message: "",
  } as ActionState);

  return (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <SubTitle>{t("title")}</SubTitle>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(() => {
            startTransition(() => {
              formAction(form.getValues());
              form.reset();
            });
          })}
          className="flex flex-col gap-6"
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("fields.email.title")}</FormLabel>
                <FormControl>
                  <Input placeholder="exemple@gmail.com" {...field} />
                </FormControl>
                <FormMessage />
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
            {isPending ? <Loader /> : t("button.sendInvitation")}
          </button>
        </form>
      </Form>

      {state.status === "success" && (
        <div className="flex flex-row items-center">
          <div className="text-success">{state.message}</div>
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
        <div className="text-error">{state.message}</div>
      )}
    </div>
  );
}
