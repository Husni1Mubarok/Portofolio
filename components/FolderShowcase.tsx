"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { MoreHorizontal } from "lucide-react";
import { CERTIFICATES, PROJECTS } from "@/data/portfolio";

const categories = [
  {
    id: "projects",
    label: "Projects",
    items: PROJECTS,
    images: PROJECTS.map((item) => item.thumbnail),
  },
  {
    id: "certificates",
    label: "Certificates",
    items: CERTIFICATES,
    images: CERTIFICATES.map((item) => item.image),
  },
] as const;

export default function FolderShowcase() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="showcase" aria-label="Portfolio Folders" className="py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto mb-10 max-w-5xl px-8 text-center"
      >
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-blue-400">
          03 / Interactive Archive
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Explore My Portfolio
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Click any folder to enter the gallery room
        </p>
      </motion.div>

      {/* Dark-Mode 3D Glassmorphic Folder Tabs */}
      <div className="mx-auto grid max-w-3xl grid-cols-1 gap-10 px-8 pb-16 pt-4 sm:grid-cols-2 sm:gap-8 lg:gap-12">
        {categories.map(({ id, label, items, images }, folderIndex) => (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: folderIndex * 0.1, ease: "easeOut" }}
          >
            <Link
              href={`/portfolio?tab=${id}`}
              className="block w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
            >
            <motion.div
              initial={false}
              whileHover={reduceMotion ? undefined : "open"}
              whileFocus={reduceMotion ? undefined : "open"}
              className="showcase-folder relative isolate mx-auto mt-6 block w-full max-w-[19.5rem] cursor-pointer text-left text-white"
            >
              {/* Back Glass Plate with Top-Right Tab */}
              <span
                aria-hidden="true"
                className="glass-folder-back absolute inset-x-0 bottom-0 top-1 rounded-3xl border border-white/15"
              />

              {/* Peeking Preview Cards Inside Folder */}
              {images.slice(0, 3).map((image, index) => (
                <motion.img
                  key={image + index}
                  src={image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  variants={{
                    open: {
                      y: -28 - index * 6,
                      rotate: index === 0 ? -7 : index === 1 ? 2 : 7,
                      scale: 1.02,
                    },
                  }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className="pointer-events-none absolute left-[10%] top-4 h-24 w-[80%] rounded-xl border border-white/30 bg-slate-900 object-cover shadow-xl"
                  style={{
                    rotate: index === 0 ? -3 : index === 1 ? 0 : 3,
                    zIndex: index + 1,
                  }}
                />
              ))}

              {/* Front Translucent Glass Flap */}
              <motion.span
                variants={{ open: { rotateX: -18, y: 3 } }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="glass-folder-front relative z-10 mt-12 flex min-h-32 origin-bottom items-end justify-between rounded-3xl border border-white/15 p-5 shadow-2xl transition-colors hover:border-white/30"
              >
                <span>
                  <span className="block font-display text-3xl font-bold leading-none tabular-nums text-white">
                    {items.length}
                  </span>
                  <span className="mt-1.5 block text-sm font-medium text-slate-200">
                    {label}
                  </span>
                </span>

                <span className="grid size-10 place-items-center rounded-xl border border-white/15 bg-white/10 text-white/90 backdrop-blur-md">
                  <MoreHorizontal size={18} aria-hidden="true" />
                </span>
              </motion.span>
            </motion.div>
          </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
