import { getLocale } from "next-intl/server";
import { groq } from "next-sanity";

import { client } from "@/sanity/lib/client";
import { getLocalizedField, getVisibility } from "@/sanity/queries/groqUtils";
import { Visibility } from "@/src/lib/types";

export type NavigationItemInfo = {
  title: string;
  slug: string;
  visibility: Visibility;
  staticPages: { title: string; slug: string }[];
};

export async function getCategoryInfos({
  locale,
  visibility,
}: { locale?: string; visibility?: Visibility } = {}) {
  const currentLocale = locale ? locale : await getLocale();

  const query = groq`*[_type == "menuCategory"
                                && count(staticPages) > 0
                                && (visibility == "tous"
                                    ${visibility === "copropriétaire" || visibility === "comité" || visibility === "admin" ? ` || visibility == "copropriétaire"` : ""}
                                    ${visibility === "comité" || visibility === "admin" ? ` || visibility == "comité"` : ""}
                                    )
                              ]
  {
    "title": ${getLocalizedField({ field: "title", locale: currentLocale })},
    "slug": slug.current,
    "visibility": ${getVisibility()},
    "staticPages": staticPages[]->{
                                  "title": ${getLocalizedField({ field: "title", locale: currentLocale })},
                                  "slug": slug.current,
                                  },
  }`;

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
