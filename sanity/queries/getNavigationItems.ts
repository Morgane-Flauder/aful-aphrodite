import { auth } from "@clerk/nextjs/server";
import { getLocale } from "next-intl/server";

import { getCategoryInfos } from "@/sanity/queries/getCategoryInfos";
import { getContactPage } from "@/sanity/queries/getContactPage";
import { getNewsPage } from "@/sanity/queries/getNewsPage";
import { getRole } from "@/src/lib/roles";
import { NavigationCategory, NavigationLink } from "@/src/lib/types";

export async function getNavigationItems() {
  const locale = await getLocale();
  const authObject = auth();

  const { data: contactPage } = await getContactPage();
  const { data: newsPage } = await getNewsPage();
  const { data: navigationItemsInfos, errors } = await getCategoryInfos({
    locale,
    visibility: getRole(authObject.sessionClaims?.metadata.role),
  });

  if (errors || !contactPage || !newsPage) {
    return { error: true };
  }

  const navigationLinks: NavigationLink[] = [
    { title: newsPage.title, href: "/actualites", visibility: "all" },
    { title: contactPage.title, href: "/contact", visibility: "all" },
  ];

  const navigationCategories: NavigationCategory[] = navigationItemsInfos.map(
    (navigationItemInfo) => {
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
    },
  );

  return {
    error: false,
    data: {
      navigationLinks: navigationLinks,
      navigationCategories: navigationCategories,
    },
  };
}
