import { useState } from "react";
import { FileDown, Loader2, Mail, MapPin, Phone, X, ZoomIn } from "lucide-react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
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
        {/* Hexagon portrait — click to view full size */}
        <DialogPrimitive.Root>
          <DialogPrimitive.Trigger
            className="group relative mx-auto block w-44 cursor-zoom-in rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-4 focus-visible:ring-offset-primary md:mx-0 md:w-56"
            aria-label="View photo of Wangu Ngalati"
          >
            <div className="hex-clip bg-leaf p-[3px]" style={{ aspectRatio: "1.1547" }}>
              <img
                src={ngalatiImg}
                alt="Wangu Ngalati"
                className="hex-clip h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <span className="absolute bottom-1 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-leaf text-primary opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
              <ZoomIn size={16} aria-hidden="true" />
            </span>
          </DialogPrimitive.Trigger>

          <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-forest/85 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
            <DialogPrimitive.Content
              aria-describedby={undefined}
              className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 p-4 outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
            >
              <DialogPrimitive.Title className="sr-only">Photo of Wangu Ngalati</DialogPrimitive.Title>
              {/* clicking the empty space around the photo closes it */}
              <DialogPrimitive.Close className="absolute inset-0 cursor-zoom-out" aria-hidden="true" tabIndex={-1} />
              <img
                src={ngalatiImg}
                alt="Wangu Ngalati"
                className="relative max-h-[82vh] max-w-full rounded-2xl object-contain shadow-2xl ring-2 ring-leaf/70"
              />
              <p className="relative font-playfair text-lg text-primary-foreground">Wangu Ngalati</p>
              <DialogPrimitive.Close
                className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground ring-1 ring-primary-foreground/25 transition hover:bg-leaf hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf"
                aria-label="Close photo"
              >
                <X size={20} />
              </DialogPrimitive.Close>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        </DialogPrimitive.Root>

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
