import { about } from "@/data";
import { CountUp } from "./CountUp";
import { Icon } from "./Icon";
import { Section } from "./Section";

export function About() {
  return (
    <Section heading={about.heading}>
      <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
        <div className="card reveal space-y-5 p-7 text-lg leading-relaxed md:p-9">{about.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
        <div className="grid grid-cols-2 gap-5">
          {about.stats.map((s, i) => (
            <div key={s.label} className="card reveal p-5 md:p-6" style={{ "--tone": `var(--c${(i % 3) + 1})` } as React.CSSProperties}>
              <span className="icon-box"><Icon name={s.icon} /></span>
              <p className="wide mt-5 text-3xl font-bold md:text-4xl"><CountUp value={s.value} suffix={s.suffix} /></p>
              <p className="mt-1 text-soft">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
      <dl className="card reveal mt-5 grid gap-6 p-7 md:grid-cols-3 md:p-9">
        {about.facts.map((f) => <div key={f.label}><dt className="text-soft">{f.label}</dt><dd className="mt-1 font-semibold">{f.value}</dd></div>)}
      </dl>
    </Section>
  );
}
