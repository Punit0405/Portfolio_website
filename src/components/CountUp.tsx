"use client";
import { useEffect, useRef } from "react";

/** Counts up the first time it scrolls into view. The real number is in the page from the start. */
export function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const el = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = el.current!;
    const show = (n: number) => { node.textContent = Math.round(n).toLocaleString("en-US") + suffix; };
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(Math.max(now - start, 0) / 1400, 1);
        show(value * (1 - (1 - t) ** 4));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      show(value);
    };
  }, [value, suffix]);

  return <span ref={el} className="tabular-nums">{value.toLocaleString("en-US")}{suffix}</span>;
}
