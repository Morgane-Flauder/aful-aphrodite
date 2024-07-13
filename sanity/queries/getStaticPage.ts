import { PortableTextBlock } from "@portabletext/react";
import { getLocale } from "next-intl/server";
import { groq } from "next-sanity";

import { client } from "@/sanity/lib/client";
import { defaultLanguage } from "@/sanity/schemas/localeObject";

export type StaticPage = {
  title: string;
  blockContent: PortableTextBlock[];
};

export async function getStaticPage({ slug }: { slug: string }) {
  const currentLocale = await getLocale();

  const query = groq`*[_type == "staticPage" && slug.current == "${slug}"][0]
  {
    "title": select(
      title.${currentLocale} == null => title.${defaultLanguage.id},
      title.${currentLocale}
      ),
    "blockContent": select(
        blockContent.${currentLocale} == null => blockContent.${defaultLanguage.id},
        blockContent.${currentLocale}
        ),
  }`;

  return await client.fetch<StaticPage>(query);
}
