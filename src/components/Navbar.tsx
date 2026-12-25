"use client";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/data";
import { ThemeToggle } from "./ThemeToggle";

const links = site.sections.filter((s) => s.show);

export function Navbar() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 24);
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const current = atEnd
        ? links.at(-1)
        : links.findLast((l) => (document.getElementById(l.id)?.getBoundingClientRect().top ?? Infinity) <= window.innerHeight * 0.4);
      setActive(current?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header className={`nav ${scrolled || open ? "nav-solid" : ""}`}>
      <nav aria-label="Main" className="wrap">
        <div className="flex h-16 items-center justify-between gap-4">
          <a href="#home" aria-label={`${site.name}, back to top`} className="logo">{site.initials}</a>
          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.id}><a href={`#${l.id}`} aria-current={active === l.id ? "location" : undefined} className="nav-link">{l.label}</a></li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a href="#contact" className="btn btn-glow !min-h-10 !px-5 text-sm max-sm:hidden">Hire me</a>
            <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="grid size-11 place-items-center md:hidden">
              {open ? <X aria-hidden /> : <Menu aria-hidden />}
            </button>
          </div>
        </div>
        {open && (
          <ul id="mobile-menu" className="pb-4 md:hidden">
            {links.map((l) => <li key={l.id}><a href={`#${l.id}`} onClick={() => setOpen(false)} className="block py-3 text-lg font-semibold">{l.label}</a></li>)}
          </ul>
        )}
      </nav>
    </header>
  );
}
