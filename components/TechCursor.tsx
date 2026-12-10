"use client";

import { useEffect, useRef } from "react";

export default function TechCursor() {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;
    const element = cursor.current;
    if (!element) return;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      element.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      element.classList.add("is-visible");
      element.classList.toggle("is-interactive", event.target instanceof Element && Boolean(event.target.closest("a, button, [role='button']")));
    };
    const onLeave = () => element.classList.remove("is-visible");
    const onDown = () => element.classList.add("is-pressed");
    const onUp = () => element.classList.remove("is-pressed");
    document.documentElement.classList.add("has-tech-cursor");
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      document.documentElement.classList.remove("has-tech-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return <div ref={cursor} className="tech-cursor" aria-hidden="true">
    <span className="tech-cursor-trail" />
    <span className="tech-cursor-ring" />
    <span className="tech-cursor-core" />
  </div>;
}
