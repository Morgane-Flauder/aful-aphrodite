import React from "react";
import { getTranslations } from "next-intl/server";

import { getNavigationItems } from "@/sanity/queries/getNavigationItems";
import DevContact from "@/src/components/layout/DevContact";
import WebsiteContact from "@/src/components/layout/WebsiteContact";
import H2 from "@/src/components/ui/H2";
import LoadingError from "@/src/components/ui/LoadingError";
import { cn } from "@/src/lib/utils";
import { Link } from "@/src/navigation";

export default function Footer() {
  return (
    <div className="w-screen">
      <div className="divider m-0 h-fit p-0"></div>
      <div className="mx-auto flex max-w-screen-xl flex-col-reverse justify-center gap-10 p-6 sm:flex-row sm:gap-20 sm:p-8">
        <div className="mx-auto flex w-fit flex-col gap-4 sm:gap-6">
          <H2>Contact</H2>
          <Link href="/contact">
            <WebsiteContact photoSize={80} />
          </Link>
        </div>
        <FooterNavigation />
      </div>
      <div className="divider m-0 h-fit p-0"></div>
      <div className="mx-auto max-w-screen-xl p-3 sm:px-8">
        <DevContact />
      </div>
    </div>
  );
}

async function FooterNavigation() {
  const t = await getTranslations("Footer");

  const { data, error } = await getNavigationItems();

  if (error || !data) {
    return <LoadingError />;
  }

  const { navigationLinks, navigationCategories } = data;
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-x-6 gap-y-10",
        navigationCategories.length + 1 === 3 && "sm:grid-cols-3 sm:px-20",
        navigationCategories.length + 1 === 4 && "sm:grid-cols-4 sm:px-10",
        navigationCategories.length + 1 >= 5 && "sm:grid-cols-3 sm:px-20",
      )}
    >
      <FooterCategory title={t("general")}>
        {navigationLinks.map((link) => (
          <FooterLink key={link.href} title={link.title} href={link.href} />
        ))}
        <FooterLink title={t("signIn")} href="/connexion" />
      </FooterCategory>
      {navigationCategories.map((navigationItem) => (
        <FooterCategory key={navigationItem.title} title={navigationItem.title}>
          {navigationItem.links.map((link) => (
            <FooterLink key={link.href} title={link.title} href={link.href} />
          ))}
        </FooterCategory>
      ))}
    </div>
  );
}

function FooterLink({ title, href }: { title: string; href: string }) {
  return (
    <Link href={href} className="link w-fit text-sm">
      {title}
    </Link>
  );
}

function FooterCategory({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="text-lg font-semibold">{title}</div>
      <div className="flex flex-col gap-1">{children}</div>
    </div>
  );
}
