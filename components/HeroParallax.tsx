"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function HeroParallax() {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const landscapeY = useTransform(scrollYProgress, [0, 1], ["0%", "27%"]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  const greetingWords = PROFILE.greeting.split(" ");

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-[#07101b] text-white"
    >
      {/* Layer 1: Atmospheric Background Video Parallax */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-20 overflow-hidden bg-[#07101b]"
        style={reduceMotion ? undefined : { y: landscapeY }}
      >
        <video
          className="h-full w-full object-cover object-[78%_center] md:object-center"
          src="/videos/Portofolio-10s-FHD-60fps.mp4"
          poster="/images/mountain-overlook.webp"
          autoPlay={!reduceMotion}
          loop
          muted
          playsInline
          preload="metadata"
        />
      </motion.div>

      {/* Layer 2: Cinematic Gradient Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,10,18,0.48)_0%,rgba(4,10,18,0.12)_35%,rgba(4,10,18,0.35)_60%,#070e19_100%)]"
      />

      {/* Foreground Editorial Content */}
      <motion.div
        className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 pb-20 pt-36 sm:px-10 sm:pb-24 lg:flex-row lg:items-end lg:justify-between"
        style={reduceMotion ? undefined : { y: titleY, opacity }}
      >
        <div className="max-w-3xl">
          <motion.a
            href="https://www.google.com/maps/search/?api=1&query=Romokalisari%2C+Benowo%2C+Surabaya"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Buka Romokalisari, Benowo, Surabaya di Google Maps"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/45 px-3.5 py-1.5 text-xs font-mono uppercase tracking-[0.18em] text-sky-200 backdrop-blur-md transition-colors hover:border-cyan-300/60 hover:text-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
          >
            <MapPin className="h-3.5 w-3.5 text-cyan-300" />
            <span>{PROFILE.location}</span>
          </motion.a>

          {/* Staggered Kinetic Subtitle */}
          <p className="mb-2 flex flex-wrap gap-x-2 font-mono text-xs uppercase tracking-[0.22em] text-blue-300/90 sm:text-sm">
            {greetingWords.map((word, idx) => (
              <motion.span
                key={word + idx}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 + idx * 0.06 }}
              >
                {word}
              </motion.span>
            ))}
          </p>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(3.1rem,8.4vw,7.6rem)] font-bold leading-[0.88] tracking-[-0.065em] text-white drop-shadow-2xl"
          >
            {PROFILE.name}
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-5 max-w-xl text-base text-slate-200 sm:text-lg"
          >
            {PROFILE.role}
          </motion.p>
        </div>

      </motion.div>
    </section>
  );
}
