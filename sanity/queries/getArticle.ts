import { PortableTextBlock } from "@portabletext/react";
import { SanityImageSource } from "@sanity/asset-utils";
import { getLocale } from "next-intl/server";
import { groq } from "next-sanity";

import { client } from "@/sanity/lib/client";

import { getLocalizedField } from "./groqUtils";

export type Article = {
  title: string;
  date: Date;
  coverImage: SanityImageSource;
  blockContent: PortableTextBlock[];
};

export async function getArticle({
  slug,
}: {
  slug: string;
}): Promise<Article | null> {
  const currentLocale = await getLocale();

  const query = groq`*[_type == "article" && slug.current == "${slug}"][0]
  {
    "title": ${getLocalizedField({ field: "title", locale: currentLocale })},
    "blockContent": ${getLocalizedField({ field: "blockContent", locale: currentLocale })},
    date,
    coverImage,
  }`;

  const article = await client.fetch<{
    title: string;
    date: string;
    coverImage: SanityImageSource;
    blockContent: PortableTextBlock[];
  } | null>(query);

  return article ? { ...article, date: new Date(article.date) } : null;
}
