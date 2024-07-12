"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocale, useTranslations } from "next-intl";
import queryString from "query-string";
import { Loading, Menu } from "react-daisyui";

import { StaticPageMenuItem } from "@/sanity/queries/getStaticPagesMenuItems";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/src/components/ui/accordion";
import Dropdown from "@/src/components/ui/Dropdown";
import { cn } from "@/src/lib/utils";
import { Link, usePathname } from "@/src/navigation";

type NavigationLink = {
  title: string;
  href: string;
};

type NavigationSubMenu = {
  title: string;
  links: NavigationLink[];
  color?: string;
};

type NavbarProps = {
  device: "desktop" | "mobile";
};
export default function Navbar({ device }: NavbarProps) {
  const t = useTranslations("Navigation");
  const locale = useLocale();
  const pathname = usePathname();

  const initialMenu: (NavigationLink | NavigationSubMenu)[] = [
    { title: t("news"), href: "/actualites" },
    { title: t("contact"), href: "/contact" },
  ];

  const { data, isPending, isError } = useQuery({
    queryKey: ["menu", locale],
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

  const navigationMenu: (NavigationLink | NavigationSubMenu)[] = initialMenu
    .concat(
      data.reduce((items: (NavigationLink | NavigationSubMenu)[], item) => {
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
            ...(item.menuCategory.visibility &&
              item.menuCategory.visibility !== "tous" && {
                color:
                  item.menuCategory.visibility === "copropriétaire"
                    ? "primary"
                    : "secondary",
              }),
          });
          return items;
        } else {
          items.push({ title: item.title, href: `/${item.slug}` });
          return items;
        }
      }, []),
    )
    .sort((item) => ("color" in item ? 1 : -1))
    .sort((item) => ("links" in item ? 1 : -1));

  return device === "desktop" ? (
    <Menu horizontal className="gap-1 p-0">
      {navigationMenu.map((navigationElement) => {
        if ("href" in navigationElement) {
          return (
            <Menu.Item key={navigationElement.title}>
              <MenuLink
                navigationLink={navigationElement}
                className="sm:btn sm:btn-ghost sm:btn-sm sm:w-auto sm:text-nowrap sm:font-normal"
              />
            </Menu.Item>
          );
        }
        if ("links" in navigationElement) {
          return (
            <MenuSubmenu
              key={navigationElement.title}
              navigationSubMenu={navigationElement}
              device="desktop"
            />
          );
        }
      })}
    </Menu>
  ) : (
    <div className="flex flex-col gap-4 overflow-y-scroll bg-base-200 p-6 text-xl scrollbar-none">
      {navigationMenu.map((navigationElement) => {
        if ("href" in navigationElement) {
          return (
            <MenuLink
              key={navigationElement.title}
              navigationLink={navigationElement}
              onClick={() => {
                if (pathname === navigationElement.href) {
                  window.location.reload(); // If staying on same page, reload the page to force to reset state
                }
              }}
            />
          );
        }
        if ("links" in navigationElement) {
          return (
            <MenuSubmenu
              key={navigationElement.title}
              navigationSubMenu={navigationElement}
              device="mobile"
            />
          );
        }
      })}
    </div>
  );
}

type MenuLinkProps = {
  navigationLink: NavigationLink;
  color?: string;
  onClick?: () => void;
  className?: string;
};
function MenuLink({ navigationLink, onClick, className }: MenuLinkProps) {
  return (
    <Link href={navigationLink.href} className={className} onClick={onClick}>
      {navigationLink.title}
    </Link>
  );
}

type MenuSubmenuProps = {
  navigationSubMenu: NavigationSubMenu;
  device: "mobile" | "desktop";
  onClick?: () => void;
};
function MenuSubmenu({ navigationSubMenu, device }: MenuSubmenuProps) {
  const pathname = usePathname();

  return device === "desktop" ? (
    <Menu.Item>
      <Dropdown
        menu
        label={navigationSubMenu.title}
        color={navigationSubMenu.color}
      >
        {navigationSubMenu.links.map((navigationLink) => (
          <MenuLink
            key={navigationLink.title}
            navigationLink={navigationLink}
          />
        ))}
      </Dropdown>
    </Menu.Item>
  ) : (
    <Accordion type="single" collapsible>
      <AccordionItem value="item-1">
        <AccordionTrigger
          className={cn(
            navigationSubMenu.color &&
              `btn text-xl font-normal btn-${navigationSubMenu.color} no-animation`,
          )}
        >
          {navigationSubMenu.title}
        </AccordionTrigger>
        <AccordionContent>
          <div className="flex flex-col gap-4 pl-4">
            {navigationSubMenu.links.map((navigationLink) => (
              <MenuLink
                key={navigationLink.title}
                navigationLink={navigationLink}
                color={navigationSubMenu.color}
                onClick={() => {
                  if (pathname === navigationLink.href) {
                    window.location.reload(); // If staying on same page, reload the page to force to reset state
                  }
                }}
                className={cn(
                  "btn no-animation btn-sm justify-start",
                  navigationSubMenu.color
                    ? `btn-${navigationSubMenu.color}`
                    : "btn-ghost",
                  "w-fit text-base font-normal",
                )}
              />
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
