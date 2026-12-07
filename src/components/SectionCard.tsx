import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { HexNetwork, LeafSprig } from "./Decor";

// Shared shell for every portfolio section: white card, small
// letter-spaced eyebrow, serif title, leaf sprig and a faded
// hexagon network in the corner (all taken from the logo).

function seedFrom(text = "") {
  let h = 7;
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}

export default function SectionCard({
  className,
  children,
  id,
  title,
  eyebrow,
}: {
  className?: string;
  children: ReactNode;
  id?: string;
  title?: string;
  eyebrow?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-28 overflow-hidden rounded-2xl border border-border/80 bg-card p-6 shadow-soft md:p-10 xl:scroll-mt-10",
        className
      )}
    >
      <HexNetwork
        className="fade-tr pointer-events-none absolute -right-4 -top-4 w-40 opacity-50 md:w-60"
        cols={5}
        rows={4}
        size={26}
        seed={seedFrom(id)}
      />
      {title && (
        <header className="relative mb-8">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 className="font-playfair text-3xl font-semibold tracking-tight text-primary md:text-[2.4rem] md:leading-tight">
            {title}
          </h2>
          <LeafSprig className="mt-3 w-24 text-leaf-deep" />
        </header>
      )}
      <div className="relative">{children}</div>
    </section>
  );
}
