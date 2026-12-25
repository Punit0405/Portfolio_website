import { site } from "@/data";
import { GithubIcon, LinkedinIcon } from "./Icon";

export function SocialLinks() {
  const links = [
    { href: site.github, label: "GitHub", icon: <GithubIcon /> },
    { href: site.linkedin, label: "LinkedIn", icon: <LinkedinIcon /> },
  ].filter((l) => l.href);
  return (
    <div className="flex gap-3">
      {links.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noreferrer" aria-label={l.label} className="round">{l.icon}</a>)}
    </div>
  );
}
