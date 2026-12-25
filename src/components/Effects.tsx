"use client";
import { useEffect } from "react";

/** Page-wide motion: scroll reveals, the light that follows the cursor on cards, and links that open projects. */
export function Effects() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("seen");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -50px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element).closest?.<HTMLElement>(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const onClick = (e: MouseEvent) => {
      const hash = (e.target as Element).closest?.('a[href^="#"]')?.getAttribute("href");
      if (hash && hash.length > 1) document.getElementById(hash.slice(1))?.querySelector<HTMLElement>("[data-open]")?.click();
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("click", onClick);
    return () => {
      observer.disconnect();
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("click", onClick);
    };
  }, []);
  return null;
}
