import React from "react";

import { getNavigationItems } from "@/sanity/queries/getNavigationItems";
import NavigationElement from "@/src/components/layout/NavigationElement";
import LoadingError from "@/src/components/ui/LoadingError";
import { NavigationItem } from "@/src/lib/types";

export default async function Navbar() {
  const { data, error } = await getNavigationItems();

  if (error || !data) {
    return <LoadingError />;
  }

  const allNavigationItems: NavigationItem[] = [
    ...data.navigationLinks,
    ...data.navigationCategories,
  ];

  const navigationItemsGeneral = allNavigationItems.filter(
    (menuItem) => menuItem.visibility === "all",
  );
  const navigationItemsLoggedIn = allNavigationItems.filter(
    (menuItem) => menuItem.visibility !== "all",
  );

  return (
    <div className="flex flex-col gap-5 p-5 px-4 md:items-center md:py-0">
      <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:justify-center md:gap-2 lg:gap-4">
        {navigationItemsGeneral.map((menuItem) => (
          <NavigationElement key={menuItem.title} navigationItem={menuItem} />
        ))}
      </div>
      {navigationItemsLoggedIn.length > 0 && (
        <div className="flex flex-col gap-4 md:flex-row md:gap-2 lg:gap-4">
          {navigationItemsLoggedIn.map((menuItem) => (
            <NavigationElement key={menuItem.title} navigationItem={menuItem} />
          ))}
        </div>
      )}
    </div>
  );
}
