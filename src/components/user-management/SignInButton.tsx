import { SignInButton as SignInButtonClerk } from "@clerk/nextjs";
import { useTranslations } from "next-intl";

export default function SignInButton() {
  const t = useTranslations("UserManagement.signIn");

  return (
    <SignInButtonClerk>
      <button className="btn btn-primary">{t("title")}</button>
    </SignInButtonClerk>
  );
}
