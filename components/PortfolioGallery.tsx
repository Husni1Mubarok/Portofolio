"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Code2,
  Sparkles,
} from "lucide-react";
import {
  AWARDS,
  CERTIFICATES,
  PROJECTS,
  type ProjectItem,
  type CertificateItem,
  type AwardItem,
} from "@/data/portfolio";
import CaseStudyModal from "./CaseStudyModal";
import TechTunnelTransition from "./TechTunnelTransition";
import CertificateModal from "./CertificateModal";
import AwardModal from "./AwardModal";

const categories = [
  { id: "projects", label: "Projects", icon: Code2 },
  { id: "certificates", label: "Certificates", icon: BadgeCheck },
] as const;

type CategoryId = (typeof categories)[number]["id"];

function latestYear(value: string) {
  return Math.max(0, ...(value.match(/\b\d{4}\b/g) ?? []).map(Number));
}

// Preserve the existing order for entries from the same year.
const sortedProjects = [...PROJECTS].sort(
  (a, b) => latestYear(b.year) - latestYear(a.year)
);
const sortedCertificates = [...CERTIFICATES].sort(
  (a, b) => latestYear(b.date) - latestYear(a.date)
);
const sortedAwards = [...AWARDS].sort(
  (a, b) => latestYear(b.date) - latestYear(a.date)
);

