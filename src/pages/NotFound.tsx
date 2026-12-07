import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { HexNetwork, LeafSprig } from "@/components/Decor";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 font-inter">
      <HexNetwork
        className="fade-tr pointer-events-none absolute -right-10 -top-10 w-80 opacity-50"
        cols={8}
        rows={6}
        size={30}
        seed={11}
      />
      <div className="relative text-center">
        <p className="eyebrow">Page not found</p>
        <h1 className="font-playfair text-7xl font-semibold text-primary">404</h1>
        <LeafSprig className="mx-auto mt-3 w-24 text-leaf-deep" />
        <p className="mt-4 text-lg text-muted-foreground">This page doesn't exist.</p>
        <a
          href="/"
          className="mt-8 inline-block rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
        >
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
