"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocale, useTranslations } from "next-intl";
import queryString from "query-string";
import { Loading, Menu } from "react-daisyui";

import { DocumentPage } from "@/sanity/queries/getDocumentPages";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/src/components/ui/accordion";
import Dropdown from "@/src/components/ui/Dropdown";
import { Link, usePathname } from "@/src/navigation";

type NavigationLink = {
  title: string;
  href: string;
};

type NavigationSubMenu = {
  title: string;
  links: NavigationLink[];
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
    { title: t("about"), href: "/presentation" },
    { title: t("contact"), href: "/contact" },
  ];

  const { data, isPending, isError } = useQuery({
    queryKey: ["navigation", locale],
    queryFn: async (): Promise<
      {
        title: string;
        slug: string;
      }[]
    > => {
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
      return JSON.parse(data) as DocumentPage[];
    },
  });

  if (isPending || isError) {
    return <Loading variant="dots" />;
  }

  const navigationMenu: (NavigationLink | NavigationSubMenu)[] =
    initialMenu.concat({
      title: t("documents"),
      links: data.map((d) => {
        return { ...d, href: `/documents/${d.slug}` };
      }),
    });

  return device === "desktop" ? (
    <Menu horizontal className="gap-1 p-0">
      {navigationMenu.map((navigationElement) => {
        if ("href" in navigationElement) {
          return (
            <Menu.Item key={navigationElement.title}>
              <MenuLink navigationLink={navigationElement} />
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
  onClick?: () => void;
};
function MenuLink({ navigationLink, onClick }: MenuLinkProps) {
  return (
    <Link
      href={navigationLink.href}
      className="w-fit sm:w-auto sm:text-nowrap"
      onClick={onClick}
    >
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
      <Dropdown menu label={navigationSubMenu.title}>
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
        <AccordionTrigger>{navigationSubMenu.title}</AccordionTrigger>
        <AccordionContent>
          <div className="flex flex-col gap-4 pl-4">
            {navigationSubMenu.links.map((navigationLink) => (
              <MenuLink
                key={navigationLink.title}
                navigationLink={navigationLink}
                onClick={() => {
                  if (pathname === navigationLink.href) {
                    window.location.reload(); // If staying on same page, reload the page to force to reset state
                  }
                }}
              />
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
