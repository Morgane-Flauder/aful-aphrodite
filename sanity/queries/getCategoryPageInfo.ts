import { getLocale } from "next-intl/server";
import { groq } from "next-sanity";

import { client } from "@/sanity/lib/client";
import { getLocalizedField, getVisibility } from "@/sanity/queries/groqUtils";
import { Role } from "@/src/lib/types";

export type CategoryPageInfo = {
  title: string;
  visibility: Role;
  slug: string;
  staticPages: {
    title: string;
    slug: string;
  }[];
};

export async function getCategoryPageInfo({
  locale,
  slug,
}: {
  locale?: string;
  slug: string;
}) {
  const currentLocale = locale ? locale : await getLocale();

  const query = groq`*[_type == "menuCategory" && slug.current == "${slug}"][0]
  {
    "title": ${getLocalizedField({ field: "title", locale: currentLocale })},
    "visibility": ${getVisibility()},
    "slug": slug.current,
    "staticPages": staticPages[]->{
                                 "title": ${getLocalizedField({ field: "title", locale: currentLocale })},
                                 "slug": slug.current,
                                },
  }`;

  try {
    const data = await client.fetch<CategoryPageInfo | null>(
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
    return { errors: error };
  }
}
