import SectionCard from "./SectionCard";
import { educationData } from "../data/portfolioData";

export default function EducationSection() {
  return (
    <SectionCard id="education" eyebrow="02 — Learning" title="Education">
      <ol className="relative space-y-9 before:absolute before:bottom-2 before:left-[5px] before:top-2 before:w-px before:bg-border">
        {educationData.map((ed) => (
          <li key={ed.title} className="relative pl-9">
            <span className="absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full bg-leaf ring-4 ring-card" />
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-leaf-deep">{ed.years}</p>
            <h3 className="mt-1 font-playfair text-xl font-semibold text-primary md:text-2xl">{ed.title}</h3>
            {ed.degree && <p className="mt-0.5 text-muted-foreground">{ed.degree}</p>}
            {ed.notes && ed.notes.length > 0 && (
              <ul className="leaf-list mt-3 text-[15px] text-foreground/85">
                {ed.notes.map((note, index) => (
                  <li key={index}>{note}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </SectionCard>
  );
}
