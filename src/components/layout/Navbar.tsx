import React from "react";
import { auth } from "@clerk/nextjs/server";
import { getLocale, getTranslations } from "next-intl/server";

import { getCategoryInfos } from "@/sanity/queries/getCategoryInfos";
import NavigationElement from "@/src/components/layout/NavigationElement";
import { getRole } from "@/src/lib/roles";
import { Role } from "@/src/lib/types";

export type NavigationLink = {
  title: string;
  href: string;
  visibility: Role;
};

type NavigationCategory = {
  title: string;
  visibility: Role;
  slug: string;
  links: NavigationLink[];
};

export type NavigationItem = NavigationLink | NavigationCategory;

export default async function Navbar() {
  const t = await getTranslations("Navigation");
  const locale = await getLocale();
  const tError = await getTranslations("Error");

  const authObject = auth();

  const { data: navigationItemsInfos, errors } = await getCategoryInfos({
    locale,
    visibility: getRole(authObject.sessionClaims?.metadata.role),
  });

  const initialNavigationItems: NavigationItem[] = [
    { title: t("news"), href: "/actualites", visibility: "all" },
    { title: t("contact"), href: "/contact", visibility: "all" },
  ];

  if (errors) {
    return <div className="text-sm text-error">{tError("loadingError")}</div>;
  }

  const allNavigationItems = initialNavigationItems.concat(
    navigationItemsInfos.map((navigationItemInfo) => {
      return {
        title: navigationItemInfo.title,
        slug: navigationItemInfo.slug,
        visibility: navigationItemInfo.visibility,
        links: navigationItemInfo.staticPages.map((staticPage) => {
          return {
            title: staticPage.title,
            href: `/${navigationItemInfo.slug}/${staticPage.slug}`,
            visibility: navigationItemInfo.visibility,
          };
        }),
      };
    }),
  );

  const navigationItemsGeneral = allNavigationItems.filter(
    (menuItem) => menuItem.visibility === "all",
  );

  const navigationItemsLoggedIn = allNavigationItems.filter(
    (menuItem) => menuItem.visibility !== "all",
  );

  return (
    <div className="flex flex-col gap-5 p-5 px-4 md:items-center md:py-0">
      <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:justify-center md:gap-2 lg:gap-4">
        {navigationItemsGeneral.map((menuItem) => (
          <NavigationElement key={menuItem.title} navigationItem={menuItem} />
        ))}
      </div>
      {navigationItemsLoggedIn.length > 0 && (
        <div className="flex flex-col gap-4 md:flex-row md:gap-2 lg:gap-4">
          {navigationItemsLoggedIn.map((menuItem) => (
            <NavigationElement key={menuItem.title} navigationItem={menuItem} />
          ))}
        </div>
      )}
    </div>
  );
}
