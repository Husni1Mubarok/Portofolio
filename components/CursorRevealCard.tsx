"use client";

import { useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { Aperture } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

/**
 * Interactive Cursor-Reveal Portrait Card.
 * Supports both spring-physics radial cursor tracking on desktop hover
 * and click/tap toggling for mobile and keyboard users.
 */
export default function CursorRevealCard() {
  const [revealed, setRevealed] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, { stiffness: 300, damping: 32 });
  const y = useSpring(mouseY, { stiffness: 300, damping: 32 });
  const radius = useSpring(0, { stiffness: 280, damping: 28 });
  const mask = useMotionTemplate`radial-gradient(${radius}px circle at ${x}px ${y}px, black 65%, transparent 100%)`;
  const inverseMask = useMotionTemplate`radial-gradient(${radius}px circle at ${x}px ${y}px, transparent 55%, black 90%)`;

  function moveReveal(event: React.PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - bounds.left);
    mouseY.set(event.clientY - bounds.top);
    radius.set(122);
  }

  return (
    <button
      type="button"
      aria-label="Reveal alternate profile illustration"
      aria-pressed={revealed}
      onClick={() => setRevealed((visible) => !visible)}
      onPointerMove={moveReveal}
      onPointerLeave={() => radius.set(0)}
      className="group relative block w-full overflow-hidden rounded-[1.8rem] bg-transparent text-left shadow-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
    >
      <motion.img
        src={PROFILE.formalPortrait}
        alt={`${PROFILE.name} formal portrait`}
        style={revealed ? undefined : { WebkitMaskImage: inverseMask, maskImage: inverseMask }}
        className={`block h-auto w-full object-contain object-bottom transition-opacity duration-200 ${
          revealed ? "opacity-0" : "opacity-100"
        }`}
      />
      <motion.img
        src={PROFILE.creativePortrait}
        alt="Nikola Tesla alter-ego portrait"
        style={revealed ? undefined : { WebkitMaskImage: mask, maskImage: mask }}
        className="pointer-events-none absolute inset-0 h-full w-full origin-bottom scale-[1.18] object-contain object-bottom"
      />
      <span className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-slate-950/80 px-3 py-2.5 text-xs font-medium text-white backdrop-blur sm:text-sm">
        <Aperture size={15} aria-hidden="true" className="text-blue-300" />
        {revealed ? "Show formal portrait" : "Hover or tap to reveal my inspiration"}
      </span>
    </button>
  );
}
