"use client";

import React, { forwardRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocale, useTranslations } from "next-intl";
import queryString from "query-string";
import { Loading } from "react-daisyui";

import { NavigationItemInfo } from "@/sanity/queries/getNavigationItemsInfos";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/src/components/ui/accordion";
import { Visibility } from "@/src/lib/types";
import { cn } from "@/src/lib/utils";
import { Link, usePathname } from "@/src/navigation";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

type NavigationLink = {
  title: string;
  href: string;
  visibility?: Visibility;
};

type NavigationCategory = {
  title: string;
  visibility?: Visibility;
  slug: string;
  links: NavigationLink[];
};

type NavigationItem = NavigationLink | NavigationCategory;

export default function Navbar() {
  const t = useTranslations("Navigation");
  const locale = useLocale();

  const initialNavigationItems: NavigationItem[] = [
    { title: t("news"), href: "/actualites" },
    { title: t("contact"), href: "/contact" },
  ];

  const {
    data: navigationItemsInfos,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["navigation", locale],
    queryFn: async (): Promise<NavigationItemInfo[]> => {
      const response = await fetch(
        queryString.stringifyUrl(
          {
            url: "/api/navigation",
            query: {
              locale: locale,
            },
          },
          { skipNull: true },
        ),
      );
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = (await response.json()) as string;
      return JSON.parse(data) as NavigationItemInfo[];
    },
  });

  if (isPending || isError) {
    return <Loading variant="dots" />;
  }

  const allNavigationItems: NavigationItem[] = initialNavigationItems.concat(
    navigationItemsInfos.reduce(
      (navigationItems: NavigationItem[], navigationItemInfo) => {
        if (navigationItemInfo.menuCategory) {
          for (const navigationItem of navigationItems) {
            if (
              "links" in navigationItem &&
              navigationItem.title === navigationItemInfo.menuCategory.title
            ) {
              navigationItem.links.push({
                title: navigationItemInfo.title,
                href: `/${navigationItemInfo.menuCategory.slug}/${navigationItemInfo.slug}`,
              });
              return navigationItems;
            }
          }
          navigationItems.push({
            title: navigationItemInfo.menuCategory.title,
            slug: navigationItemInfo.menuCategory.slug,
            links: [
              {
                title: navigationItemInfo.title,
                href: `/${navigationItemInfo.menuCategory.slug}/${navigationItemInfo.slug}`,
              },
            ],
            visibility: navigationItemInfo.menuCategory.visibility,
          });
          return navigationItems;
        } else {
          navigationItems.push({
            title: navigationItemInfo.title,
            href: `/${navigationItemInfo.slug}`,
          });
          return navigationItems;
        }
      },
      [],
    ),
  );

  const navigationItemsGeneral = allNavigationItems.filter(
    (menuItem) =>
      menuItem.visibility === "tous" || menuItem.visibility === undefined,
  );

  const navigationItemsLoggedIn = allNavigationItems.filter(
    (menuItem) =>
      menuItem.visibility === "copropriétaire" ||
      menuItem.visibility === "comité",
  );

  return (
    <div className="flex flex-col gap-5 p-5 px-4 md:items-center md:py-0">
      <div className="flex flex-col gap-4 md:flex-row md:gap-2 lg:gap-4">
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

type NavigationElementProps = {
  navigationItem: NavigationItem;
};

function NavigationElement({ navigationItem }: NavigationElementProps) {
  const pathname = usePathname();

  if ("href" in navigationItem) {
    return <MenuLink navigationLink={navigationItem} />;
  } else {
    return (
      <>
        <div className="hidden md:flex">
          <DropdownMenu>
            <DropdownMenuTrigger
              color={getColorFromVisibility(navigationItem.visibility)}
              selected={pathname.startsWith(`/${navigationItem.slug}`)}
            >
              {navigationItem.title}
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {navigationItem.links.map((link) => (
                <DropdownMenuItem key={link.title} asChild>
                  <MenuLink
                    navigationLink={link}
                    visibility={navigationItem.visibility}
                  />
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="flex md:hidden">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger
                color={getColorFromVisibility(navigationItem.visibility)}
                selected={pathname.startsWith(`/${navigationItem.slug}`)}
              >
                {navigationItem.title}
              </AccordionTrigger>
              <AccordionContent>
                {navigationItem.links.map((link) => (
                  <MenuLink
                    key={link.title}
                    navigationLink={link}
                    visibility={navigationItem.visibility}
                    className="w-full"
                  />
                ))}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </>
    );
  }
}

type MenuLinkProps = {
  navigationLink: NavigationLink;
  visibility?: Visibility;
  className?: string;
};

const MenuLink = forwardRef<
  React.ElementRef<typeof Link>,
  Omit<React.ComponentPropsWithoutRef<typeof Link>, "href"> & MenuLinkProps
>(({ navigationLink, visibility, className, ...props }, ref) => {
  const pathname = usePathname();

  return (
    <Link
      ref={ref}
      {...props}
      className={cn(
        "btn btn-sm flex items-center justify-start text-base font-normal md:text-sm lg:text-base",
        visibility ? `btn-${getColorFromVisibility(visibility)}` : "btn-ghost",
        pathname === navigationLink.href
          ? "outline outline-2 outline-offset-2"
          : "outline-none",
        className,
      )}
      href={navigationLink.href}
    >
      {navigationLink.title}
    </Link>
  );
});
MenuLink.displayName = "MenuLink";

function getColorFromVisibility(visibility?: Visibility) {
  return visibility === "copropriétaire"
    ? "primary"
    : visibility === "comité"
      ? "secondary"
      : "ghost";
}
