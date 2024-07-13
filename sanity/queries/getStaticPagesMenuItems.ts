import { getLocale } from "next-intl/server";
import { groq } from "next-sanity";

import { client } from "@/sanity/lib/client";
import { defaultLanguage } from "@/sanity/schemas/localeObject";
import { Visibility } from "@/src/lib/types";

export type StaticPageMenuItem = {
  title: string;
  slug: string;
  menuCategory: { title: string; slug: string; visibility?: Visibility } | null;
};

export async function getStaticPagesMenuItems({ locale }: { locale?: string }) {
  const currentLocale = locale ? locale : await getLocale();

  const query = groq`*[_type == "staticPage"]
  {
    "title": select(
      title.${currentLocale} == null => title.${defaultLanguage.id},
      title.${currentLocale}
      ),
     "slug": slug.current,
     "menuCategory": category->{
                                  "title": select(
                                    title.${currentLocale} == null => title.${defaultLanguage.id},
                                    title.${currentLocale}
                                    ),
                                  "slug": slug.current,
                                  visibility,
                                }
  } | order(title asc)`;

  return await client.fetch<StaticPageMenuItem[]>(
    query,
    {},
    {
      next: {
        revalidate: 30, // look for updates to revalidate cache every 5min
      },
    },
  );
}
