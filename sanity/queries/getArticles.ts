import { SanityImageSource } from "@sanity/asset-utils";
import { getLocale } from "next-intl/server";
import { groq } from "next-sanity";

import { client } from "@/sanity/lib/client";
import { getLocalizedField } from "@/sanity/queries/groqUtils";

export type ArticleInfos = {
  title: string;
  slug: string;
  date: Date;
  coverImage: SanityImageSource;
};

export async function getArticles({
  locale,
  numberOfArticles,
}: {
  locale?: string;
  numberOfArticles?: number;
} = {}) {
  const currentLocale = locale ? locale : await getLocale();

  const query = groq`*[_type == "article"]
  {
    "title": ${getLocalizedField({ field: "title", locale: currentLocale })},
    "slug": slug.current,
    date,
    coverImage,
  } | order(date desc) ${numberOfArticles ? `[0..${numberOfArticles - 1}]` : ""}`;

  try {
    const articles = await client.fetch<
      {
        title: string;
        slug: string;
        date: string;
        coverImage: SanityImageSource;
      }[]
    >(
      query,
      {},
      {
        next: {
          revalidate: 30, // look for updates to revalidate cache every 30s
        },
      },
    );
    return {
      data: articles.map((article) => {
        return { ...article, date: new Date(article.date) };
      }),
    };
  } catch (error: unknown) {
    return { errors: error, data: [] };
  }
}
