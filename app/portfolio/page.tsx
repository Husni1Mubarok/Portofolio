"use client";

import { Suspense, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import TopographicBg from "@/components/TopographicBg";
import CommandPalette from "@/components/CommandPalette";
import NavbarDock from "@/components/NavbarDock";
import PortfolioGallery from "@/components/PortfolioGallery";

export default function PortfolioRoutePage() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);


  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-theme="dark"
        className="relative min-h-screen bg-[#070e19] text-slate-100"
      >
        {mounted && (
          <>
            <TopographicBg isLight={false} />

            <main className="relative z-10">
              <Suspense
                fallback={
                  <div className="mx-auto max-w-6xl px-6 py-24 text-center text-sm text-slate-500">
                    Loading portfolio...
                  </div>
                }
              >
                <PortfolioGallery isLight={false} />
              </Suspense>
            </main>

            <CommandPalette isOpen={paletteOpen} onClose={() => setPaletteOpen(false)} />
            <NavbarDock activeSection="showcase" isLight={false} onOpenCommandPalette={() => setPaletteOpen(true)} />
          </>
        )}
      </div>
    </MotionConfig>
  );
}
