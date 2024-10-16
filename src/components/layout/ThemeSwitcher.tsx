"use client";

import { useTheme } from "next-themes";
import { Swap } from "react-daisyui";
import { FiMoon, FiSun } from "rocketicons/fi";

export default function ThemeSwitcher() {
  const { setTheme, resolvedTheme } = useTheme();

  const toggleTheme = () => {
    const newTheme = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(newTheme);
  };

  return (
    <Swap
      onElement={<FiMoon className="icon-base-content-base" />}
      offElement={<FiSun className="icon-base-content-base" />}
      onClick={toggleTheme}
      rotate
      className="btn btn-ghost"
      aria-label="Toggle theme"
    />
  );
}
