"use client";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
  }
  return (
    <button onClick={toggle} aria-label="Switch between light and dark theme" className="grid size-11 place-items-center hover:text-accent">
      <Sun size={20} className="hidden dark:block" aria-hidden />
      <Moon size={20} className="dark:hidden" aria-hidden />
    </button>
  );
}
