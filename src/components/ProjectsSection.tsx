import { ArrowUpRight } from "lucide-react";
import SectionCard from "./SectionCard";
import {
  clientSites,
  professionalProjects,
  zelicoreProjects,
  notableProjects,
} from "../data/portfolioData";

type Project = {
  name: string;
  desc: string;
  url?: string;
  meta?: string;
};

function ProjectCard({ name, desc, url, meta }: Project) {
  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <h4 className="font-semibold leading-snug text-primary">{name}</h4>
        {url && (
          <ArrowUpRight
            size={18}
            className="mt-0.5 shrink-0 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-leaf-deep"
            aria-hidden="true"
          />
        )}
      </div>
      <p className="mt-2 text-[15px] leading-relaxed text-foreground/80">{desc}</p>
      {meta && <p className="mt-3 text-xs font-medium uppercase tracking-wider text-leaf-deep">{meta}</p>}
    </>
  );

  const cardClass =
    "group block h-full rounded-xl border border-border bg-background/60 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-leaf/80 hover:bg-card hover:shadow-soft";

  return url ? (
    <a href={url} target="_blank" rel="noopener noreferrer" className={cardClass}>
      {body}
    </a>
  ) : (
    <div className={cardClass}>{body}</div>
  );
}

function ProjectGroup({ title, projects }: { title: string; projects: Project[] }) {
  return (
    <div>
      <h3 className="subhead">{title}</h3>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.name} {...p} />
        ))}
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <SectionCard id="projects" eyebrow="05 — Work" title="Projects">
      <div className="space-y-10">
        <div>
          <h3 className="subhead">Client Websites — EMU Technologies</h3>
          <div className="flex flex-wrap gap-2">
            {clientSites.map((site) => (
              <a
                key={site.name}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 rounded-full border border-border bg-background px-3.5 py-1.5 text-sm text-primary transition-colors hover:border-leaf hover:bg-accent"
              >
                {site.name}
                <ArrowUpRight
                  size={14}
                  className="text-muted-foreground transition-colors group-hover:text-leaf-deep"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>

        <ProjectGroup title="Selected Professional Projects" projects={professionalProjects} />

        <ProjectGroup
          title="Selected Zelicore Collaborative Projects"
          projects={zelicoreProjects.map((p) => ({ ...p, url: p.url || undefined, meta: p.platform }))}
        />

        <ProjectGroup
          title="Notable Projects"
          projects={notableProjects.map((p) => ({ ...p, meta: p.tech || undefined }))}
        />
      </div>
    </SectionCard>
  );
}
