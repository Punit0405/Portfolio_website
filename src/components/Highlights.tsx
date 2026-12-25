"use client";
import { useState } from "react";

export function Highlights({ items, visible }: { items: string[]; visible: number }) {
  const [all, setAll] = useState(false);
  return (
    <>
      <ul className="dots mt-5 space-y-3">{(all ? items : items.slice(0, visible)).map((h) => <li key={h}>{h}</li>)}</ul>
      {items.length > visible && (
        <button onClick={() => setAll(!all)} aria-expanded={all} className="link mt-3 min-h-11 font-semibold">{all ? "Show fewer" : `Show all ${items.length}`}</button>
      )}
    </>
  );
}
