import React from "react";
import { getTranslations } from "next-intl/server";

import ArticleGrid from "@/src/components/blog/ArticleGrid";
import ArticleHorizontalScrollList from "@/src/components/blog/ArticleHorizontalList";
import SubTitle from "@/src/components/ui/SubTitle";
import { Link } from "@/src/navigation";

export default async function LastArticles() {
  const t = await getTranslations("Blog");

  return (
    <div className="flex flex-col gap-10">
      <SubTitle>{t("lastArticles")}</SubTitle>
      <div className="block sm:hidden lg:block">
        <ArticleGrid numberOfArticles={3} />
      </div>
      <div className="hidden sm:block lg:hidden">
        <ArticleHorizontalScrollList numberOfArticles={3} />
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
