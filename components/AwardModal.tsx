"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { AwardItem } from "@/data/portfolio";

export default function AwardModal({ award, isLight, onClose }: { award: AwardItem | null; isLight: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!award) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", onKeyDown); };
  }, [award, onClose]);
  return <AnimatePresence>{award && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    onClick={onClose} className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm sm:p-8">
    <motion.div role="dialog" aria-modal="true" aria-labelledby="award-title" onClick={event => event.stopPropagation()}
      initial={{ opacity: 0, scale: 0.94, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 12 }}
      className={`relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border shadow-2xl ${isLight ? "border-blue-200 bg-[#f8fbff] text-slate-900" : "border-white/15 bg-[#0d192b] text-slate-100"}`}>
      <button type="button" onClick={onClose} aria-label="Close award details" className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-slate-950/75 text-white hover:bg-blue-600"><X size={19} /></button>
      <div className="bg-slate-950/90 p-4 sm:p-6"><img src={award.image} alt={award.title} className="mx-auto max-h-[50vh] w-full object-contain" /></div>
      <div className="space-y-4 p-6 sm:p-8">
        <p className="font-mono text-xs text-blue-400">{award.event} · {award.date}</p>
        <h2 id="award-title" className="font-display text-2xl font-bold sm:text-3xl">{award.title}</h2>
        <span className="inline-flex rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-400">{award.rank}</span>
        <p className={`leading-relaxed ${isLight ? "text-slate-600" : "text-slate-300"}`}>{award.description}</p>
      </div>
    </motion.div>
  </motion.div>}</AnimatePresence>;
}
