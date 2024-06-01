import React from "react";
import { useTranslations } from "next-intl";
import { Menu } from "react-daisyui";

import Dropdown from "@/src/components/action/Dropdown";
import { Link } from "@/src/navigation";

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
  closeMobileMenu?: () => void;
};
export default function Navbar({ device, closeMobileMenu }: NavbarProps) {
  const t = useTranslations("Navigation");

  const navigationMenu: (NavigationLink | NavigationSubMenu)[] = [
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
    <div className="flex flex-col gap-4 p-6 text-xl">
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
