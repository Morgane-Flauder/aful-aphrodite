import { getArticles } from "@/sanity/queries/getArticles";
import ArticleCard from "@/src/components/blog/ArticleCard";
import { cn } from "@/src/lib/utils";

type ArticleListProps = {
  numberOfArticles?: number;
  className?: string;
};

export default async function ArticleGrid({
  numberOfArticles,
  className,
}: ArticleListProps) {
  const articles = await getArticles({ numberOfArticles });

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {articles.map((article) => {
        return <ArticleCard key={article.slug} article={article} />;
      })}
    </div>
  );
}
