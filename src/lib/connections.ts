import { experience, hero, projects, site } from "@/data";

export type Tech = { name: string; color: string };
export type Work = { id: string; kind: "job" | "project"; short: string; title: string; summary: string };
/** `note` is the sentence in the data that mentions the technology. */
export type Link = { tech: string; work: string; note: string };

const normalize = (s: string) => s.toLowerCase().replace(/\.js\b/g, "").replace(/[^a-z0-9+#]+/g, " ").trim();
const mentions = (text: string, term: string) => ` ${normalize(text)} `.includes(` ${normalize(term)} `);

const sources = [
  ...experience.jobs.map((j) => ({
    work: { id: j.id, kind: "job", short: j.short, title: `${j.role}, ${j.company}`, summary: j.summary } satisfies Work,
    tech: j.tech,
    notes: j.highlights,
  })),
  ...projects.items.map((p) => ({
    work: { id: p.id, kind: "project", short: p.short, title: p.title, summary: p.summary } satisfies Work,
    tech: p.tech,
    notes: [...p.details, p.summary, p.title],
  })),
];

const links: Link[] = hero.panel.sockets.flatMap((tech) =>
  sources
    .filter((s) => [...s.tech, ...s.notes].some((t) => mentions(t, tech)))
    .map((s) => ({ tech, work: s.work.id, note: s.notes.find((n) => mentions(n, tech)) ?? "Part of the tech stack." })),
);

const cables = site.colors;

/** Short names of every job and project that mentions a skill. */
export const usedAt = (skill: string) =>
  sources.filter((s) => [...s.tech, ...s.notes].some((t) => mentions(t, skill))).map((s) => s.work.short);

export const connections = {
  links,
  work: sources.map((s) => s.work as Work),
  tech: hero.panel.sockets
    .filter((name) => links.some((l) => l.tech === name))
    .map((name, i): Tech => ({ name, color: cables[i % cables.length] })),
};
