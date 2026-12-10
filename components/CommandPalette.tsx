"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  Home,
  User,
  Briefcase,
  FolderKanban,
  Mail,
  Copy,
  Check,
  Github,
  Linkedin,
  Instagram,
  CornerDownLeft,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandAction {
  id: string;
  label: string;
  group: "Navigation" | "Actions" | "Social";
  icon: typeof Home;
  shortcut?: string;
  perform: () => void;
}

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    onClose();
  };

  const actions: CommandAction[] = useMemo(
    () => [
      {
        id: "nav-home",
        label: "Go to Home (Hero)",
        group: "Navigation",
        icon: Home,
        perform: () => jumpTo("home"),
      },
      {
        id: "nav-about",
        label: "Go to About & Tech Stack",
        group: "Navigation",
        icon: User,
        perform: () => jumpTo("about"),
      },
      {
        id: "nav-experience",
        label: "Go to Experience & Education",
        group: "Navigation",
        icon: Briefcase,
        perform: () => jumpTo("experience"),
      },
      {
        id: "nav-showcase",
        label: "Go to Showcase (Projects, Certificates, Awards)",
        group: "Navigation",
        icon: FolderKanban,
        perform: () => jumpTo("showcase"),
      },
      {
        id: "nav-contact",
        label: "Go to Contact & Footer",
        group: "Navigation",
        icon: Mail,
        perform: () => jumpTo("contact"),
      },
      {
        id: "copy-email",
        label: copiedEmail ? "Email Copied to Clipboard!" : `Copy Email (${PROFILE.email})`,
        group: "Actions",
        icon: copiedEmail ? Check : Copy,
        shortcut: "E",
        perform: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          setCopiedEmail(true);
          setTimeout(() => {
            setCopiedEmail(false);
            onClose();
          }, 900);
        },
      },
      {
        id: "social-github",
        label: `Open GitHub (${PROFILE.socials.githubHandle})`,
        group: "Social",
        icon: Github,
        perform: () => {
          window.open(PROFILE.socials.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "social-linkedin",
        label: "Open LinkedIn Profile",
        group: "Social",
        icon: Linkedin,
        perform: () => {
          window.open(PROFILE.socials.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "social-instagram",
        label: "Open Instagram",
        group: "Social",
        icon: Instagram,
        perform: () => {
          window.open(PROFILE.socials.instagram, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [copiedEmail]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].perform();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-slate-950/65 px-4 pt-[14vh] backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-slate-900/95 text-slate-100 shadow-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to section..."
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-500">
                  No matching commands found.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.perform}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                        active
                          ? "bg-indigo-500/20 text-white"
                          : "text-slate-300 hover:bg-white/5"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon
                          className={`h-4 w-4 ${
                            active ? "text-indigo-400" : "text-slate-400"
                          }`}
                        />
                        <span>{item.label}</span>
                      </span>
                      <span className="flex items-center gap-2 text-[11px] font-mono text-slate-500">
                        <span>{item.group}</span>
                        {active && <CornerDownLeft className="h-3.5 w-3.5 text-indigo-400" />}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-white/10 bg-slate-950/60 px-4 py-2 text-[11px] text-slate-500">
              <span>Navigate with ↑ ↓ and Enter</span>
              <span className="font-mono">ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
