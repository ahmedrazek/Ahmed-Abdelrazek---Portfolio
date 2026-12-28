"use client";

import { Moon, Sun } from "lucide-react";

// Both icons are rendered and CSS picks one, so server and client markup match.
export const ThemeToggle = () => {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark"
      className="size-9 rounded-full border border-white/30 grid place-items-center text-white"
    >
      <Sun size={16} className="hidden dark:block" aria-hidden />
      <Moon size={16} className="block dark:hidden" aria-hidden />
    </button>
  );
};