export default function PortfolioGallery({
  isLight = false,
}: {
  isLight?: boolean;
}) {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab");
  const validTab: CategoryId =
    initialTab === "certificates" ? "certificates" : "projects";
  const [active, setActive] = useState<CategoryId>(validTab);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [selectedAward, setSelectedAward] = useState<AwardItem | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateItem | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setPortalRoot(document.body);
  }, []);

  useEffect(() => {
    setActive(validTab);
  }, [validTab]);

  function updateEdges() {
    const rail = track.current;
    if (!rail) return;
    setEdges({
      start: rail.scrollLeft <= 1,
      end: rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 1,
    });
  }

  function setTrack(node: HTMLDivElement | null) {
    track.current = node;
    if (!node) return;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(node);
    return () => observer.disconnect();
  }

  function changeCategory(category: CategoryId) {
    if (category !== active) {
      track.current?.scrollTo({ left: 0, behavior: "instant" });
      setActive(category);
    }
  }

  function moveGallery(direction: number) {
    const rail = track.current;
    const card = rail?.firstElementChild;
    if (!rail || !card) return;
    const gap = parseFloat(getComputedStyle(rail).columnGap || "20");
    rail.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="portfolio-room-title mx-auto max-w-6xl px-6 pb-28 pt-24 sm:px-10 sm:pt-28"
    >
      {/* Back to Home Room */}
      <div className="mb-6 flex items-center justify-between">
        <Link href="/#showcase"
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold shadow-sm backdrop-blur transition ${
            isLight
              ? "border-blue-200/80 bg-white/85 text-slate-700 hover:border-blue-400 hover:text-blue-600"
              : "border-white/15 bg-[#0e1929]/85 text-slate-200 hover:border-blue-400/50 hover:text-blue-300"
          }`}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>`r`n        </Link>
      </div>

      <h1 className="text-center font-display text-[clamp(3rem,9vw,6.8rem)] font-bold leading-none tracking-[-0.07em]">
        Portfolio
      </h1>

      {/* Wide 2-Column Segmented Category Switcher */}
      <div
        className={`mx-auto mb-10 mt-7 grid max-w-xl grid-cols-2 gap-1.5 rounded-2xl border p-1.5 shadow-md backdrop-blur-md ${
          isLight
            ? "border-blue-200/80 bg-white/85"
            : "border-white/12 bg-[#0e1929]/90"
        }`}
        aria-label="Portfolio categories"
      >
        {categories.map(({ id, label, icon: Icon }) => {
          const isSelected = active === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => changeCategory(id)}
              className={`relative isolate flex flex-col items-center justify-center gap-1 rounded-xl py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                isSelected
                  ? "text-white"
                  : isLight
                    ? "text-slate-600 hover:text-slate-950"
                    : "text-slate-400 hover:text-white"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId={reduceMotion ? undefined : "gallery-tab-pill"}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md shadow-blue-600/25"
                />
              )}
              <Icon aria-hidden="true" size={16} />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Snap-Scroll Carousel Rail */}
      <div
        aria-label={categories.find((category) => category.id === active)?.label}
        className="relative"
      >
        <div
          key={active}
          ref={setTrack}
          onScroll={updateEdges}
          className="portfolio-rail grid snap-x snap-mandatory auto-cols-[88%] grid-flow-col gap-5 overflow-x-auto px-1 pb-4 pt-1 sm:auto-cols-[48%] lg:auto-cols-[32%]"
        >
          {active === "projects" &&
            sortedProjects.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedProject(item)}
                className="gallery-card group flex flex-col justify-between p-2.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
              >
                <div>
                  <div className="relative overflow-hidden rounded-xl bg-slate-950">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      loading="lazy"
                      className="gallery-image transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    {item.featured && (
                      <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-blue-600 px-2.5 py-0.5 text-[11px] font-semibold text-white shadow">
                        <Sparkles className="h-3 w-3" />
                        Featured
                      </span>
                    )}
                  </div>
                  <div className="px-2 pt-3 pb-2">
                    <p className="font-mono text-[11px] text-slate-500">
                      {item.category} · {item.year}
                    </p>
                    <h2 className="mt-1 font-display text-lg font-bold group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-600 sm:text-sm">
                      {item.tagline}
                    </p>
                  </div>
                </div>
                <div
                  className={`mt-1 flex items-center justify-between border-t px-2 pt-2.5 pb-1 text-xs font-semibold ${
                    isLight
                      ? "border-blue-100 text-blue-600"
                      : "border-white/10 text-blue-400"
                  }`}
                >
                  <span>Read Case Study</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </button>
            ))}

          {active === "certificates" &&
            sortedCertificates.map((item) => (
              <article
                key={item.id}
                role="button"
                tabIndex={0}
                aria-label={`Lihat detail ${item.title}`}
                onClick={() => setSelectedCertificate(item)}
                onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setSelectedCertificate(item); } }}
                className="gallery-card flex cursor-pointer flex-col justify-between p-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"
              >
                <div>
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="gallery-image rounded-xl"
                    style={{ objectFit: "contain" }}
                  />
                  <div className="px-2 pt-3 pb-2">
                    <p className="font-mono text-[11px] text-slate-500">
                      {item.issuer} · {item.date}
                    </p>
                    <h2 className="mt-1 font-display text-lg font-bold">
                      {item.title}
                    </h2>
                    {item.description && (
                      <p className="mt-2 text-xs text-slate-600 sm:text-sm">
                        {item.description}
                      </p>
                    )}
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className={`rounded-md px-2 py-0.5 font-mono text-[11px] ${
                            isLight
                              ? "bg-cyan-50 text-cyan-800"
                              : "bg-cyan-500/15 text-cyan-300"
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div
                  className={`border-t px-2 pt-2.5 pb-1 ${
                    isLight ? "border-blue-100" : "border-white/10"
                  }`}
                >
                  <a
                    onClick={(event) => event.stopPropagation()}
                    href={item.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold hover:underline ${
                      isLight ? "text-blue-600" : "text-blue-400"
                    }`}
                  >
                    {item.verifyUrl.endsWith(".pdf")
                      ? "View Certificate (PDF)"
                      : item.verifyUrl.endsWith(".png")
                        ? "View Certificate (PNG)"
                        : "Verify Credential"}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
        </div>

        {!edges.start && (
          <button
            type="button"
            aria-label="Previous item"
            onClick={() => moveGallery(-1)}
            className="absolute -left-2 top-1/2 z-20 hidden -translate-y-1/2 place-items-center rounded-full bg-blue-600 p-2.5 text-white shadow-lg transition hover:scale-105 hover:bg-blue-700 sm:grid"
          >
            <ChevronLeft size={18} />
          </button>
        )}
        {!edges.end && (
          <button
            type="button"
            aria-label="Next item"
            onClick={() => moveGallery(1)}
            className="absolute -right-2 top-1/2 z-20 hidden -translate-y-1/2 place-items-center rounded-full bg-blue-600 p-2.5 text-white shadow-lg transition hover:scale-105 hover:bg-blue-700 sm:grid"
          >
            <ChevronRight size={18} />
          </button>
        )}
      </div>

      {portalRoot && createPortal(
        <>
      <AwardModal award={selectedAward} isLight={isLight} onClose={() => setSelectedAward(null)} />
      <CertificateModal certificate={selectedCertificate} isLight={isLight} onClose={() => setSelectedCertificate(null)} />
      <CaseStudyModal
        project={selectedProject}
        isLight={isLight}
        onClose={() => setSelectedProject(null)}
      />
        </>,
        portalRoot
      )}
    </motion.div>
  );
}
