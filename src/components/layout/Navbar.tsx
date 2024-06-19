"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocale, useTranslations } from "next-intl";
import queryString from "query-string";
import { Loading, Menu } from "react-daisyui";

import Dropdown from "@/src/components/ui/Dropdown";
import { Link } from "@/src/navigation";

type NavigationLink = {
  title: string;
  href: string;
};

type NavigationSubMenu = {
  title: string;
  links: Array<NavigationLink>;
};

type NavbarProps = {
  device: "desktop" | "mobile";
  closeMobileMenu?: () => void;
};
export default function Navbar({ device, closeMobileMenu }: NavbarProps) {
  const t = useTranslations("Navigation");
  const locale = useLocale();

  const initialMenu = [
    { title: t("blog"), href: "/blog" },
    {
      title: t("about.title"),
      links: [
        { title: t("about.introduction"), href: "/about" },
        { title: t("about.gallery"), href: "/about/photos" },
      ],
    },
    { title: t("contact"), href: "/contact" },
  ];

  const { data, isPending, isError } = useQuery({
    queryKey: ["navigation", locale],
    queryFn: async (): Promise<
      Array<{
        title: string;
        slug: string;
      }>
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
      const data = await response.json();
      return JSON.parse(data.data);
    },
  });

  if (isPending || isError) {
    return <Loading variant="dots" />;
  }

  const navigationMenu: Array<NavigationLink | NavigationSubMenu> =
    initialMenu.concat({
      title: t("about.documents"),
      links: data.map((d) => {
        return { ...d, href: `/documents/${d.slug}` };
      }),
    });

  return device === "desktop" ? (
    <Menu horizontal className="p-0">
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
              onClick={closeMobileMenu}
            />
          );
        }
        if ("links" in navigationElement) {
          return (
            <MenuSubmenu
              key={navigationElement.title}
              navigationSubMenu={navigationElement}
              device="mobile"
              onClick={closeMobileMenu}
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
function MenuSubmenu({ navigationSubMenu, device, onClick }: MenuSubmenuProps) {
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
    <div className="flex flex-col gap-4">
      <Link href={navigationSubMenu.links[0].href} onClick={onClick}>
        {navigationSubMenu.title}
      </Link>
      <div className="flex flex-col gap-4 pl-4">
        {navigationSubMenu.links.map((navigationLink) => (
          <MenuLink
            key={navigationLink.title}
            navigationLink={navigationLink}
            onClick={onClick}
          />
        ))}
      </div>
    </div>
  );
}
