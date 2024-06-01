"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { Divider } from "react-daisyui";

import BurgerMenu from "@/src/components/layout/BurgerMenu";
import LocaleSwitcher from "@/src/components/layout/LocaleSwitcher";
import Navbar from "@/src/components/layout/Navbar";
import ThemeSwitcher from "@/src/components/layout/ThemeSwitcher";
import cn from "@/src/lib/utils";
import { Link } from "@/src/navigation";

type NavigationLink = {
  title: string;
  href: string;
};

type NavigationSubMenu = {
  title: string;
  links: NavigationLink[];
};

export default function Header() {
  const t = useTranslations("Navigation");
  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);

  const closeMenu = () => {
    document.body.classList.remove("overflow-y-hidden");
    setMobileMenuIsOpen(false);
  };

  const openMenu = () => {
    document.body.classList.add("overflow-y-hidden");
    setMobileMenuIsOpen(true);
  };

  const toggleMobileMenu = () => (mobileMenuIsOpen ? closeMenu() : openMenu());

  return (
    <div className="fixed left-0 right-0 flex flex-col bg-base-100">
      <div className="mx-auto flex w-full max-w-screen-xl flex-row items-center justify-between p-5 sm:px-8">
        {/* Logo */}
        <div className="flex sm:grow sm:basis-0">
          <Link href="/" className="text-lg font-semibold" onClick={closeMenu}>
            🏖 Aphrodite Village
          </Link>
        </div>
        {/* Mobile Burger button */}
        <div className="sm:hidden">
          <BurgerMenu
            expanded={mobileMenuIsOpen}
            toggleMenu={toggleMobileMenu}
          />
        </div>
        {/* Desktop Menu */}
        <div className="hidden sm:flex sm:grow-[2] sm:basis-0 sm:justify-center">
          <Navbar device="desktop" />
        </div>
        <div className="hidden sm:flex sm:w-auto sm:grow sm:basis-0 sm:justify-end">
          <LocaleSwitcher />
          <ThemeSwitcher />
        </div>
      </div>
      <Divider className="m-0 h-1 w-screen p-0" />
      {/* Mobile Menu */}
      <div
        className={cn(
          mobileMenuIsOpen ? "h-screen opacity-100" : "h-0 opacity-0",
          "transition-height-opacity text-nowrap duration-700 ease-in-out",
          "flex w-screen flex-col justify-between overflow-y-scroll bg-base-200 scrollbar-none",
        )}
      >
        <Navbar device="mobile" closeMobileMenu={toggleMobileMenu} />
        <div className="transition-height-opacity flex self-start p-6 pb-32">
          <LocaleSwitcher top />
          <ThemeSwitcher />
        </div>
      </div>
    </div>
  );
}
