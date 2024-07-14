import { PortableTextBlock } from "@portabletext/react";
import { getLocale } from "next-intl/server";
import { groq } from "next-sanity";

import { client } from "@/sanity/lib/client";
import { getLocalizedField } from "@/sanity/queries/groqUtils";

export type StaticPage = {
  title: string;
  blockContent: PortableTextBlock[];
  menuCategorySlug?: string;
};

export async function getStaticPage({ slug }: { slug: string }) {
  const currentLocale = await getLocale();

  const query = groq`*[_type == "staticPage" && slug.current == "${slug}"][0]
  {
    "title": ${getLocalizedField({ field: "title", locale: currentLocale })},
    "blockContent": ${getLocalizedField({ field: "blockContent", locale: currentLocale })},
    "menuCategorySlug": category->slug.current,
  }`;

  return await client.fetch<StaticPage | null>(query);
}
