"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

function BouncingDots() {
  return (
    <div className="flex items-end gap-[6px]" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="block h-[7px] w-[7px] rounded-full bg-blue-400"
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 0.65,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.15,
          }}
        />
      ))}
    </div>
  );
}

function SimpleRobotMascot({ blink, antPulse }: { blink: boolean; antPulse: boolean }) {
  return (
    <div className="relative flex flex-col items-center">
      {/* Simple vertical cyan antenna */}
      <motion.span
        animate={{ opacity: antPulse ? 1 : 0.45 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="mb-[-2px] h-5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.9)]"
      />

      {/* Rounded-square head (matching dock mascot style) */}
      <div className="relative flex h-[72px] w-[86px] items-center justify-center rounded-[1.6rem] bg-gradient-to-br from-[#3B82F6] to-[#6366F1] shadow-[0_0_32px_rgba(99,102,241,0.45)] ring-2 ring-white/55">
        {/* Two simple white oval eyes */}
        <div className="flex items-center gap-3.5">
          <span
            className="block h-4 w-2.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)] transition-transform duration-100"
            style={{ transform: blink ? "scaleY(0.15)" : "scaleY(1)" }}
          />
          <span
            className="block h-4 w-2.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)] transition-transform duration-100"
            style={{ transform: blink ? "scaleY(0.15)" : "scaleY(1)" }}
          />
        </div>
      </div>
    </div>
  );
}

export default function RobotPreloader() {
  const [loading, setLoading] = useState(true);
  const [gone, setGone] = useState(false);
  const [blink, setBlink] = useState(false);
  const [antPulse, setAntPulse] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const dismissDelay = reduceMotion ? 350 : 1600;
    const t1 = setTimeout(() => setLoading(false), dismissDelay);
    const t2 = setTimeout(() => setGone(true), dismissDelay + 700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion || !loading) return;
    let openTimer: ReturnType<typeof setTimeout> | null = null;
    let nextTimer: ReturnType<typeof setTimeout> | null = null;

    const doBlink = () => {
      setBlink(true);
      openTimer = setTimeout(() => setBlink(false), 120);
      nextTimer = setTimeout(doBlink, 1300 + Math.random() * 1600);
    };

    nextTimer = setTimeout(doBlink, 650);
    return () => {
      if (openTimer) clearTimeout(openTimer);
      if (nextTimer) clearTimeout(nextTimer);
    };
  }, [reduceMotion, loading]);

  useEffect(() => {
    if (reduceMotion || !loading) return;
    const interval = setInterval(() => setAntPulse((v) => !v), 750);
    return () => clearInterval(interval);
  }, [reduceMotion, loading]);

  if (gone) return null;

  return (
    <AnimatePresence onExitComplete={() => setGone(true)}>
      {loading && (
        <motion.div
          role="status"
          aria-label="Loading — Husni Portfolio"
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center overflow-hidden select-none"
          style={{ background: "#070B14" }}
        >
          {/* Radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 55% 45% at 50% 50%, rgba(99,102,241,0.16) 0%, rgba(59,130,246,0.08) 45%, transparent 72%)",
            }}
          />

          {/* Floating + cute head tilt */}
          <div className="relative flex flex-col items-center">
            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : {
                      y: [0, -12, 0, -12, 0, -12, 0],
                      rotate: [0, 0, -6, 0, 6, 0, 0],
                    }
              }
              transition={{
                duration: 4.4,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.2, 0.35, 0.5, 0.65, 0.8, 1],
              }}
            >
              <SimpleRobotMascot blink={blink} antPulse={antPulse} />
            </motion.div>

            {/* Soft oval shadow */}
            <motion.div
              aria-hidden="true"
              animate={
                reduceMotion
                  ? undefined
                  : {
                      scaleX: [1, 0.72, 1, 0.72, 1, 0.72, 1],
                      opacity: [0.45, 0.2, 0.45, 0.2, 0.45, 0.2, 0.45],
                    }
              }
              transition={{
                duration: 4.4,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.2, 0.35, 0.5, 0.65, 0.8, 1],
              }}
              className="mt-4 h-2.5 w-20 rounded-full"
              style={{
                background:
                  "radial-gradient(ellipse, rgba(99,102,241,0.55) 0%, transparent 80%)",
                filter: "blur(4px)",
              }}
            />
          </div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.45, ease: "easeOut" }}
            className="mt-8 font-sans text-[20px] font-extrabold uppercase tracking-[0.22em] text-white"
            style={{
              background: "linear-gradient(90deg,#ffffff 30%,#93c5fd 70%,#818cf8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Husni Portfolio
          </motion.h1>

          {/* Bouncing dots */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.35 }}
            className="mt-4"
          >
            {reduceMotion ? (
              <span className="text-xs uppercase tracking-widest text-blue-400">
                Loading…
              </span>
            ) : (
              <BouncingDots />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
