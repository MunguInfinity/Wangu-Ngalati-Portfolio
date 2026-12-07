import SectionCard from "./SectionCard";
import { skills } from "../data/portfolioData";
import { HexGlyph } from "./Decor";

export default function SkillsSection() {
  return (
    <SectionCard id="skills" eyebrow="03 — Toolkit" title="Technical Skills">
      <div className="grid grid-cols-1 gap-x-10 gap-y-9 md:grid-cols-2">
        {Object.entries(skills).map(([category, list]) => (
          <div key={category}>
            <h3 className="mb-3 flex items-center gap-2.5 font-semibold text-primary">
              <HexGlyph className="h-[15px] w-[17px] shrink-0 text-primary/70" />
              {category}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {list.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-[13px] text-foreground/85 transition-colors hover:border-leaf hover:bg-accent hover:text-primary"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
