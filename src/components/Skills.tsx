import { panel, skills } from "@/data";
import { connections } from "@/lib/connections";
import { Icon } from "./Icon";
import { PatchPanel } from "./PatchPanel";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section heading={skills.heading}>
      <PatchPanel intro={panel.intro} techLabel={panel.techLabel} workLabel={panel.workLabel} startWith={panel.startWith} {...connections} />
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.groups.map((g, i) => (
          <div key={g.title} className="card reveal p-6" style={{ "--tone": `var(--c${(i % 3) + 1})` } as React.CSSProperties}>
            <h3 className="flex items-center gap-3 text-lg font-semibold"><span className="icon-box"><Icon name={g.icon} /></span>{g.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">{g.items.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
          </div>
        ))}
      </div>
      <div className="reveal mt-5 flex flex-wrap items-center gap-2 px-1">
        <h3 className="mr-2 font-semibold">{skills.tools.title}</h3>
        <ul className="contents">{skills.tools.items.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
      </div>
    </Section>
  );
}
