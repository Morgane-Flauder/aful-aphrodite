import { getLocale } from "next-intl/server";
import { groq } from "next-sanity";

import { client } from "@/sanity/lib/client";
import { getLocalizedField } from "@/sanity/queries/groqUtils";
import { Visibility } from "@/src/lib/types";

export type NavigationItemInfo = {
  title: string;
  slug: string;
  menuCategory: { title: string; slug: string; visibility?: Visibility } | null;
};

export async function getNavigationItemsInfos({
  locale,
}: { locale?: string } = {}) {
  const currentLocale = locale ? locale : await getLocale();

  const query = groq`*[_type == "staticPage"]
  {
    "title": ${getLocalizedField({ field: "title", locale: currentLocale })},
     "slug": slug.current,
     "menuCategory": category->{
                                 "title": ${getLocalizedField({ field: "title", locale: currentLocale })},
                                 "slug": slug.current,
                                 visibility,
                                }
  } | order(title asc)`;

  return await client.fetch<NavigationItemInfo[]>(
    query,
    {},
    {
      next: {
        revalidate: 30, // look for updates to revalidate cache every 30s
      },
    },
  );
}
