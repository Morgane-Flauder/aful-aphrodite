import { CategoryPageInfo as CategoryPageInfoType } from "@/sanity/queries/getCategoryPageInfo";
import Title from "@/src/components/ui/Title";
import { Link } from "@/src/navigation";

type CategoryPageInfosProps = {
  categoryPageInfo: CategoryPageInfoType;
};

export function CategoryPageInfo({ categoryPageInfo }: CategoryPageInfosProps) {
  return (
    <div className="flex flex-col items-center gap-10 sm:gap-16">
      <Title>{categoryPageInfo.title}</Title>
      <div className=" flex flex-col gap-2">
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
    </div>
  );
}
