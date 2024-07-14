import { getLocale } from "next-intl/server";
import { groq } from "next-sanity";

import { client } from "@/sanity/lib/client";
import { getLocalizedField } from "@/sanity/queries/groqUtils";

export type CategoryPageInfo = {
  title: string;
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
    "staticPages": *[_type == "staticPage" && references(^._id)]
                   {
                      "title": ${getLocalizedField({ field: "title", locale: currentLocale })},
                      "slug": slug.current,
                   } | order(title asc)
  }`;

  return await client.fetch<CategoryPageInfo | null>(
    query,
    {},
    {
      next: {
        revalidate: 30, // look for updates to revalidate cache every 30s
      },
    },
  );
}
