import { MetadataRoute } from "next";

import { getCategoryInfos } from "@/sanity/queries/getCategoryInfos";
import { defaultLocale, locales } from "@/src/lib/locales";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://aphrodite-aful.fr";
  const lastModified = new Date();

  const urlsByLocale = [
    {
      url: baseUrl,
      lastModified,
      alternates: {
        languages: Object.fromEntries(
          locales.map((locale) => {
            return [locale, `${baseUrl}/${locale}`];
          }),
        ),
      },
    },
    {
      url: `${baseUrl}/actualites`,
      lastModified,
      alternates: {
        languages: Object.fromEntries(
          locales.map((locale) => {
            return [locale, `${baseUrl}/${locale}/actualites`];
          }),
        ),
      },
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      alternates: {
        languages: Object.fromEntries(
          locales.map((locale) => {
            return [locale, `${baseUrl}/${locale}/contact`];
          }),
        ),
      },
    },
    {
      url: `${baseUrl}/connexion`,
      lastModified,
      alternates: {
        languages: Object.fromEntries(
          locales.map((locale) => {
            return [locale, `${baseUrl}/${locale}/connexion`];
          }),
        ),
      },
    },
  ];

  const { data: navigationItemsInfos, errors } = await getCategoryInfos({
    locale: defaultLocale,
  });

  if (!errors) {
    const urls = navigationItemsInfos
      .map((navigationItemInfo) => {
        return [
          {
            url: `${baseUrl}/${navigationItemInfo.slug}`,
            lastModified,
            alternates: {
              languages: Object.fromEntries(
                locales.map((locale) => {
                  return [
                    locale,
                    `${baseUrl}/${locale}/${navigationItemInfo.slug}`,
                  ];
                }),
              ),
            },
          },
          ...navigationItemInfo.staticPages.map((staticPage) => {
            return {
              url: `${baseUrl}/${navigationItemInfo.slug}/${staticPage.slug}`,
              lastModified,
              alternates: {
                languages: Object.fromEntries(
                  locales.map((locale) => {
                    return [
                      locale,
                      `${baseUrl}/${locale}/${navigationItemInfo.slug}/${staticPage.slug}`,
                    ];
                  }),
                ),
              },
            };
          }),
        ];
      })
      .flat();

    urlsByLocale.push(...urls);
  }

  return urlsByLocale;
}
