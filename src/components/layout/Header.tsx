"use client";

import React, { useEffect, useState } from "react";
import { Divider } from "react-daisyui";

import BurgerMenu from "@/src/components/layout/BurgerMenu";
import LocaleSwitcher from "@/src/components/layout/LocaleSwitcher";
import Navbar from "@/src/components/layout/Navbar";
import ThemeSwitcher from "@/src/components/layout/ThemeSwitcher";
import { cn } from "@/src/lib/utils";
import { Link, usePathname } from "@/src/navigation";

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);
  const [closeFromBurgerMenu, setCloseFromBurgerMenu] = useState(false);
  const [mobileMenuIsInDom, setMobileMenuIsInDom] = useState(false);

  useEffect(() => {
    setCloseFromBurgerMenu(false); // When the dynamic route change close the menu
    closeMenu();
  }, [pathname]);

  const closeMenu = () => {
    document.body.classList.remove("overflow-y-hidden");
    setMobileMenuIsOpen(false);
    setTimeout(() => setMobileMenuIsInDom(false), 300); // Allow time for animation before removing menu from DOM
  };

  const openMenu = () => {
    document.body.classList.add("overflow-y-hidden");
    setMobileMenuIsInDom(true);
    setTimeout(() => setMobileMenuIsOpen(true), 0);
  };

  const toggleMobileMenu = () => (mobileMenuIsOpen ? closeMenu() : openMenu());

  return (
    <div className="fixed left-0 right-0 z-50 flex flex-col bg-base-100">
      <div className="mx-auto flex w-full max-w-screen-xl flex-row items-center justify-between p-5 md:px-8">
        {/* Logo */}
        <div className="flex md:grow md:basis-0">
          <Link
            href="/"
            className="flex flex-row items-center gap-4 text-lg font-semibold md:p-4"
            onClick={closeMenu}
          >
            🏖
            <div className="flex flex-col">
              <div>Aphrodite</div>
              <div>Village</div>
            </div>
          </Link>
        </div>
        {/* Mobile Burger button */}
        <div className="md:hidden">
          <BurgerMenu
            expanded={mobileMenuIsOpen}
            toggleMenu={() => {
              toggleMobileMenu();
              if (mobileMenuIsOpen) setCloseFromBurgerMenu(true);
            }}
          />
        </div>
        {/* Desktop Menu */}
        <div className="hidden md:flex md:grow-[4] md:basis-0 md:justify-center">
          <Navbar />
        </div>
        <div className="hidden items-center gap-2 md:flex md:w-auto md:grow md:basis-0 md:justify-end">
          <LocaleSwitcher />
          <ThemeSwitcher />
        </div>
      </div>
      <Divider className="m-0 h-1 w-screen p-0" />
      {/* Mobile Menu */}
      {mobileMenuIsInDom && ( // Removing menu from DOM when closing it reset its state (close accordions)
        <div
          className={cn(
            mobileMenuIsOpen
              ? "h-dvh overflow-y-scroll opacity-100 transition-height-opacity duration-500 ease-out scrollbar-none"
              : "h-0 overflow-hidden opacity-0",
            closeFromBurgerMenu &&
              "transition-height-opacity duration-300 ease-in",
            "text-nowrap",
            "fixed top-24 z-50 flex w-screen flex-col justify-between bg-base-200",
          )}
        >
          <div className="flex flex-col">
            <Divider className="m-0 h-1 w-screen p-0" />
            <Navbar />
          </div>
          <div className="flex items-center gap-2 self-start p-6 pb-32">
            <LocaleSwitcher />
            <ThemeSwitcher />
          </div>
        </div>
      )}
    </div>
  );
}
