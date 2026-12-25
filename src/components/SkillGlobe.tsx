"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type GlobeSkill = { name: string; group: string; color: string; usedAt: string[]; hasSocket: boolean };
type Vec = { x: number; y: number; z: number };

const TILT_LIMIT = 1.1;

/** Spreads points evenly over a sphere. */
function spherePoints(n: number): Vec[] {
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / n;
    const ring = Math.sqrt(1 - y * y);
    const turn = i * Math.PI * (3 - Math.sqrt(5));
    return { x: Math.cos(turn) * ring, y, z: Math.sin(turn) * ring };
  });
}

/** Joins every point to its three nearest neighbours. */
function nearestLinks(points: Vec[]) {
  const seen = new Set<string>();
  const links: [number, number][] = [];
  points.forEach((p, i) => {
    points
      .map((q, j) => ({ j, d: (p.x - q.x) ** 2 + (p.y - q.y) ** 2 + (p.z - q.z) ** 2 }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 3)
      .forEach(({ j }) => {
        const key = [Math.min(i, j), Math.max(i, j)].join();
        if (!seen.has(key)) links.push([i, j]);
        seen.add(key);
      });
  });
  return links;
}

export function SkillGlobe({ skills, hint, photo, name }: { skills: GlobeSkill[]; hint: string; photo: string; name: string }) {
  const [selected, setSelected] = useState<GlobeSkill | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  /** Rotation, its speed, and an optional angle to glide to. Lives outside React because it changes every frame. */
  const motion = useRef({ yaw: 0.4, tilt: -0.25, vYaw: 0, vTilt: 0, target: null as { yaw: number; tilt: number } | null, dragging: false, hovering: false, picked: -1 });
  const dragged = useRef(false);

  useEffect(() => {
    const el = stage.current!;
    const ctx = canvas.current!.getContext("2d")!;
    const labels = [...el.querySelectorAll<HTMLElement>(".globe-skill")];
    const points = spherePoints(labels.length);
    const links = nearestLinks(points);
    const pulses = Array.from({ length: 9 }, (_, i) => ({ link: (i * 13) % links.length, t: i / 9 }));
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const m = motion.current;
    let size = 0;
    let frame = 0;
    let last = 0;

    const resize = () => {
      size = el.clientWidth;
      const dpr = Math.min(devicePixelRatio, 2);
      canvas.current!.width = canvas.current!.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const dt = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;

      if (m.target) {
        const ease = still ? 1 : 1 - Math.exp(-6 * dt);
        m.yaw += (m.target.yaw - m.yaw) * ease;
        m.tilt += (m.target.tilt - m.tilt) * ease;
      } else if (!m.dragging) {
        const cruise = still || m.hovering ? 0 : 0.16;
        m.vYaw += (cruise - m.vYaw) * Math.min(1, 1.8 * dt);
        m.vTilt *= Math.exp(-2.5 * dt);
        m.yaw += m.vYaw * dt;
        m.tilt = Math.max(-TILT_LIMIT, Math.min(TILT_LIMIT, m.tilt + m.vTilt * dt));
      }

      const [cy, sy, ct, st] = [Math.cos(m.yaw), Math.sin(m.yaw), Math.cos(m.tilt), Math.sin(m.tilt)];
      const radius = size * 0.44;
      const placed = points.map((p) => {
        const x = p.x * cy + p.z * sy;
        const z1 = -p.x * sy + p.z * cy;
        const y = p.y * ct - z1 * st;
        const z = p.y * st + z1 * ct;
        const scale = 2.6 / (2.6 - z);
        return { x: size / 2 + x * radius * scale * 0.86, y: size / 2 + y * radius * scale * 0.86, z, scale };
      });

      placed.forEach((p, i) => {
        const near = (p.z + 1) / 2;
        const label = labels[i];
        label.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%) scale(${(0.62 + near * 0.5).toFixed(3)})`;
        label.style.opacity = String(i === m.picked ? 1 : 0.14 + near * near * 0.86);
        label.style.zIndex = String(Math.round(near * 100) + (p.z > 0 ? 10 : -60));
      });

      ctx.clearRect(0, 0, size, size);
      ctx.lineWidth = 1;
      for (const [a, b] of links) {
        const near = (placed[a].z + placed[b].z + 2) / 4;
        const lit = a === m.picked || b === m.picked;
        const color = lit ? labels[m.picked].dataset.color! : labels[a].dataset.color!;
        ctx.globalAlpha = lit ? 0.95 : 0.05 + near * near * 0.38;
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.moveTo(placed[a].x, placed[a].y);
        ctx.lineTo(placed[b].x, placed[b].y);
        ctx.stroke();
      }
      if (!still) {
        for (const p of pulses) {
          p.t += dt * 0.55;
          if (p.t > 1) {
            p.t = 0;
            p.link = Math.floor(Math.random() * links.length);
          }
          const [a, b] = links[p.link].map((i) => placed[i]);
          const near = (a.z + b.z + 2) / 4;
          ctx.globalAlpha = near * Math.sin(p.t * Math.PI);
          ctx.fillStyle = labels[links[p.link][0]].dataset.color!;
          ctx.shadowColor = ctx.fillStyle;
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(a.x + (b.x - a.x) * p.t, a.y + (b.y - a.y) * p.t, 1.5 + near * 2, 0, 7);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    resize();
    const sizes = new ResizeObserver(resize);
    sizes.observe(el);
    // No work while the globe is off screen.
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    visible.observe(el);
    el.dataset.ready = "";
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      visible.disconnect();
    };
  }, []);

  function onPointerDown(e: React.PointerEvent) {
    if (e.button !== 0) return;
    const m = motion.current;
    const start = { x: e.clientX, y: e.clientY };
    let last = { x: e.clientX, y: e.clientY, t: performance.now() };
    dragged.current = false;

    const move = (ev: PointerEvent) => {
      if (!dragged.current && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < 5) return;
      dragged.current = true;
      m.dragging = true;
      m.target = null;
      const now = performance.now();
      const dt = Math.max((now - last.t) / 1000, 0.008);
      const turn = 2.6 / stage.current!.clientWidth;
      const dYaw = (ev.clientX - last.x) * turn;
      const dTilt = -(ev.clientY - last.y) * turn;
      m.yaw += dYaw;
      m.tilt = Math.max(-TILT_LIMIT, Math.min(TILT_LIMIT, m.tilt + dTilt));
      m.vYaw = Math.max(-6, Math.min(6, dYaw / dt));
      m.vTilt = Math.max(-4, Math.min(4, dTilt / dt));
      last = { x: ev.clientX, y: ev.clientY, t: now };
    };
    const end = () => {
      m.dragging = false;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
  }

  /** Glides a skill round to the front, taking the short way. */
  function bringToFront(i: number) {
    const p = spherePoints(skills.length)[i];
    const m = motion.current;
    const yaw = -Math.atan2(p.x, p.z);
    const full = Math.PI * 2;
    m.target = {
      yaw: yaw + Math.round((m.yaw - yaw) / full) * full,
      tilt: Math.max(-TILT_LIMIT, Math.min(TILT_LIMIT, Math.atan2(p.y, Math.hypot(p.x, p.z)))),
    };
    m.vYaw = m.vTilt = 0;
  }

  function pick(i: number, byKeyboard: boolean) {
    // Letting go after a drag also counts as a click; ignore that one.
    if (dragged.current && !byKeyboard) return;
    setSelected(skills[i]);
    motion.current.picked = i;
    bringToFront(i);
  }

  function plugIn() {
    window.dispatchEvent(new CustomEvent("plug-in", { detail: selected!.name }));
    document.getElementById("connections")?.scrollIntoView();
  }

  return (
    <div className="globe-wrap">
      <div ref={stage} className="globe" role="group" aria-label="Skills" onPointerDown={onPointerDown}
        onPointerEnter={(e) => { if (e.pointerType === "mouse") motion.current.hovering = true; }}
        onPointerLeave={() => { motion.current.hovering = false; }}>
        <div className="globe-core" aria-hidden={!photo}>
          {photo && <Image src={photo} alt={name} fill sizes="220px" className="rounded-full object-cover" priority />}
        </div>
        <canvas ref={canvas} aria-hidden />
        {skills.map((s, i) => (
          <button key={s.name} type="button" data-color={s.color} aria-pressed={selected?.name === s.name} className="globe-skill"
            style={{ "--dot": s.color } as React.CSSProperties} onClick={(e) => pick(i, e.detail === 0)}
            onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) bringToFront(i); }}>
            {s.name}
          </button>
        ))}
      </div>
      <div className="globe-info" aria-live="polite">
        {selected ? (
          <>
            <p><strong className="text-ink">{selected.name}</strong>{selected.usedAt.length ? <> used at {selected.usedAt.join(", ")}</> : <>, {selected.group}</>}</p>
            {selected.hasSocket && <button type="button" onClick={plugIn} className="link min-h-8 font-semibold text-ink">See the connections</button>}
          </>
        ) : <p>{hint}</p>}
      </div>
    </div>
  );
}
