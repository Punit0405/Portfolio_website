"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Link, Tech, Work } from "@/lib/connections";

type Props = {
  intro: string;
  techLabel: string;
  workLabel: string;
  startWith: string;
  tech: Tech[];
  work: Work[];
  links: Link[];
};

/** What is plugged in: one technology, one job or project, or a single cable between two sockets. */
type Selection = { tech?: string; work?: string };
type Point = { x: number; y: number };
type Cable = { head: Point; headV: Point; sag: Point; sagV: Point };

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const keyOf = (l: Link) => `${l.tech}|${l.work}`;
const curve = (a: Point, c: Point, b: Point) => `M${a.x} ${a.y}Q${c.x} ${c.y} ${b.x} ${b.y}`;

/** Where the middle of a hanging cable wants to rest. Mostly vertical cables bow sideways instead. */
function restingPoint(a: Point, b: Point): Point {
  const dx = Math.abs(b.x - a.x);
  const dy = Math.abs(b.y - a.y);
  return { x: (a.x + b.x) / 2 + (dy > dx ? (b.x >= a.x ? -26 : 26) : 0), y: (a.y + b.y) / 2 + Math.min(110, 24 + dx * 0.2) };
}

/** Moves p toward target like a weight on a spring. Returns true while it is still moving. */
function spring(p: Point, v: Point, target: Point, stiffness: number, damping: number, dt: number) {
  for (const k of ["x", "y"] as const) {
    v[k] += ((target[k] - p[k]) * stiffness - v[k] * damping) * dt;
    p[k] += v[k] * dt;
  }
  return Math.abs(v.x) + Math.abs(v.y) > 2 || Math.abs(target.x - p.x) + Math.abs(target.y - p.y) > 0.5;
}

