import React from "react";
import { getTranslations } from "next-intl/server";

import { getArticles } from "@/sanity/queries/getArticles";
import ArticleGrid from "@/src/components/blog/ArticleGrid";
import ErrorPage from "@/src/components/ui/ErrorPage";
import LoadingError from "@/src/components/ui/LoadingError";
import Page from "@/src/components/ui/Page";

export default async function Blog() {
  const t = await getTranslations("Blog");

  const { data: articles, errors } = await getArticles();

  if (errors) {
    return (
      <ErrorPage>
        <LoadingError />
      </ErrorPage>
    );
  }

  return (
    <Page title={t("title")}>
      <ArticleGrid articles={articles} />
    </Page>
  );
}
