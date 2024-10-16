import React from "react";
import { getLocale, getTranslations } from "next-intl/server";

import { getArticle } from "@/sanity/queries/getArticle";
import ErrorPage from "@/src/components/ui/ErrorPage";
import LoadingError from "@/src/components/ui/LoadingError";
import Page from "@/src/components/ui/Page";
import CustomPortableText from "@/src/components/ui/portable-text/CustomPortableText";
import SanityImage from "@/src/components/ui/SanityImage";
import { formatArticleDate } from "@/src/lib/utils";

type BlogArticleProps = {
  params: { slug: string };
};
export default async function BlogArticle({
  params: { slug },
}: BlogArticleProps) {
  const t = await getTranslations("Error");
  const locale = await getLocale();

  const { data: article, errors } = await getArticle({ slug });

  if (errors) {
    return (
      <ErrorPage>
        <LoadingError />
      </ErrorPage>
    );
  }

  if (!article) {
    return <ErrorPage errorMessage={t("notFound")} />;
  }

  return (
    <Page title={article.title}>
      <div className="flex w-full max-w-screen-md flex-col gap-10">
        <div className="text-sm">
          {formatArticleDate({ date: article.date, locale })}
        </div>
        <SanityImage
          sanityImageSource={article.coverImage}
          alt={article.title}
        />
      </div>

      <CustomPortableText blockContent={article.blockContent} />
    </Page>
  );
}
