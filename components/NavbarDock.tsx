"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  Command,
  FolderKanban,
  Home,
  Menu,
  User,
  X,
} from "lucide-react";

export type NavSectionId =
  | "home"
  | "about"
  | "experience"
  | "showcase";

interface NavItem {
  id: NavSectionId;
  label: string;
  icon: typeof Home;
}

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "showcase", label: "Showcase", icon: FolderKanban },
];

interface NavbarDockProps {
  activeSection: NavSectionId;
  isLight: boolean;
  onOpenCommandPalette: () => void;
}

function DockMascot({ reduceMotion }: { reduceMotion: boolean | null }) {
  return (
    <motion.div
      layoutId={reduceMotion ? undefined : "dock-mascot"}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 flex flex-col items-center"
    >
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -2.5, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="relative flex h-5 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500 shadow-md shadow-blue-500/40 ring-1 ring-white/40"
      >
        <span className="absolute -top-1.5 h-1.5 w-0.5 rounded-full bg-cyan-300" />
        <div className="flex items-center gap-1">
          <motion.span animate={reduceMotion ? undefined : { scaleY: [1, 0.15, 1] }} transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 2.6 }} className="h-1.5 w-1 rounded-full bg-white" />
          <motion.span animate={reduceMotion ? undefined : { scaleY: [1, 0.15, 1] }} transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 2.6 }} className="h-1.5 w-1 rounded-full bg-white" />
        </div>
      </motion.div>
      <span className="mt-0.5 h-1 w-1 rounded-full bg-blue-400" />
    </motion.div>
  );
}

export default function NavbarDock({
  activeSection,
  isLight,
  onOpenCommandPalette,
}: NavbarDockProps) {
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileNav = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 180);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !mobileNav.current?.contains(event.target)) setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [mobileOpen]);

  const scrollToSection = (id: NavSectionId) => {
    setMobileOpen(false);
    if (pathname !== "/") {
      router.push(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: reduceMotion ? "instant" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <>
    <nav ref={mobileNav} aria-label="Mobile Portfolio Navigation" className="fixed right-4 top-[max(1rem,env(safe-area-inset-top))] z-50 md:hidden">
      <button
        type="button"
        aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={mobileOpen}
        aria-controls="mobile-navigation-menu"
        onClick={() => setMobileOpen(open => !open)}
        className="ml-auto grid size-12 place-items-center rounded-2xl border border-white/15 bg-slate-950/90 text-slate-100 shadow-xl backdrop-blur-xl transition-colors hover:border-blue-400/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"
      >
        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
      {mobileOpen && (
        <div id="mobile-navigation-menu" className="mt-2 w-[min(17rem,calc(100vw-2rem))] rounded-2xl border border-white/15 bg-slate-950/95 p-2 text-slate-200 shadow-2xl backdrop-blur-xl">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" onClick={() => scrollToSection(id)} aria-current={activeSection === id ? "page" : undefined}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition-colors ${activeSection === id ? "bg-blue-600 font-semibold text-white" : "hover:bg-white/10"}`}>
              <Icon size={18} aria-hidden="true" />{label}
            </button>
          ))}
          <div className="my-2 border-t border-white/10" />
          <button type="button" onClick={() => { setMobileOpen(false); onOpenCommandPalette(); }} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm hover:bg-white/10">
            <Command size={18} aria-hidden="true" /> Search / ⌘K
          </button>
        </div>
      )}
    </nav>
    <nav
      aria-label="Primary Portfolio Navigation"
      className={`fixed left-1/2 z-50 hidden -translate-x-1/2 px-3 max-w-[96vw] transition-all duration-500 md:block ${
        isScrolled ? "bottom-4" : "top-6"
      }`}
    >
      <motion.div
        layout={!reduceMotion}
        transition={{ type: "spring", stiffness: 320, damping: 30 }}
        className={`relative flex items-center gap-1 rounded-2xl border px-2 py-2 backdrop-blur-xl transition-colors duration-500 shadow-2xl ${
          isLight
            ? "border-slate-900/10 bg-white/85 text-slate-700 shadow-slate-900/10"
            : "border-white/15 bg-slate-950/80 text-slate-300 shadow-black/50"
        }`}
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              aria-current={isActive ? "page" : undefined}
              className={`group relative flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium transition-colors sm:px-3.5 ${
                isActive
                  ? "text-white"
                  : isLight
                  ? "text-slate-600 hover:text-slate-950"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {isActive && <DockMascot reduceMotion={reduceMotion} />}
              {isActive && (
                <motion.span
                  layoutId={reduceMotion ? undefined : "dock-active-pill"}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-blue-600 shadow-md shadow-blue-600/30"
                />
              )}
              <Icon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110" />
              <span className="hidden md:inline">{item.label}</span>
            </button>
          );
        })}

        <div className={`mx-1 h-5 w-px ${isLight ? "bg-slate-900/10" : "bg-white/10"}`} />
        <button type="button" onClick={onOpenCommandPalette} title="Open Command Palette (Ctrl/Cmd + K)" aria-label="Open Command Palette" className="flex items-center gap-1 rounded-xl px-2.5 py-2 font-mono text-xs text-slate-400 transition-colors hover:text-blue-400">
          <Command className="h-3.5 w-3.5" /><span>K</span>
        </button>
      </motion.div>
    </nav>
    </>
  );
}
