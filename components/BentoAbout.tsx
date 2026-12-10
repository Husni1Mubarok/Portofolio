"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Atom,
  BarChart3,
  Boxes,
  Braces,
  Code2,
  Database,
  DatabaseZap,
  ExternalLink,
  FileCode2,
  GraduationCap,
  MapPin,
  PieChart,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { PROFILE, TECH_STACK } from "@/data/portfolio";
import CursorRevealCard from "./CursorRevealCard";

const TOOLKIT_ICONS: Record<string, LucideIcon> = {
  html: Code2,
  js: Braces,
  ts: FileCode2,
  react: Atom,
  tailwind: Wind,
  php: Code2,
  supabase: Database,
  sql: DatabaseZap,
  python: Activity,
  powerbi: BarChart3,
  tableau: PieChart,
  web3: Boxes,
};

export default function BentoAbout() {

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-6 pb-14 pt-20 text-slate-100 sm:px-10 sm:pt-28"
    >
      {/* Top 3-Column Editorial Showcase */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
        className="grid items-center gap-10 md:grid-cols-[1fr_1.05fr_1fr]"
      >
        <div>
          <h2 className="font-display text-[clamp(2.8rem,5.4vw,5.4rem)] font-bold leading-[0.93] tracking-[-0.06em] text-white">
            <span className="mb-2 block text-[0.55em] tracking-tight text-blue-400">
              Hi, I&apos;m
            </span>
            {PROFILE.name}
          </h2>
          <a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="portfolio-button mt-6"
          >
            <span>View CV</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        <div className="mx-auto w-full max-w-[22rem]">
          <CursorRevealCard />
        </div>

        <div>
          <p className="font-display text-[15.5px] leading-[1.85] tracking-[0.01em] text-justify text-slate-300 hyphens-auto">
            {PROFILE.bio}
          </p>
        </div>
      </motion.div>

      {/* Bento Grid: My Digital Toolkit + Status & Location */}
      <div className="mt-14">
        <div className="mb-4">
          <h3 className="font-display text-lg font-bold tracking-tight text-white">
            My Digital Toolkit
          </h3>
          <p className="mt-1 text-sm italic text-slate-400">
            The technologies I use to build, analyze, and explore new possibilities.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* My Digital Toolkit */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col rounded-3xl border border-white/10 bg-[#0e1929]/80 p-4 backdrop-blur-md sm:p-5 lg:col-span-8"
          >
            <div className="my-auto grid grid-cols-2 gap-2 sm:gap-2.5 lg:grid-cols-4">
              {TECH_STACK.map((tech) => {
                const Icon = TOOLKIT_ICONS[tech.badge] ?? Code2;
                return (
                  <motion.button
                    key={tech.name}
                    type="button"
                    whileHover={{
                      y: -4,
                      scale: 1.02,
                      boxShadow: `0 10px 26px -6px ${tech.color}45, 0 0 14px ${tech.color}25`,
                      borderColor: `${tech.color}88`,
                    }}
                    whileTap={{
                      y: -6,
                      scale: 0.98,
                      boxShadow: `0 0 28px ${tech.color}70, inset 0 0 14px ${tech.color}22`,
                      borderColor: tech.color,
                    }}
                    transition={{ type: "spring", stiffness: 380, damping: 22 }}
                    title={tech.description}
                    className="group relative flex min-h-24 flex-col items-start gap-2 overflow-hidden rounded-2xl border border-white/10 bg-[#070e19]/85 p-2.5 text-left transition-colors sm:min-h-0 sm:flex-row sm:items-center sm:gap-2.5"
                  >
                    {/* Top-right colored corner accent */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 top-0 h-3 w-3 rounded-bl-md opacity-85 transition-opacity group-hover:opacity-100"
                      style={{
                        background: `linear-gradient(225deg, ${tech.color} 50%, transparent 50%)`,
                      }}
                    />

                    {/* Left rounded-square icon box */}
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ring-1 ring-white/10 transition-transform duration-200 group-hover:scale-105"
                      style={{
                        backgroundColor: `${tech.color}18`,
                        boxShadow: `0 0 16px ${tech.color}15`,
                      }}
                    >
                      <Icon
                        aria-hidden="true"
                        className="h-4 w-4"
                        style={{ color: tech.color }}
                      />
                    </span>

                    <div className="min-w-0">
                      <p className="font-display text-[12px] font-bold leading-tight text-white">
                        {tech.name}
                      </p>
                      <p className="mt-0.5 text-[9.5px] leading-tight text-slate-400">
                        {tech.category}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* Status & Location Bento Column */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="flex flex-col justify-between rounded-3xl border border-emerald-500/25 bg-emerald-950/20 p-5 backdrop-blur-md"
          >
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                Availability
              </span>
            </div>
            <p className="mt-3 font-display text-base font-bold text-white">
              {PROFILE.status}
            </p>
          </motion.div>

          <motion.a
            href={PROFILE.universityMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Buka lokasi ${PROFILE.university} di Google Maps`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            whileHover={{ y: -2 }}
            className="group flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0e1929]/80 p-5 backdrop-blur-md transition-colors hover:border-blue-400/50"
          >
            <div className="flex items-start justify-between gap-2 text-xs font-mono text-blue-300">
              <span className="inline-flex items-start gap-1.5 leading-relaxed">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{PROFILE.universityAddress}</span>
              </span>
              <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-blue-300" />
            </div>
            <div className="mt-3 flex items-center justify-between gap-2 text-xs leading-relaxed text-slate-300">
              <span>{PROFILE.university}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-blue-400 opacity-70 transition-opacity group-hover:opacity-100" />
            </div>
          </motion.a>
        </div>
        </div>
      </div>
    </section>
  );
}
