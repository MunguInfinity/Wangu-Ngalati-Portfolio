import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import logo from "../assets/wangu-mungu-logo.png";
import { HexGlyph, HexNetwork } from "./Decor";

const links = [
  { id: "profile", label: "Profile" },
  { id: "objective", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "references", label: "References" },
];

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const ids = links.map((l) => l.id);

export default function Sidebar() {
  const active = useActiveSection(ids);

  return (
    <>
      {/* Desktop: fixed panel with the logo and a "network" style nav */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-80 flex-col overflow-hidden border-r border-border bg-background xl:flex">
        <a href="#profile" className="block px-10 pt-8" aria-label="Back to top">
          <img src={logo} alt="Wangu Mungu logo" className="mx-auto w-56 mix-blend-multiply" />
        </a>

        <nav className="relative mt-2 px-12" aria-label="Sections">
          <ul className="relative border-l border-border">
            {links.map((l) => {
              const isActive = active === l.id;
              return (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "group relative flex items-center py-2.5 pl-7 text-[15px] tracking-wide transition-colors",
                      isActive ? "font-medium text-primary" : "text-muted-foreground hover:text-primary"
                    )}
                  >
                    <span
                      className={cn(
                        "absolute -left-[6px] h-[11px] w-[12px] transition-all duration-300 hex-clip",
                        isActive ? "scale-125 bg-leaf" : "bg-border group-hover:bg-leaf/70"
                      )}
                    />
                    <span
                      className={cn(
                        "absolute left-0 h-px bg-leaf transition-all duration-300",
                        isActive ? "w-4" : "w-0"
                      )}
                    />
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <HexNetwork
          className="fade-b pointer-events-none absolute -bottom-6 left-0 w-full opacity-60"
          cols={7}
          rows={4}
          size={26}
          seed={21}
          density={0.6}
        />
        <p className="absolute bottom-6 left-0 w-full text-center">
          <span className="rounded-full border border-border bg-background px-4 py-1.5 text-[10px] uppercase tracking-[0.4em] text-primary/80">
            Lusaka · Zambia
          </span>
        </p>
      </aside>

      {/* Mobile / tablet: sticky top bar */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md xl:hidden">
        <div className="flex items-center gap-2.5 px-4 pt-3">
          <HexGlyph className="h-5 w-6 text-primary" />
          <span className="font-playfair text-lg font-semibold text-primary">Wangu Ngalati</span>
        </div>
        <nav aria-label="Sections" className="no-scrollbar overflow-x-auto">
          <ul className="flex w-max gap-1.5 px-4 py-2.5">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  aria-current={active === l.id ? "location" : undefined}
                  className={cn(
                    "block rounded-full px-3.5 py-1.5 text-sm transition-colors",
                    active === l.id
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-primary"
                  )}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
