import logo from "../assets/wangu-mungu-logo.png";
import { HexNetwork } from "./Decor";

export default function SplashScreen() {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-background">
      <HexNetwork
        className="fade-tr pointer-events-none absolute -right-10 -top-10 w-72 opacity-50 md:w-[28rem]"
        cols={8}
        rows={6}
        size={30}
        seed={11}
      />
      <HexNetwork
        className="fade-bl pointer-events-none absolute -bottom-10 -left-10 w-64 opacity-40 md:w-96"
        cols={7}
        rows={5}
        size={30}
        seed={5}
      />

      {/* bg-background gives the logo's white a surface to blend into inside the animated layer */}
      <div className="relative flex animate-fade-up flex-col items-center gap-7 bg-background px-6 py-4">
        <img src={logo} alt="Wangu Mungu logo" className="w-64 mix-blend-multiply md:w-80" />
        <div className="h-px w-48 overflow-hidden bg-border">
          <div className="h-full w-full origin-left animate-progress bg-leaf" />
        </div>
        <p className="text-[11px] uppercase tracking-[0.45em] text-muted-foreground">Loading portfolio</p>
      </div>
    </div>
  );
}
