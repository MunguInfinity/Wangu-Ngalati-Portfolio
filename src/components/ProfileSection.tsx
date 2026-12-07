import { useState } from "react";
import { FileDown, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { generatePortfolioPDF } from "@/utils/generatePortfolioPDF";
import { toast } from "sonner";
import ngalatiImg from "../assets/ngalati.jpeg";
import { HexNetwork, LeafSprig } from "./Decor";

export default function ProfileSection() {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateCV = async () => {
    setIsGenerating(true);
    try {
      await generatePortfolioPDF();
      toast.success("Your professional CV is ready to download.");
    } catch {
      toast.error("Something went wrong while generating the CV.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section
      id="profile"
      className="relative scroll-mt-28 overflow-hidden rounded-3xl bg-gradient-to-br from-forest via-primary to-primary text-primary-foreground shadow-lift xl:scroll-mt-10"
    >
      {/* Logo-style network and foliage */}
      <HexNetwork
        className="fade-tr pointer-events-none absolute -right-10 -top-10 w-[300px] opacity-80 md:w-[460px]"
        cols={8}
        rows={6}
        size={30}
        seed={11}
        lineColor="hsl(var(--primary-foreground))"
      />
      <HexNetwork
        className="fade-bl pointer-events-none absolute -bottom-12 -left-10 w-[240px] opacity-50 md:w-[320px]"
        cols={6}
        rows={4}
        size={28}
        seed={5}
        lineColor="hsl(var(--primary-foreground))"
      />
      <LeafSprig className="pointer-events-none absolute bottom-8 right-8 hidden w-40 -rotate-6 text-leaf/60 md:block" />

      <div className="relative grid animate-fade-up gap-8 px-6 py-10 md:grid-cols-[auto,1fr] md:items-center md:gap-12 md:p-14">
        {/* Hexagon portrait */}
        <div className="mx-auto w-44 md:mx-0 md:w-56">
          <div className="hex-clip bg-leaf p-[3px]" style={{ aspectRatio: "1.1547" }}>
            <img
              src={ngalatiImg}
              alt="Wangu Ngalati"
              className="hex-clip h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="text-center md:text-left">
          <p className="eyebrow text-leaf">Portfolio</p>
          <h1 className="font-playfair text-[2.6rem] font-semibold leading-[1.05] tracking-tight md:text-6xl">
            Wangu Ngalati
          </h1>
          <p className="mt-3 text-sm font-light uppercase tracking-[0.32em] text-primary-foreground/85 md:text-base">
            Software Engineer
          </p>

          <ul className="mt-7 space-y-2.5 text-[15px] text-primary-foreground/85">
            <li className="flex items-start justify-center gap-3 md:justify-start">
              <MapPin size={17} className="mt-0.5 shrink-0 text-leaf" aria-hidden="true" />
              <span>Ibex Hill, Lake Road, Lusaka, Zambia</span>
            </li>
            <li className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 md:justify-start">
              <Phone size={17} className="shrink-0 text-leaf" aria-hidden="true" />
              <span className="sr-only">Mobile:</span>
              <a href="tel:+260978906006" className="underline-offset-4 transition hover:text-leaf hover:underline">
                +260978906006
              </a>
              <span className="text-primary-foreground/40" aria-hidden="true">/</span>
              <a href="tel:+260761435664" className="underline-offset-4 transition hover:text-leaf hover:underline">
                +260761435664
              </a>
            </li>
            <li className="flex items-center justify-center gap-3 md:justify-start">
              <Mail size={17} className="shrink-0 text-leaf" aria-hidden="true" />
              <span className="sr-only">Email:</span>
              <a
                href="mailto:wangungalati@gmail.com"
                className="break-all underline-offset-4 transition hover:text-leaf hover:underline"
              >
                wangungalati@gmail.com
              </a>
            </li>
          </ul>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
            <Button
              size="lg"
              onClick={handleGenerateCV}
              disabled={isGenerating}
              className="gap-2 rounded-full bg-leaf px-7 py-6 font-semibold tracking-wide text-primary shadow-[0_10px_30px_-10px_hsl(var(--leaf)/0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-leaf/90 active:translate-y-0 disabled:opacity-70 disabled:hover:translate-y-0"
            >
              {isGenerating ? <Loader2 size={17} className="animate-spin" /> : <FileDown size={17} />}
              {isGenerating ? "Generating..." : "Generate Professional CV"}
            </Button>
            <span className="text-xs text-primary-foreground/60">Downloads a print-ready PDF resume</span>
          </div>
        </div>
      </div>
    </section>
  );
}
