"use client";
import { useState } from "react";
import { Database, FileText, Sparkles, Square, Terminal } from "lucide-react";

const QUERIES = [
  {
    id: "ingestion",
    label: "Incremental Ingestion",
    prompt: "How does Cairn keep vector search up to date on edits?",
    chunks: [
      { doc: "ingest_pipeline.py", score: "0.91", lines: "L42–L78" },
      { doc: "sqlite_vec_store.py", score: "0.87", lines: "L19–L54" },
    ],
    answer:
      "Changed files are hashed and re-chunked incrementally, generating Qwen embeddings only for modified segments before upserting into sqlite-vec.",
  },
  {
    id: "streaming",
    label: "Abortable Stream",
    prompt: "How are in-flight streaming chat requests cancelled?",
    chunks: [
      { doc: "useChatStore.ts", score: "0.93", lines: "L28–L61" },
      { doc: "chat_router.py", score: "0.85", lines: "L88–L112" },
    ],
    answer:
      "Zustand tracks the active AbortController per thread; triggering Stop aborts the fetch stream cleanly on both the Next.js 15 client and FastAPI generator.",
  },
] as const;

export function CairnMockup() {
  const [selectedId, setSelectedId] = useState<"ingestion" | "streaming">(
    "ingestion"
  );
  const [aborted, setAborted] = useState(false);

  const active = QUERIES.find((q) => q.id === selectedId)!;

  return (
    <div className="relative h-full w-full p-4 sm:p-6 flex items-center justify-center">
      {/* Subtle dark glow */}
      <div
        aria-hidden="true"
        className="absolute -top-16 -right-12 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(79,70,229,0.22),transparent_65%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-16 -left-10 w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.12),transparent_65%)] pointer-events-none"
      />

      {/* Main Window */}
      <div className="relative z-10 w-full max-w-[520px] rounded-xl bg-[#13131b] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#191924] border-b border-white/[0.07]">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
            </div>
            <span className="font-mono text-[10px] text-white/45 ml-1">
              cairn / rag-assistant
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
            <Database className="w-2.5 h-2.5" />
            sqlite-vec + Qwen
          </span>
        </div>

        {/* Interactive query selector */}
        <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-[#111118] border-b border-white/[0.06]">
          <div className="flex items-center gap-1.5 flex-wrap">
            {QUERIES.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setSelectedId(q.id);
                  setAborted(false);
                }}
                className={`font-mono text-[10px] px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  selectedId === q.id
                    ? "bg-indigo-500/20 text-indigo-300 border border-indigo-400/30"
                    : "text-white/45 hover:text-white/75 border border-transparent"
                }`}
              >
                {q.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setAborted((prev) => !prev)}
            className="inline-flex items-center gap-1 font-mono text-[9.5px] px-2 py-1 rounded-md border border-white/10 text-white/70 hover:text-white hover:border-white/25 transition-colors cursor-pointer shrink-0"
          >
            <Square className="w-2.5 h-2.5 text-rose-400 fill-rose-400" />
            {aborted ? "Resume" : "Abort"}
          </button>
        </div>

        {/* Body */}
        <div className="p-3.5 space-y-3">
          {/* User Prompt */}
          <div className="rounded-lg bg-white/[0.04] border border-white/[0.06] px-3 py-2">
            <div className="font-mono text-[9px] uppercase tracking-[0.06em] text-white/35 mb-1">
              Query
            </div>
            <div className="text-[11.5px] text-white/90 font-medium">
              {active.prompt}
            </div>
          </div>

          {/* Retrieved Vector Chunks */}
          <div className="grid grid-cols-2 gap-2">
            {active.chunks.map((chunk) => (
              <div
                key={chunk.doc}
                className="rounded-lg bg-[#1a1a26] border border-white/[0.07] px-2.5 py-2 flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <FileText className="w-3 h-3 text-indigo-400 shrink-0" />
                  <span className="font-mono text-[10px] text-white/80 truncate">
                    {chunk.doc}
                  </span>
                </div>
                <span className="font-mono text-[9.5px] text-emerald-400 shrink-0">
                  {chunk.score}
                </span>
              </div>
            ))}
          </div>

          {/* Assistant Streaming Answer */}
          <div className="rounded-lg bg-indigo-500/[0.08] border border-indigo-400/20 px-3 py-2.5">
            <div className="flex items-center justify-between mb-1.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] text-indigo-300">
                <Sparkles className="w-3 h-3" />
                FastAPI Stream
              </span>
              <span className="font-mono text-[9px] text-white/40">
                {aborted ? "Request aborted by client" : "Zustand + Radix UI"}
              </span>
            </div>
            <p className="text-[11px] leading-[1.55] text-white/80">
              {aborted
                ? "Stream cancelled cleanly via AbortController. Partial context preserved in thread state."
                : active.answer}
            </p>
          </div>

          {/* Bottom status */}
          <div className="flex items-center justify-between pt-1 font-mono text-[9.5px] text-white/40">
            <span className="inline-flex items-center gap-1.5">
              <Terminal className="w-3 h-3 text-indigo-400" />
              POST /api/v1/chat/stream
            </span>
            <span>Incremental index synced</span>
          </div>
        </div>
      </div>
    </div>
  );
}
