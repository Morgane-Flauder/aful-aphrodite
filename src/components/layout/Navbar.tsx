"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocale, useTranslations } from "next-intl";
import queryString from "query-string";
import { Loading } from "react-daisyui";

import { StaticPageMenuItem } from "@/sanity/queries/getStaticPagesMenuItems";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/src/components/ui/accordion";
import { Visibility } from "@/src/lib/types";
import { cn } from "@/src/lib/utils";
import { Link } from "@/src/navigation";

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

type NavigationItem = {
  title: string;
  visibility?: Visibility;
} & ({ href: string } | { links: NavigationLink[] });

export default function Navbar() {
  const t = useTranslations("Navigation");
  const locale = useLocale();

  const initialMenu: NavigationItem[] = [
    { title: t("news"), href: "/actualites" },
    { title: t("contact"), href: "/contact" },
  ];

  const { data, isPending, isError } = useQuery({
    queryKey: ["navigation", locale],
    queryFn: async (): Promise<StaticPageMenuItem[]> => {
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
      return JSON.parse(data) as StaticPageMenuItem[];
    },
  });

  if (isPending || isError) {
    return <Loading variant="dots" />;
  }

  const navigationMenu: NavigationItem[] = initialMenu.concat(
    data.reduce((items: NavigationItem[], item) => {
      if (item.menuCategory) {
        for (const menuItem of items) {
          if (
            "links" in menuItem &&
            menuItem.title === item.menuCategory.title
          ) {
            menuItem.links.push({
              title: item.title,
              href: `/${item.slug}`,
            });
            return items;
          }
        }
        items.push({
          title: item.menuCategory.title,
          links: [{ title: item.title, href: `/${item.slug}` }],
          visibility: item.menuCategory.visibility,
        });
        return items;
      } else {
        items.push({ title: item.title, href: `/${item.slug}` });
        return items;
      }
    }, []),
  );

  const navigationMenuAll = navigationMenu.filter(
    (menuItem) =>
      menuItem.visibility === "tous" || menuItem.visibility === undefined,
  );

  const navigationMenuLoggedIn = navigationMenu.filter(
    (menuItem) =>
      menuItem.visibility === "copropriétaire" ||
      menuItem.visibility === "comité",
  );

  return (
    <div className="flex flex-col gap-5 p-5 px-4 md:items-center md:py-0">
      <div className="flex flex-col gap-4 md:flex-row md:gap-2 lg:gap-4">
        {navigationMenuAll.map((menuItem) => (
          <MenuElement key={menuItem.title} menuItem={menuItem} />
        ))}
      </div>
      {navigationMenuLoggedIn.length > 0 && (
        <div className="flex flex-col gap-4 md:flex-row md:gap-2 lg:gap-4">
          {navigationMenuLoggedIn.map((menuItem) => (
            <MenuElement key={menuItem.title} menuItem={menuItem} />
          ))}
        </div>
      )}
    </div>
  );
}

type MenuElementProps = {
  menuItem: NavigationItem;
};

function MenuElement({ menuItem }: MenuElementProps) {
  if ("href" in menuItem) {
    return <MenuLink navigationLink={menuItem} />;
  } else {
    return (
      <>
        <div className="hidden md:flex">
          <DropdownMenu>
            <DropdownMenuTrigger
              color={getColorFromVisibility(menuItem.visibility)}
            >
              {menuItem.title}
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {menuItem.links.map((link) => (
                <DropdownMenuItem
                  key={link.title}
                  color={getColorFromVisibility(menuItem.visibility)}
                  asChild
                >
                  <Link href={link.href}>{link.title}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="flex md:hidden">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger
                color={getColorFromVisibility(menuItem.visibility)}
              >
                {menuItem.title}
              </AccordionTrigger>
              <AccordionContent>
                {menuItem.links.map((link) => (
                  <MenuLink
                    key={link.title}
                    navigationLink={link}
                    visibility={menuItem.visibility}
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

type NavigationLinkProps = {
  navigationLink: NavigationLink;
  visibility?: Visibility;
  className?: string;
};

function MenuLink({
  navigationLink,
  visibility,
  className,
}: NavigationLinkProps) {
  return (
    <Link
      key={navigationLink.title}
      href={navigationLink.href}
      className={cn(
        "btn btn-sm flex justify-start text-base font-normal md:text-sm lg:text-base",
        visibility ? `btn-${getColorFromVisibility(visibility)}` : "btn-ghost",
        className,
      )}
    >
      {navigationLink.title}
    </Link>
  );
}

function getColorFromVisibility(visibility?: Visibility) {
  return visibility === "copropriétaire"
    ? "primary"
    : visibility === "comité"
      ? "secondary"
      : "ghost";
}
