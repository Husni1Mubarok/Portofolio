"use client";

import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Code2,
  GraduationCap,
  MapPin,
  Trophy,
} from "lucide-react";
import { TIMELINE_ITEMS } from "@/data/portfolio";

const lanes = [
  { type: "education", title: "Education", icon: GraduationCap },
  { type: "experience", title: "Experience", icon: Briefcase },
] as const;

export default function StickyTimeline() {
  return (
    <section
      id="experience"
      aria-label="Education and experience"
      className="mx-auto max-w-6xl px-6 pb-20 pt-14 text-white sm:px-10"
    >
      <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
        {lanes.map(({ type, title, icon: Icon }) => (
          <div key={type}>
            <div className="mb-6 flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                <Icon size={18} />
              </span>
              <h2 className="font-display text-2xl font-bold tracking-tight">
                {title}
              </h2>
            </div>

            <ol className="ml-4 space-y-4 border-l border-slate-700/80 pl-6">
              {TIMELINE_ITEMS.filter((item) => item.type === type).map((item, idx) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-[-2.6rem] top-2.5 grid size-8 place-items-center rounded-full border border-slate-600 bg-[#101b2b] text-blue-300 shadow"
                  >
                    <Icon size={15} />
                  </span>

                  <details
                    className="group rounded-2xl border border-white/10 bg-[#0e1929]/75 px-4 py-3.5 backdrop-blur-sm transition hover:border-blue-400/50 open:border-blue-400/40"
                  >
                    <summary className="cursor-pointer list-none marker:hidden">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs text-blue-300">
                          {item.period}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                          <MapPin size={11} />
                          {item.location}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-white group-hover:text-blue-200 transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-slate-300">
                        {item.organization}
                      </p>
                    </summary>

                    <div className="mt-3 border-t border-white/10 pt-3">
                      {item.badge && (
                        <span className="mb-2.5 inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-0.5 font-mono text-xs font-semibold text-emerald-300">
                          {item.badge}
                        </span>
                      )}
                      <p className="text-sm leading-6 text-slate-300">
                        {item.description}
                      </p>
                    </div>
                    {item.structuredHighlights && item.structuredHighlights.length > 0 ? (
                      <div className="mt-4 space-y-3">
                        <p className="font-display text-xs font-bold tracking-wide text-white sm:text-sm">
                          Academic Highlights
                        </p>
                        <ul className="space-y-3">
                          {item.structuredHighlights.map((hl) => {
                            const HlIcon =
                              hl.icon === "code"
                                ? Code2
                                : hl.icon === "award"
                                  ? Award
                                  : Trophy;
                            const iconColor =
                              hl.icon === "code"
                                ? "text-blue-400"
                                : hl.icon === "award"
                                  ? "text-emerald-400"
                                  : "text-amber-400";
                            return (
                              <li key={hl.label} className="flex items-start gap-2.5">
                                <HlIcon
                                  aria-hidden="true"
                                  size={16}
                                  className={`mt-0.5 shrink-0 ${iconColor}`}
                                />
                                <div>
                                  <p className="font-display text-xs font-bold text-white sm:text-sm">
                                    {hl.label}
                                  </p>
                                  <p className="mt-0.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                                    {hl.detail}
                                  </p>
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ) : (
                      <ul className="ml-4 mt-2 list-disc space-y-1 text-xs leading-6 text-slate-400 sm:text-sm">
                        {item.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    )}
                  </details>
                </motion.li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
