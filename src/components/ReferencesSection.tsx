import { MapPin, Phone } from "lucide-react";
import SectionCard from "./SectionCard";
import { references } from "../data/portfolioData";

function initials(name: string) {
  return name
    .replace(/^(Mr|Mrs|Ms|Dr)\.?\s+/i, "")
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function ReferencesSection() {
  return (
    <SectionCard id="references" eyebrow="06 — Contacts" title="References">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {references.map((ref) => {
          const phones = [ref.phone, "phone2" in ref ? ref.phone2 : undefined].filter(Boolean) as string[];
          return (
            <div
              key={ref.name}
              className="flex gap-4 rounded-xl border border-border bg-background/60 p-5 transition-colors hover:border-leaf/80 hover:bg-card"
            >
              <div
                className="hex-clip flex h-12 w-14 shrink-0 items-center justify-center bg-primary font-playfair text-lg text-primary-foreground"
                aria-hidden="true"
              >
                {initials(ref.name)}
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-primary">{ref.name}</p>
                <p className="text-[15px] text-foreground/80">{ref.title}</p>
                <div className="mt-2 space-y-1 text-sm">
                  {phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="flex items-center gap-2 text-primary underline-offset-4 hover:underline"
                    >
                      <Phone size={14} className="text-leaf-deep" aria-hidden="true" />
                      {phone}
                    </a>
                  ))}
                  <p className="flex items-start gap-2 text-muted-foreground">
                    <MapPin size={14} className="mt-0.5 shrink-0 text-leaf-deep" aria-hidden="true" />
                    {ref.address}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}
