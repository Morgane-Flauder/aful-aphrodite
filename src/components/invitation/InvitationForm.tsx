"use client";

import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { Button } from "react-daisyui";
import { FiXCircle } from "rocketicons/fi";
import { z } from "zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/src/components/ui/form";
import { Input } from "@/src/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/src/components/ui/radio-group";
import SubTitle from "@/src/components/ui/SubTitle";
import { api } from "@/src/lib/api";
import { useZodForm } from "@/src/lib/hooks";
import { Role } from "@/src/lib/types";
import { cn } from "@/src/lib/utils";
import { useRouter } from "@/src/navigation";

const availableRoles: Role[] = ["coowner", "representative", "committee"];

const schema = z.object({
  email: z
    .string()
    .min(1, { message: "required" })
    .email({ message: "email.valid" }),
  role: z.enum(availableRoles as [string, ...string[]], {
    required_error: "required",
  }),
});

export default function InvitationForm() {
  const t = useTranslations("UserManagement.invitation.form");
  const router = useRouter();

  const form = useZodForm({
    schema,
    defaultValues: {
      email: "",
      role: "coowner",
    },
  });

  const inviteMutation = useMutation({
    mutationFn: ({ formData }: { formData: z.infer<typeof schema> }) => {
      return api.post({ ...formData }, "/invitation/invite").res();
    },
    onSuccess: () => router.refresh(),
  });

  const onSubmitForm = form.handleSubmit((props) => {
    form.resetField("email");
    inviteMutation.mutate({ formData: props });
  });

  return (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <SubTitle>{t("title")}</SubTitle>
      <Form {...form}>
        <form onSubmit={onSubmitForm} className="flex flex-col gap-6">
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

          <Button
            type="submit"
            color="primary"
            className={cn("disabled:bg-base-300 disabled:text-opacity-50")}
            loading={inviteMutation.isPending}
            disabled={
              inviteMutation.isPending || !!form.formState.errors.email?.message
            }
          >
            {t("button.sendInvitation")}
          </Button>
        </form>
      </Form>

      {inviteMutation.isSuccess && (
        <div className="flex flex-row items-center">
          <div className="text-success">
            {t("invitationSentSuccessfully", {
              email: inviteMutation.variables.formData.email,
            })}
          </div>
          <Button
            startIcon={<FiXCircle className="icon-success" />}
            onClick={() => inviteMutation.reset()}
            className="btn-link"
          />
        </div>
      )}

      {inviteMutation.isError && (
        <div className="text-error">
          {t(`clerkApiError.${inviteMutation.error.message}`, {
            email: inviteMutation.variables.formData.email,
          })}
        </div>
      )}
    </div>
  );
}