export function PatchPanel({ intro, techLabel, workLabel, startWith, tech, work, links }: Props) {
  const [selection, setSelection] = useState<Selection>({ work: startWith });
  const [dragging, setDragging] = useState<string | null>(null);
  const board = useRef<HTMLDivElement>(null);
  const loose = useRef<SVGPathElement>(null);
  const cables = useRef(new Map<string, Cable>());
  const endDrag = useRef<(() => void) | null>(null);
  const skipClick = useRef(false);

  const color = (name: string) => tech.find((t) => t.name === name)?.color;
  const active = links.filter((l) => (!selection.tech || l.tech === selection.tech) && (!selection.work || l.work === selection.work));
  const activeKeys = active.map(keyOf).join();

  const socket = useCallback((id: string): Point => {
    const box = board.current!.getBoundingClientRect();
    const r = board.current!.querySelector(`[data-socket="${CSS.escape(id)}"]`)!.getBoundingClientRect();
    return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
  }, []);

  // Cables are simulated outside React: each frame writes straight to the SVG paths.
  useIsomorphicLayoutEffect(() => {
    const el = board.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const keys = activeKeys ? activeKeys.split(",") : [];
    let frame = 0;
    let last = 0;

    for (const k of cables.current.keys()) if (!keys.includes(k)) cables.current.delete(k);
    let ends: { key: string; from: Point; to: Point; paths: NodeListOf<SVGPathElement> }[] = [];

    const measure = () => {
      ends = keys.map((key) => {
        const [t, w] = key.split("|");
        const from = socket(`tech:${t}`);
        const to = socket(`work:${w}`);
        if (!cables.current.has(key)) {
          cables.current.set(key, { head: { ...from }, headV: { x: 0, y: 0 }, sag: { ...from }, sagV: { x: 0, y: 0 } });
        }
        return { key, from, to, paths: el.querySelectorAll<SVGPathElement>(`[data-cable="${CSS.escape(key)}"]`) };
      });
    };
    const draw = (now: number) => {
      const dt = Math.min((now - (last || now - 16)) / 1000, 1 / 30);
      last = now;
      let moving = false;
      ends.forEach(({ key, from, to, paths }, i) => {
        const c = cables.current.get(key)!;
        if (still) {
          c.head = { ...to };
          c.sag = restingPoint(from, to);
        } else {
          const headMoves = spring(c.head, c.headV, to, 120 - i * 7, 19, dt);
          const sagMoves = spring(c.sag, c.sagV, restingPoint(from, c.head), 90, 6, dt);
          moving = headMoves || sagMoves || moving;
        }
        const d = curve(from, c.sag, c.head);
        paths.forEach((p) => p.setAttribute("d", d));
      });
      frame = moving ? requestAnimationFrame(draw) : 0;
    };
    const start = () => {
      measure();
      if (frame) return;
      last = 0;
      frame = requestAnimationFrame(draw);
    };

    start();
    const resize = new ResizeObserver(start);
    resize.observe(el);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [activeKeys, socket]);

  useEffect(() => () => endDrag.current?.(), []);

  // The globe on the first screen can plug in a technology too.
  useEffect(() => {
    const onPlugIn = (e: Event) => setSelection({ tech: (e as CustomEvent<string>).detail });
    window.addEventListener("plug-in", onPlugIn);
    return () => window.removeEventListener("plug-in", onPlugIn);
  }, []);

  function startDrag(e: React.PointerEvent, name: string) {
    // Touch keeps its normal job of scrolling the page; tapping a socket works there.
    if (e.pointerType === "touch" || e.button !== 0) return;
    skipClick.current = false;
    const start = { x: e.clientX, y: e.clientY };
    let moved = false;

    const move = (ev: PointerEvent) => {
      if (!moved && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < 6) return;
      if (!moved) {
        moved = true;
        setDragging(name);
      }
      const box = board.current!.getBoundingClientRect();
      const from = socket(`tech:${name}`);
      const to = { x: ev.clientX - box.left, y: ev.clientY - box.top };
      loose.current?.setAttribute("d", curve(from, restingPoint(from, to), to));
    };
    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", drop);
      window.removeEventListener("pointercancel", stop);
      endDrag.current = null;
      loose.current?.setAttribute("d", "");
      setDragging(null);
    };
    const drop = (ev: PointerEvent) => {
      stop();
      if (!moved) return;
      skipClick.current = true;
      const target = document.elementFromPoint(ev.clientX, ev.clientY)?.closest<HTMLElement>("[data-work]")?.dataset.work;
      setSelection({ tech: name, work: target });
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", drop);
    window.addEventListener("pointercancel", stop);
    endDrag.current = stop;
  }

  function pickTech(name: string) {
    if (skipClick.current) {
      skipClick.current = false;
      return;
    }
    setSelection({ tech: name });
  }

  return (
    <div id="connections" className="card panel reveal">
      <p className="mb-6 text-soft">{intro}</p>
      <div ref={board} className={`board ${dragging ? "is-dragging" : ""}`}>
        <div role="group" aria-label={techLabel} className="tech-sockets">
          {tech.map((t) => {
            const on = dragging === t.name || active.some((l) => l.tech === t.name) || selection.tech === t.name;
            return (
              <button key={t.name} type="button" data-on={on || undefined} aria-pressed={selection.tech === t.name}
                style={{ "--cable": t.color } as React.CSSProperties}
                onPointerDown={(e) => startDrag(e, t.name)} onClick={() => pickTech(t.name)} className="socket socket-tech">
                <span>{t.name}</span>
                <span className="jack" data-socket={`tech:${t.name}`} />
              </button>
            );
          })}
        </div>

        <div role="group" aria-label={workLabel} className="work-sockets">
          {work.map((w) => {
            const link = active.find((l) => l.work === w.id);
            return (
              <button key={w.id} type="button" data-work={w.id} data-on={!!link || selection.work === w.id || undefined}
                aria-pressed={selection.work === w.id && !selection.tech}
                style={{ "--cable": link ? color(link.tech) : undefined } as React.CSSProperties}
                onClick={() => setSelection({ work: w.id })} className="socket socket-work">
                <span className="jack" data-socket={`work:${w.id}`} />
                <span>{w.short}</span>
              </button>
            );
          })}
        </div>

        <svg className="cables" aria-hidden>
          {active.map((l) => (
            <g key={keyOf(l)} style={{ "--cable": color(l.tech) } as React.CSSProperties}>
              <path data-cable={keyOf(l)} className="cable-shadow" />
              <path data-cable={keyOf(l)} className="cable" />
              <path data-cable={keyOf(l)} className="cable-signal" pathLength={100} />
            </g>
          ))}
          <path ref={loose} className="cable" style={{ "--cable": dragging ? color(dragging) : undefined } as React.CSSProperties} />
        </svg>
      </div>

      <div className="readout" aria-live="polite">
        <Readout selection={selection} active={active} work={work} />
      </div>
    </div>
  );
}

function Readout({ selection, active, work }: { selection: Selection; active: Link[]; work: Work[] }) {
  const chosen = work.find((w) => w.id === selection.work);

  if (selection.tech && chosen && !active.length) {
    return <><h3>No connection</h3><p>{selection.tech} isn&apos;t listed for {chosen.short}. Try another socket.</p></>;
  }
  if (selection.tech) {
    return (
      <>
        <h3>{selection.tech}</h3>
        <ul>
          {active.map((l) => (
            <li key={l.work}><a href={`#${l.work}`}>{work.find((w) => w.id === l.work)!.short}</a> {l.note}</li>
          ))}
        </ul>
      </>
    );
  }
  if (!chosen) return null;
  return (
    <>
      <h3>{chosen.short}</h3>
      <p>{chosen.summary} <a href={`#${chosen.id}`}>{chosen.kind === "job" ? "See the job" : "See the project"}</a></p>
    </>
  );
}
