"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ExternalLink,
  Layers,
  AlertCircle,
  CheckCircle2,
  Cpu,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  isLight?: boolean;
  onClose: () => void;
}

export default function CaseStudyModal({
  project,
  isLight = false,
  onClose,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEsc);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", handleEsc); };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm sm:p-8"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} Case Study`}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border shadow-2xl ${
              isLight
                ? "border-blue-200 bg-[#f8fbff] text-slate-900"
                : "border-white/10 bg-[#0b1322] text-slate-100"
            }`}
          >
            {/* Sticky Header */}
            <div
              className={`sticky top-0 z-10 flex items-center justify-between border-b px-6 py-4 backdrop-blur-md ${
                isLight
                  ? "border-blue-100 bg-[#f8fbff]/90"
                  : "border-white/10 bg-[#0b1322]/90"
              }`}
            >
              <div>
                <span
                  className={`font-mono text-xs uppercase tracking-wider ${
                    isLight ? "text-indigo-600" : "text-blue-400"
                  }`}
                >
                  {project.category} • {project.year}
                </span>
                <h3
                  className={`font-display text-xl font-bold ${
                    isLight ? "text-slate-950" : "text-white"
                  }`}
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className={`rounded-xl border p-2 transition-colors ${
                  isLight
                    ? "border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                    : "border-white/10 text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-8 p-6 sm:p-8">
              {/* Thumbnail */}
              <div
                className={`overflow-hidden rounded-2xl border bg-slate-950 shadow-sm ${
                  isLight ? "border-blue-200/80" : "border-white/10"
                }`}
              >
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="h-60 w-full object-cover sm:h-72"
                />
              </div>

              {/* Direct Website Link */}
              {project.liveUrl && (
                <div>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition-colors hover:bg-indigo-700"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Kunjungi Website
                  </a>
                </div>
              )}

              {/* Overview */}
              <div className="space-y-2">
                <h4
                  className={`flex items-center gap-2 font-display text-base font-bold ${
                    isLight ? "text-slate-900" : "text-white"
                  }`}
                >
                  <Layers className="h-4 w-4 text-indigo-500" />
                  Overview
                </h4>
                <p
                  className={`text-sm leading-relaxed sm:text-base ${
                    isLight ? "text-slate-600" : "text-slate-300"
                  }`}
                >
                  {project.overview}
                </p>
              </div>

              {/* Problem Statement */}
              <div
                className={`space-y-2 rounded-2xl border p-5 ${
                  isLight
                    ? "border-amber-200 bg-amber-50/70"
                    : "border-amber-500/25 bg-amber-500/10"
                }`}
              >
                <h4
                  className={`flex items-center gap-2 font-display text-base font-bold ${
                    isLight ? "text-amber-950" : "text-amber-200"
                  }`}
                >
                  <AlertCircle className="h-4 w-4 text-amber-500" />
                  Problem Statement
                </h4>
                <p
                  className={`text-sm leading-relaxed ${
                    isLight ? "text-amber-900/90" : "text-amber-100/85"
                  }`}
                >
                  {project.problemStatement}
                </p>
              </div>

              {/* System Architecture & Tech Stack */}
              <div className="space-y-3">
                <h4
                  className={`flex items-center gap-2 font-display text-base font-bold ${
                    isLight ? "text-slate-900" : "text-white"
                  }`}
                >
                  <Cpu className="h-4 w-4 text-cyan-500" />
                  System Architecture &amp; Tech Stack
                </h4>
                <p
                  className={`text-sm leading-relaxed ${
                    isLight ? "text-slate-600" : "text-slate-300"
                  }`}
                >
                  {project.architecture}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-lg border px-3 py-1 font-mono text-xs font-medium ${
                        isLight
                          ? "border-slate-200 bg-slate-100 text-slate-700"
                          : "border-white/10 bg-white/5 text-slate-200"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Features */}
              <div className="space-y-3">
                <h4
                  className={`flex items-center gap-2 font-display text-base font-bold ${
                    isLight ? "text-slate-900" : "text-white"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  Key Features
                </h4>
                <ul className="space-y-2.5">
                  {project.keyFeatures.map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                        isLight
                          ? "border-slate-100 bg-slate-50 text-slate-700"
                          : "border-white/10 bg-white/5 text-slate-200"
                      }`}
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
