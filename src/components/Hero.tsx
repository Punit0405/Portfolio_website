import { ArrowRight, Download, Mail, MapPin, Phone } from "lucide-react";
import { hero, site, skills } from "@/data";
import { connections, usedAt } from "@/lib/connections";
import { RoleRotator } from "./RoleRotator";
import { SkillGlobe } from "./SkillGlobe";
import { SocialLinks } from "./SocialLinks";

const globe = skills.groups.flatMap((g, i) =>
  g.items.map((name) => ({
    name, group: g.title, color: site.colors[i % site.colors.length], usedAt: usedAt(name),
    hasSocket: connections.tech.some((t) => t.name === name),
  })),
);

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap grid min-h-svh items-center gap-x-8 gap-y-10 pt-24 pb-14 lg:grid-cols-[1fr_1.05fr]">
        <div className="rise">
          <p className="badge">{hero.badge}</p>
          <h1 className="display mt-6">{hero.greeting} <span className="glow-text">{site.name}</span></h1>
          <p className="mt-5 min-h-[1.5em] text-xl font-semibold md:text-2xl"><RoleRotator roles={hero.roles} /></p>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-soft">{hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-glow">{hero.buttons.contact}<ArrowRight size={18} aria-hidden /></a>
            <a href="#projects" className="btn btn-glass">{hero.buttons.projects}</a>
            {site.resume && <a href={site.resume} download={`${site.name} Resume.pdf`} className="btn btn-glass"><Download size={18} aria-hidden />{hero.buttons.resume}</a>}
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-soft">
            <li className="flex items-center gap-2"><MapPin size={17} aria-hidden />{site.location}</li>
            <li><a className="flex items-center gap-2 hover:text-ink" href={`mailto:${site.email}`}><Mail size={17} aria-hidden />{site.email}</a></li>
            <li><a className="flex items-center gap-2 hover:text-ink" href={`tel:${site.phone.replace(/\s/g, "")}`}><Phone size={17} aria-hidden />{site.phone}</a></li>
          </ul>
          <div className="mt-7"><SocialLinks /></div>
        </div>
        <SkillGlobe skills={globe} hint={hero.globeHint} photo={site.photo} name={site.name} />
      </div>
    </section>
  );
}
