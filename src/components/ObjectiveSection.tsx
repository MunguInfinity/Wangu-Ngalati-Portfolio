import SectionCard from "./SectionCard";
import { professionalSummary, objective } from "../data/portfolioData";

export default function ObjectiveSection() {
  return (
    <SectionCard id="objective" eyebrow="01 — About" title="Profile & Objective">
      <div className="grid gap-8 lg:grid-cols-[1.45fr,1fr]">
        <div>
          <h3 className="subhead">Professional Summary</h3>
          <p className="text-[17px] leading-relaxed text-foreground/85">{professionalSummary}</p>
        </div>
        <div className="rounded-xl border-l-2 border-leaf bg-secondary/70 p-6">
          <h3 className="subhead">Objective</h3>
          <p className="font-playfair text-lg italic leading-relaxed text-primary">{objective}</p>
        </div>
      </div>
    </SectionCard>
  );
}
