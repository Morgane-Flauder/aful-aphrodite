import React from "react";
import { RedirectType } from "next/navigation";
import { getTranslations } from "next-intl/server";

import { getCategoryPageInfo } from "@/sanity/queries/getCategoryPageInfo";
import { getStaticPage } from "@/sanity/queries/getStaticPage";
import ContactCard from "@/src/components/data-display/ContactCard";
import ErrorPage from "@/src/components/ui/ErrorPage";
import LoadingError from "@/src/components/ui/LoadingError";
import CustomPortableText from "@/src/components/ui/portable-text/CustomPortableText";
import ProtectedPage from "@/src/components/user-management/ProtectedPage";
import { Link, redirect } from "@/src/navigation";

type PageProps = {
  params: { slug: string[] };
};
export default async function Page({ params: { slug } }: PageProps) {
  const t = await getTranslations("Error");

  const { data: staticPage, errors: staticPageErrors } = await getStaticPage({
    slug: slug[slug.length - 1],
  });

  if (staticPageErrors) {
    return (
      <ErrorPage>
        <LoadingError />
      </ErrorPage>
    );
  }

  if (staticPage) {
    if (
      staticPage.menuCategorySlug &&
      staticPage.menuCategorySlug !== slug[0]
    ) {
      redirect(
        `/${staticPage.menuCategorySlug}/${slug[slug.length - 1]}`,
        RedirectType.replace,
      );
    }

    return (
      <ProtectedPage
        title={staticPage.title}
        visibility={staticPage.visibility}
      >
        {staticPage.contactInfos && staticPage.contactInfos.length > 0 && (
          <div className="flex flex-col gap-4 lg:flex-row">
            {staticPage.contactInfos.map((contactInfo, index) => (
              <ContactCard
                key={`${contactInfo.contactType}-${index}`}
                type={contactInfo.contactType}
                description={contactInfo.content}
              />
            ))}
          </div>
        )}
        <CustomPortableText blockContent={staticPage.blockContent} />
      </ProtectedPage>
    );
  }

  const { data: categoryPageInfo, errors: categoryPageInfoErrors } =
    await getCategoryPageInfo({
      slug: slug[0],
    });

  if (categoryPageInfoErrors) {
    return (
      <ErrorPage>
        <LoadingError />
      </ErrorPage>
    );
  }

  if (!categoryPageInfo) {
    return <ErrorPage errorMessage={t("notFound")} />;
  }

  if (slug.length > 1) {
    redirect(`/${slug[0]}`, RedirectType.replace);
  }

  return (
    <ProtectedPage
      title={categoryPageInfo.title}
      visibility={categoryPageInfo.visibility}
    >
      <div className="flex flex-col gap-2">
        {categoryPageInfo.staticPages.map((staticPage) => (
          <Link
            key={staticPage.slug}
            href={`/${categoryPageInfo.slug}/${staticPage.slug}`}
            className="link"
          >
            {staticPage.title}
          </Link>
        ))}
      </div>
    </ProtectedPage>
  );
}
