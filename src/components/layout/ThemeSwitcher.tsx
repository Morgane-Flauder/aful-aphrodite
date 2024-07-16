"use client";

import { useEffect, useState } from "react";
import { Swap } from "react-daisyui";
import { FiMoon, FiSun } from "rocketicons/fi";

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState<string>();

  const toggleTheme = () => {
    const newTheme = theme === "night" ? "winter" : "night";
    setTheme(newTheme);
    localStorage.setItem("dataTheme", newTheme);
  };

  useEffect(() => {
    setTheme(localStorage.getItem("dataTheme") ?? "night");
  }, []);

  // initially set the theme and "listen" for changes to apply them to the HTML tag
  useEffect(() => {
    document
      .querySelector("html")
      ?.setAttribute("data-theme", theme ?? "night");
  }, [theme]);

  return (
    <Swap
      onElement={<FiMoon className="icon-base-content-base" />}
      offElement={<FiSun className="icon-base-content-base" />}
      onClick={toggleTheme}
      rotate
      className="btn btn-ghost"
    />
  );
}
