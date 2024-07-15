import { getArticles } from "@/sanity/queries/getArticles";
import ArticleCard from "@/src/components/blog/ArticleCard";
import { cn } from "@/src/lib/utils";

type ArticleListProps = {
  numberOfArticles?: number;
  className?: string;
};

export default async function ArticleHorizontalScrollList({
  numberOfArticles,
  className,
}: ArticleListProps) {
  const articles = await getArticles({ numberOfArticles });

  return (
    <div
      className={cn(
        "-ml-4 flex w-screen flex-row gap-4 overflow-x-scroll px-4 py-2 scrollbar-none sm:-ml-8 sm:px-8 lg:ml-0 lg:w-auto lg:px-0",
        className,
      )}
    >
      {articles.map((article) => {
        return (
          <ArticleCard
            key={article.slug}
            article={article}
            className="min-w-96"
          />
        );
      })}
    </div>
  );
}
