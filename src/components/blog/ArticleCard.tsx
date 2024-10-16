import { getLocale } from "next-intl/server";

import { ArticleInfos } from "@/sanity/queries/getArticles";
import SanityImage from "@/src/components/ui/SanityImage";
import { cn, formatArticleDate } from "@/src/lib/utils";
import { Link } from "@/src/navigation";

type ArticleCardProps = {
  article: ArticleInfos;
  className?: string;
};

export default async function ArticleCard({
  article,
  className,
}: ArticleCardProps) {
  const locale = await getLocale();

  return (
    <Link
      key={article.slug}
      href={`/actualites/${article.slug}`}
      className={cn(
        "img-shadow flex flex-col rounded-md bg-base-200 shadow-md",
        className,
      )}
    >
      <SanityImage
        sanityImageSource={article.coverImage}
        className="aspect-[1.4] rounded-b-none border-none object-cover shadow-none"
        alt={article.title}
      />
      <div className="flex grow flex-col justify-between gap-2 p-4 text-base-content">
        <h2 className="text-lg font-bold">{article.title}</h2>
        <div className="text-xs">
          {formatArticleDate({ date: article.date, locale })}
        </div>
      </div>
    </Link>
  );
}
