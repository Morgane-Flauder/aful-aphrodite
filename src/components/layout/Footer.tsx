import React from "react";
import { getTranslations } from "next-intl/server";

import { getNavigationItems } from "@/sanity/queries/getNavigationItems";
import DevContact from "@/src/components/layout/DevContact";
import LoadingError from "@/src/components/ui/LoadingError";
import { cn } from "@/src/lib/utils";
import { Link } from "@/src/navigation";

export default function Footer() {
  return (
    <div className="w-screen">
      <div className="divider m-0 h-fit p-0"></div>
      <div className="mx-auto flex max-w-screen-xl flex-col gap-8 p-6 sm:p-8">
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
        "grid grid-cols-2 gap-x-2 gap-y-6",
        navigationCategories.length + 1 === 3 && "sm:grid-cols-3 lg:px-40",
        navigationCategories.length + 1 === 4 && "sm:grid-cols-4 lg:px-20",
        navigationCategories.length + 1 === 5 &&
          "sm:grid-cols-3 sm:px-20 lg:grid-cols-5 lg:px-0",
        navigationCategories.length + 1 >= 6 && "sm:grid-cols-3 lg:grid-cols-6",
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
      <div className="font-bold">{title}</div>
      <div className="flex flex-col gap-1">{children}</div>
    </div>
  );
}
