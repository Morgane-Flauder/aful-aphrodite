import { getTranslations } from "next-intl/server";

import { getArticles } from "@/sanity/queries/getArticles";
import ArticleGrid from "@/src/components/blog/ArticleGrid";
import ErrorPage from "@/src/components/ui/ErrorPage";
import Page from "@/src/components/ui/Page";

export default async function Blog() {
  const t = await getTranslations("Blog");
  const tError = await getTranslations("Error");

  const { data: articles, errors } = await getArticles();

  if (errors) {
    return <ErrorPage errorMessage={tError("loadingError")} />;
  }

  return (
    <Page title={t("title")}>
      <ArticleGrid articles={articles} />
    </Page>
  );
}
