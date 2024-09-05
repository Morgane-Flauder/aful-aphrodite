import React from "react";
import { getTranslations } from "next-intl/server";

import { getArticles } from "@/sanity/queries/getArticles";
import ArticleGrid from "@/src/components/blog/ArticleGrid";
import ArticleHorizontalScrollList from "@/src/components/blog/ArticleHorizontalList";
import SubTitle from "@/src/components/ui/SubTitle";
import { Link } from "@/src/navigation";

export default async function LastArticles() {
  const t = await getTranslations("Blog");

  const { data: articles } = await getArticles({ numberOfArticles: 3 });

  if (articles.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-10">
      <SubTitle className="sm:text-start">{t("lastArticles")}</SubTitle>
      <div className="block sm:hidden lg:block">
        <ArticleGrid articles={articles} />
      </div>
      <div className="hidden sm:block lg:hidden">
        <ArticleHorizontalScrollList articles={articles} />
      </div>
      <Link
        href="/actualites"
        className="btn btn-info w-fit self-center sm:self-start"
      >
        {t("seeAll")}
      </Link>
    </div>
  );
}
