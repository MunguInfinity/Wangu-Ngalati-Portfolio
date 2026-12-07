import SectionCard from "./SectionCard";
import { experience } from "../data/portfolioData";
import { cn } from "@/lib/utils";

export default function ExperienceSection() {
  return (
    <SectionCard id="experience" eyebrow="04 — Career" title="Professional Experience">
      <ol className="relative space-y-10 before:absolute before:bottom-2 before:left-[5px] before:top-2 before:w-px before:bg-border">
        {experience.map((exp) => {
          const isCurrent = /\(ongoing\)/i.test(exp.role);
          const role = exp.role.replace(/\s*\(ongoing\)/i, "");
          return (
            <li key={`${exp.company}-${exp.role}`} className="relative pl-9">
              <span
                className={cn(
                  "absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full ring-4 ring-card",
                  isCurrent ? "animate-node-pulse bg-leaf" : "bg-primary/70"
                )}
              />
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-leaf-deep">{exp.period}</span>
                {isCurrent && (
                  <span className="rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-primary">
                    Current
                  </span>
                )}
              </div>
              <h3 className="mt-1 font-playfair text-xl font-semibold text-primary md:text-2xl">{role}</h3>
              <p className="mt-0.5 text-sm font-medium uppercase tracking-[0.14em] text-muted-foreground">
                {exp.company}
              </p>
              <ul className="leaf-list mt-4 text-[15px] leading-relaxed text-foreground/85">
                {exp.description.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </SectionCard>
  );
}
