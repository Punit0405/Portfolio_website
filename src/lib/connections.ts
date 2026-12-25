import { experience, panel, projects, site } from "@/data";

export type Tech = { name: string; color: string };
export type Work = { id: string; kind: "job" | "project"; short: string; title: string; summary: string };
/** `note` is the sentence in experience.ts or projects.ts that mentions the technology, if there is one. */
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

// A mistyped id would silently lose a cable, so stop with a message that says what to fix.
const ids = sources.map((s) => s.work.id);
for (const [where, id] of [["startWith", panel.startWith], ...Object.entries(panel.connections).flatMap(([tech, works]) => works.map((w) => [tech, w]))]) {
  if (!ids.includes(id)) throw new Error(`src/data/connections.ts: "${where}" uses the unknown id "${id}". Use one of: ${ids.join(", ")}`);
}

const links: Link[] = Object.entries(panel.connections).flatMap(([tech, works]) =>
  sources
    .filter((s) => works.includes(s.work.id))
    .map((s) => ({ tech, work: s.work.id, note: s.notes.find((n) => mentions(n, tech)) ?? "Part of the tech stack." })),
);

const cables = site.colors;

/** Short names of the jobs and projects that use a skill. Skills that are not on the panel are looked up in the text. */
export const usedAt = (skill: string) =>
  sources
    .filter((s) => panel.connections[skill]?.includes(s.work.id) ?? [...s.tech, ...s.notes].some((t) => mentions(t, skill)))
    .map((s) => s.work.short);

export const connections = {
  links,
  work: sources.map((s) => s.work as Work),
  tech: Object.keys(panel.connections)
    .filter((name) => links.some((l) => l.tech === name))
    .map((name, i): Tech => ({ name, color: cables[i % cables.length] })),
};
