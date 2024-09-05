import { getLocale } from "next-intl/server";
import { groq } from "next-sanity";

import { client } from "@/sanity/lib/client";
import { getLocalizedField, getVisibility } from "@/sanity/queries/groqUtils";
import { roleVisibility } from "@/src/lib/constants";
import { Role } from "@/src/lib/types";

export type NavigationItemInfo = {
  title: string;
  slug: string;
  visibility: Role;
  staticPages: { title: string; slug: string }[];
};

export async function getCategoryInfos({
  locale,
  visibility,
}: { locale?: string; visibility?: Role } = {}) {
  const currentLocale = locale ? locale : await getLocale();

  const query = groq`*[_type == "menuCategory"
                                && count(staticPages) > 0
                                && (visibility == "all"
                                    ${visibility && visibility !== "all" ? roleVisibility[visibility].map((role) => ` || visibility == "${role}"`).join("") : ""}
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

  try {
    const data = await client.fetch<NavigationItemInfo[]>(
      query,
      {},
      {
        next: {
          revalidate: 30, // look for updates to revalidate cache every 30s
        },
      },
    );
    return { data: data };
  } catch (error: unknown) {
    return { errors: error, data: [] };
  }
}
