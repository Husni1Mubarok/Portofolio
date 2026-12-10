"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Blocks,
  Code2,
  Coins,
  Cpu,
  Database,
  Globe,
  Network,
  Server,
  Terminal,
} from "lucide-react";

interface TechTunnelTransitionProps {
  active: boolean;
  label?: string;
  onComplete: () => void;
}

const TUNNEL_ITEMS = [
  { text: "∑", x: -46, y: -38, color: "#38bdf8", delay: 0.0, kind: "math" },
  { text: "₿", x: 48, y: -32, color: "#f59e0b", delay: 0.04, kind: "coin" },
  { text: "</>", x: -52, y: 24, color: "#818cf8", delay: 0.02, kind: "it" },
  { text: "Ξ ETH", x: 44, y: 34, color: "#a855f7", delay: 0.07, kind: "coin" },
  { text: "π", x: -24, y: -48, color: "#22d3ee", delay: 0.1, kind: "math" },
  { text: "WEB3", x: 26, y: -46, color: "#c084fc", delay: 0.05, kind: "web3" },
  { text: "∫ dx", x: 54, y: 4, color: "#60a5fa", delay: 0.08, kind: "math" },
  { text: "◎ SOL", x: -50, y: -6, color: "#10b981", delay: 0.12, kind: "coin" },
  { text: "DeFi", x: -28, y: 46, color: "#34d399", delay: 0.06, kind: "web3" },
  { text: "∞", x: 28, y: 48, color: "#38bdf8", delay: 0.14, kind: "math" },
  { text: "SQL", x: -12, y: -30, color: "#38bdf8", delay: 0.16, kind: "it" },
  { text: "NFT", x: 14, y: 28, color: "#f472b6", delay: 0.18, kind: "web3" },
  { text: "Δx", x: -38, y: 42, color: "#22d3ee", delay: 0.2, kind: "math" },
  { text: "API", x: 38, y: -40, color: "#60a5fa", delay: 0.22, kind: "it" },
] as const;

const TUNNEL_ICONS = [
  { Icon: Code2, x: -20, y: -22, color: "#60a5fa", delay: 0.02 },
  { Icon: Database, x: 22, y: -20, color: "#34d399", delay: 0.07 },
  { Icon: Cpu, x: -22, y: 22, color: "#a78bfa", delay: 0.09 },
  { Icon: Terminal, x: 20, y: 24, color: "#22d3ee", delay: 0.04 },
  { Icon: Blocks, x: -36, y: 10, color: "#c084fc", delay: 0.13 },
  { Icon: Coins, x: 36, y: -12, color: "#f59e0b", delay: 0.15 },
  { Icon: Network, x: -10, y: 34, color: "#38bdf8", delay: 0.17 },
  { Icon: Server, x: 12, y: -34, color: "#818cf8", delay: 0.19 },
  { Icon: Globe, x: 0, y: -44, color: "#22d3ee", delay: 0.21 },
] as const;

export default function TechTunnelTransition({
  active,
  label = "Entering Archive",
  onComplete,
}: TechTunnelTransitionProps) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(onComplete, reduceMotion ? 120 : 840);
    return () => clearTimeout(timer);
  }, [active, onComplete, reduceMotion]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          role="status"
          aria-label={label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[260] flex items-center justify-center overflow-hidden bg-[#040812] select-none"
          style={{ perspective: "720px" }}
        >
          {/* Vanishing point core glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-72 w-72 rounded-full bg-cyan-500/20 blur-[85px]"
          />

          {/* Radial tunnel perspective lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "repeating-conic-gradient(from 0deg at 50% 50%, rgba(56,189,248,0.22) 0deg 1deg, transparent 1deg 15deg)",
            }}
          />

          {/* 3D Corridor Frames zooming toward viewer */}
          {[0, 1, 2, 3, 4, 5].map((frame) => (
            <motion.div
              key={frame}
              aria-hidden="true"
              initial={{ scale: 0.08, opacity: 0 }}
              animate={{
                scale: [0.08, 3.4],
                opacity: [0, 0.75, 0],
              }}
              transition={{
                duration: 0.82,
                delay: frame * 0.11,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pointer-events-none absolute h-56 w-72 rounded-[2.2rem] border border-cyan-400/35 shadow-[0_0_24px_rgba(56,189,248,0.22)]"
            />
          ))}

          {/* Math, Web3 & Crypto Coin Nodes flying out of the tunnel */}
          {TUNNEL_ITEMS.map((node) => (
            <motion.div
              key={node.text}
              aria-hidden="true"
              initial={{ scale: 0.08, opacity: 0, x: 0, y: 0 }}
              animate={{
                scale: [0.08, 1.75],
                opacity: [0, 1, 1, 0],
                x: `${node.x}vw`,
                y: `${node.y}vh`,
              }}
              transition={{
                duration: 0.78,
                delay: node.delay,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                borderColor: `${node.color}70`,
                color: node.color,
                boxShadow: `0 0 20px ${node.color}45`,
              }}
              className={`pointer-events-none absolute flex items-center justify-center border bg-[#071122]/90 font-mono font-bold backdrop-blur-sm ${
                node.kind === "coin"
                  ? "rounded-full px-3.5 py-2 text-sm"
                  : "rounded-xl px-3 py-1.5 text-xs tracking-wider"
              }`}
            >
              {node.text}
            </motion.div>
          ))}

          {/* IT / Sistem Informasi & Web3 Icons flying out of the tunnel */}
          {TUNNEL_ICONS.map(({ Icon, x, y, color, delay }, idx) => (
            <motion.div
              key={idx}
              aria-hidden="true"
              initial={{ scale: 0.08, opacity: 0, x: 0, y: 0 }}
              animate={{
                scale: [0.08, 1.85],
                opacity: [0, 1, 1, 0],
                x: `${x}vw`,
                y: `${y}vh`,
              }}
              transition={{
                duration: 0.78,
                delay,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                borderColor: `${color}66`,
                color,
                boxShadow: `0 0 18px ${color}40`,
              }}
              className="pointer-events-none absolute flex h-11 w-11 items-center justify-center rounded-2xl border bg-[#071122]/90"
            >
              <Icon size={20} />
            </motion.div>
          ))}

          {/* Center label */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 rounded-full border border-cyan-400/35 bg-[#040812]/90 px-5 py-2 font-mono text-xs uppercase tracking-[0.22em] text-cyan-200 shadow-lg backdrop-blur-md"
          >
            {label}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
