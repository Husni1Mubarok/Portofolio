"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import TopographicBg from "@/components/TopographicBg";
import RobotPreloader from "@/components/RobotPreloader";
import ScrollProgress from "@/components/ScrollProgress";
import CommandPalette from "@/components/CommandPalette";
import NavbarDock, { type NavSectionId } from "@/components/NavbarDock";
import HeroParallax from "@/components/HeroParallax";
import BentoAbout from "@/components/BentoAbout";
import StickyTimeline from "@/components/StickyTimeline";
import FolderShowcase from "@/components/FolderShowcase";
import ContactFooter from "@/components/ContactFooter";

const SECTION_IDS: NavSectionId[] = ["home", "about", "experience", "showcase"];

export default function PortfolioPage() {
  const [activeSection, setActiveSection] = useState<NavSectionId>("home");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const update = () => {
      const guide = window.innerHeight * 0.38;
      const current = SECTION_IDS.findLast((id) => {
        const element = document.getElementById(id);
        return element && element.getBoundingClientRect().top <= guide;
      });
      setActiveSection(current ?? "home");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [mounted]);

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
        <RobotPreloader />
        {mounted && (
          <>
            <ScrollProgress />
            <TopographicBg isLight={false} />

            <main className="relative z-10">
              <HeroParallax />
              <BentoAbout />
              <StickyTimeline />
              <FolderShowcase />
            </main>

            <ContactFooter />

            <CommandPalette isOpen={paletteOpen} onClose={() => setPaletteOpen(false)} />
            <NavbarDock activeSection={activeSection} isLight={false} onOpenCommandPalette={() => setPaletteOpen(true)} />
          </>
        )}
      </div>
    </MotionConfig>
  );
}
