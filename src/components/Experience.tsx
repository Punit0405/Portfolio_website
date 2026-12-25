import { experience, performance } from "@/data";
import { Highlights } from "./Highlights";
import { Section } from "./Section";
import { SpeedTest } from "./SpeedTest";

export function Experience() {
  return (
    <Section heading={experience.heading}>
      <ol className="timeline">
        {experience.jobs.map((j) => (
          <li key={j.id} id={j.id} className="job">
            <div className="job-side">
              <p className="wide text-2xl font-bold md:text-3xl">{j.short}</p>
              <p className="mt-1 text-soft">{j.period.replace(" - ", " to ")}</p>
            </div>
            <div className="card reveal min-w-0 p-5 md:p-8">
              <h3 className="text-xl font-bold md:text-2xl">{j.role}</h3>
              <p className="mt-1 font-semibold text-accent">{j.company}</p>
              <p className="mt-4 text-soft">{j.summary}</p>
              <Highlights items={j.highlights} visible={experience.visibleHighlights} />
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">{j.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
      {performance.show && <SpeedTest />}
    </Section>
  );
}
