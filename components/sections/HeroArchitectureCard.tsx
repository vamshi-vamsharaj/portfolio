"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Layers, Terminal, CheckCircle2, MapPin } from "lucide-react";
import { HERO_MODE_PREVIEWS, PROFILE } from "@/data/portfolio";

type Mode = "ai" | "fullstack";

export function HeroArchitectureCard() {
  const [mode, setMode] = useState<Mode>("ai");
  const current = HERO_MODE_PREVIEWS[mode];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      className="relative"
    >
      {/* Subtle aura behind card */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[32px] bg-[radial-gradient(circle_at_top_right,rgba(79,70,229,0.12),transparent_60%)] pointer-events-none"
      />

      <div
        data-cursor-hover
        className="relative rounded-2xl border border-black/[0.08] bg-surface shadow-[0_24px_70px_rgba(9,9,11,0.08),0_4px_16px_rgba(9,9,11,0.04)] overflow-hidden"
      >
        {/* Top window bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-black/[0.06] bg-bg2/60">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-black/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-black/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-black/15" />
            </div>
            <span className="font-mono text-[11px] text-text-3">
              vamshi.dev — architecture
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald bg-emerald/10 border border-emerald/20 px-2.5 py-0.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald animate-[blink_2s_ease-in-out_infinite]" />
            Production Ready
          </div>
        </div>

        {/* Profile & Mode Switcher */}
        <div className="p-6">
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-black/[0.06]">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo to-violet flex items-center justify-center font-serif text-[19px] text-white shrink-0 shadow-[0_4px_14px_rgba(79,70,229,0.28)]">
                {PROFILE.initials}
              </div>
              <div>
                <div className="text-[15px] font-semibold text-text-1 leading-tight">
                  {PROFILE.name}
                </div>
                <div className="flex items-center gap-1.5 text-[12.5px] text-text-3 mt-0.5">
                  <MapPin className="w-3 h-3 text-text-3" />
                  {PROFILE.location} · SreeMedhas Intern
                </div>
              </div>
            </div>

            {/* Interactive discipline toggle */}
            <div
              role="tablist"
              aria-label="Engineering focus preview"
              className="inline-flex p-0.5 rounded-lg bg-bg2 border border-black/[0.06] shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === "ai"}
                onClick={() => setMode("ai")}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[12px] font-medium transition-all cursor-pointer ${
                  mode === "ai"
                    ? "bg-surface text-text-1 shadow-sm"
                    : "text-text-3 hover:text-text-1"
                }`}
              >
                <Cpu className="w-3.5 h-3.5 text-accent" />
                AI Systems
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "fullstack"}
                onClick={() => setMode("fullstack")}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[12px] font-medium transition-all cursor-pointer ${
                  mode === "fullstack"
                    ? "bg-surface text-text-1 shadow-sm"
                    : "text-text-3 hover:text-text-1"
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-accent" />
                Full-Stack
              </button>
            </div>
          </div>

          {/* Animated mode panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="pt-5"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-accent">
                  {current.headline}
                </span>
              </div>

              <div className="space-y-2.5">
                {current.items.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 p-3 rounded-xl bg-bg border border-black/[0.06]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-medium text-text-1 leading-snug">
                        {item.title}
                      </div>
                      <div className="font-mono text-[11.5px] text-text-3 mt-0.5">
                        {item.meta}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 mt-4">
                {current.chips.map((chip) => (
                  <span
                    key={chip.label}
                    className={`font-mono text-[11px] px-2.5 py-1 rounded-md border ${
                      chip.highlight
                        ? "bg-accent-soft border-accent/20 text-accent"
                        : "bg-bg border-black/[0.07] text-text-2"
                    }`}
                  >
                    {chip.label}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom code footer */}
        <div className="px-6 py-3.5 bg-[#0c0c12] text-white/80 font-mono text-[11.5px] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 truncate">
            <Terminal className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <span className="truncate">
              <span className="text-indigo-400">stack</span> = [
              <span className="text-emerald-400">&quot;Next.js&quot;</span>,{" "}
              <span className="text-emerald-400">&quot;FastAPI&quot;</span>,{" "}
              <span className="text-emerald-400">&quot;RAG + MCP&quot;</span>,{" "}
              <span className="text-emerald-400">&quot;Qdrant&quot;</span>]
            </span>
          </div>
          <span className="text-white/40 shrink-0 hidden sm:inline">
            B.E. CSE &apos;27
          </span>
        </div>
      </div>
    </motion.div>
  );
}
