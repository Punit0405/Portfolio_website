"use client";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { useRef, useState } from "react";
import { projects, type Project } from "@/data";
import { GithubIcon } from "./Icon";
import { ProjectArt } from "./ProjectArt";
import { Section } from "./Section";

export function Projects() {
  const [project, setProject] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  function show(p: Project) {
    setProject(p);
    if (!dialog.current?.open) dialog.current?.showModal();
  }

  return (
    <Section heading={projects.heading} intro={projects.intro}>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {projects.items.map((p, i) => (
          <article key={p.id} id={p.id} className={`card project reveal ${i < 2 ? "lg:col-span-2" : ""}`}>
            <div className={i < 2 ? "h-52 lg:h-60" : "h-40"}><ProjectArt art={p.art} /></div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-sm font-semibold text-accent">{p.category}</p>
              <h3 className={`mt-1 leading-tight font-bold ${i < 2 ? "text-2xl" : "text-lg"}`}>{p.title}</h3>
              <p className="mt-3 mb-5 text-soft">{p.summary}</p>
              <button data-open onClick={() => show(p)} aria-label={`View details: ${p.title}`} className="project-open mt-auto">View details <ArrowUpRight size={18} aria-hidden /></button>
            </div>
          </article>
        ))}
      </div>

      <dialog ref={dialog} aria-labelledby="project-title" onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()} className="modal">
        {project && (
          <>
            <div className="h-56"><ProjectArt art={project.art} /></div>
            <button onClick={() => dialog.current?.close()} aria-label="Close" className="round absolute top-4 right-4"><X size={20} aria-hidden /></button>
            <div className="p-6 md:p-8">
              <h3 id="project-title" className="wide text-2xl font-bold">{project.title}</h3>
              <p className="mt-1 font-semibold text-accent">{project.role}</p>
              <p className="mt-4">{project.summary}</p>
              {project.details.length > 0 && <ul className="dots mt-5 space-y-3">{project.details.map((d) => <li key={d}>{d}</li>)}</ul>}
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">{project.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
              <div className="mt-6 flex flex-wrap gap-3 empty:hidden">
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-glow"><ExternalLink size={18} aria-hidden />Live demo</a>}
                {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-glass"><GithubIcon />Code</a>}
              </div>
            </div>
          </>
        )}
      </dialog>
    </Section>
  );
}
