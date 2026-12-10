"use client";

import type { CSSProperties } from "react";
import { Binary, Blocks, Braces, ChartNoAxesCombined, Code2, Cpu, Database, Network } from "lucide-react";

interface TopographicBgProps {
  isLight: boolean;
}

const symbols = [
  { icon: Code2, x: 5, y: 12 },
  { text: "♞", x: 19, y: 7 },
  { icon: Cpu, x: 80, y: 10 },
  { text: "₿", x: 93, y: 24, coin: true },
  { icon: Database, x: 9, y: 43 },
  { text: "∑", x: 88, y: 48 },
  { icon: Network, x: 4, y: 76 },
  { text: "{ }", x: 22, y: 88 },
  { text: "Ξ", x: 76, y: 83, coin: true },
  { icon: ChartNoAxesCombined, x: 95, y: 73 },
  { icon: Blocks, x: 53, y: 94 },
  { text: "AI", x: 47, y: 5 },
  { icon: Binary, x: 31, y: 24 },
  { text: "∫", x: 68, y: 29 },
  { text: "NFT", x: 15, y: 62 },
  { icon: Braces, x: 83, y: 65 },
  { text: "f(x)", x: 38, y: 72 },
  { text: "01", x: 61, y: 61 },
  { text: "∞", x: 35, y: 47 },
  { text: "SQL", x: 65, y: 90 },
  { text: "√x", x: 7, y: 27 },
  { text: "∂", x: 92, y: 9 },
  { text: "∑", x: 45, y: 36 },
  { text: "[a b]\n[c d]", x: 72, y: 50 },
  { text: "π", x: 26, y: 57 },
  { text: "∫", x: 56, y: 18 },
  { text: "Δ", x: 86, y: 91 },
  { text: "θ", x: 11, y: 91 },
  { text: "x²", x: 40, y: 91 },
  { text: "∇", x: 58, y: 40 },
  { text: "∞", x: 79, y: 36 },
  { text: "λ", x: 20, y: 36 },
  { text: "≠", x: 47, y: 59 },
  { text: "∏", x: 96, y: 58 },
  { text: "{x,y}", x: 30, y: 81 },
  { text: "log", x: 66, y: 75 },
  { icon: Cpu, x: 36, y: 11 },
  { icon: Network, x: 60, y: 7 },
  { icon: Database, x: 3, y: 57 },
  { icon: Code2, x: 90, y: 37 },
  { text: "₿", x: 52, y: 80, coin: true },
  { text: "Ξ", x: 25, y: 15, coin: true },
  { text: "AI", x: 74, y: 69 },
  { icon: Blocks, x: 17, y: 75 },
  { text: "♜", x: 12, y: 18 },
  { text: "♟", x: 82, y: 21 },
  { text: "♛", x: 7, y: 69 },
  { text: "♞", x: 62, y: 54 },
  { text: "♝", x: 91, y: 78 },
  { text: "♔", x: 34, y: 67 },
  { text: "₿", x: 72, y: 14, coin: true },
  { text: "Ξ", x: 16, y: 51, coin: true },
  { text: "◎", x: 85, y: 57, coin: true },
  { text: "₳", x: 42, y: 29, coin: true },
  { text: "∇²", x: 55, y: 29 },
  { text: "∈", x: 29, y: 43 },
  { text: "lim", x: 72, y: 92 },
  { text: "P(A)", x: 3, y: 35 },
  { text: "API", x: 92, y: 43 },
  { text: "</>", x: 47, y: 86 },
];

/** Floating technology and mathematics symbols shared by the home and gallery backgrounds. */
export default function TopographicBg({ isLight }: TopographicBgProps) {
  return (
    <div
      aria-hidden="true"
      className="tech-background pointer-events-none fixed inset-0 z-0 select-none overflow-hidden"
      style={{ color: isLight ? "#2563eb" : "#7db9e8" }}
    >
      {symbols.map((symbol, index) => {
        const Icon = symbol.icon;
        return (
          <span
            key={index}
            className={`tech-symbol ${index >= 32 ? "tech-symbol-extra" : ""} ${"coin" in symbol && symbol.coin ? "tech-coin" : ""}`}
            style={{
              left: `${symbol.x}%`,
              top: `${symbol.y}%`,
              fontSize: `${14 + (index % 3) * 2}px`,
              opacity: isLight ? 0.16 + (index % 3) * 0.025 : 0.20 + (index % 3) * 0.035,
              animationDuration: `${18 + (index % 6) * 3}s`,
              animationDelay: `${-index * 3.7}s`,
              "--drift-x": `${(index % 2 === 0 ? 1 : -1) * (50 + (index % 4) * 14)}px`,
              "--drift-y": `${-75 - (index % 4) * 20}px`,
              "--tilt": `${index % 2 === 0 ? 16 : -16}deg`,
            } as CSSProperties}
          >
            {Icon ? <Icon size={18 + (index % 3) * 2} strokeWidth={1.25} /> : symbol.text}
          </span>
        );
      })}
      <style jsx>{`
        .tech-background {
          transition: color 600ms ease;
        }
        .tech-symbol {
          position: absolute;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-weight: 400;
          line-height: 1.15;
          white-space: pre;
          animation: tech-drift 30s ease-in-out infinite;
          transition: opacity 600ms ease;
        }
        .tech-coin {
          width: 27px;
          height: 27px;
          border: 1px solid currentColor;
          border-radius: 50%;
          font-size: 16px !important;
        }
        @keyframes tech-drift {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
          25% { transform: translate3d(calc(var(--drift-x) * -0.35), calc(var(--drift-y) * 0.45), 0) rotate(calc(var(--tilt) * -0.5)); }
          50% { transform: translate3d(var(--drift-x), var(--drift-y), 0) rotate(var(--tilt)); }
        }
        @media (max-width: 640px) {
          .tech-symbol-extra { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .tech-symbol { animation: none; transition: none; }
          .tech-background { transition: none; }
        }
      `}</style>
    </div>
  );
}
