"use client";
import { useState } from "react";
import { Lock, Sparkles, CheckCircle2, FileText } from "lucide-react";

type Tab = "workspace" | "workflow";

export function AINotesMockup() {
  const [tab, setTab] = useState<Tab>("workspace");

  return (
    <div className="relative h-full w-full p-4 sm:p-6 flex items-center justify-center">
      {/* Glows */}
      <div
        aria-hidden="true"
        className="absolute -top-16 -right-10 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.22),transparent_65%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-14 -left-10 w-60 h-60 rounded-full bg-[radial-gradient(circle,rgba(79,70,229,0.14),transparent_65%)] pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-[520px] rounded-xl bg-[#151520] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden">
        {/* Browser bar */}
        <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#1b1b28] border-b border-white/[0.07]">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
            </div>
            <span className="font-mono text-[10px] text-white/45 ml-1">
              ai-notes-workspace / dashboard
            </span>
          </div>

          <span className="inline-flex items-center gap-1 font-mono text-[9.5px] text-violet-300 bg-violet-500/15 border border-violet-400/25 px-2 py-0.5 rounded-full">
            <Lock className="w-2.5 h-2.5" />
            JWT Protected
          </span>
        </div>

        {/* Interactive Mode Bar */}
        <div className="flex items-center justify-between px-3.5 py-2 bg-[#12121b] border-b border-white/[0.06]">
          <div className="flex items-center gap-1.5">
            {(
              [
                { id: "workspace", label: "Notes Workspace" },
                { id: "workflow", label: "FastAPI + Async DB" },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`font-mono text-[10px] px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  tab === item.id
                    ? "bg-violet-500/20 text-violet-200 border border-violet-400/30"
                    : "text-white/45 hover:text-white/75 border border-transparent"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <span className="font-mono text-[9.5px] text-white/40 hidden sm:inline">
            PostgreSQL · Supabase
          </span>
        </div>

        {tab === "workspace" ? (
          <div className="p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[12px] font-semibold text-white/90">
                  Workspace Overview
                </div>
                <div className="text-[10px] text-white/40">
                  Authenticated session · AI-assisted notes
                </div>
              </div>
              <div className="font-mono text-[10px] text-white bg-violet-600 px-2.5 py-1 rounded-md">
                + New Note
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Auth", val: "JWT", sub: "Protected routes" },
                { label: "Backend", val: "FastAPI", sub: "Async endpoints" },
                { label: "Storage", val: "Postgres", sub: "Supabase synced" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg bg-[#1c1c2a] border border-white/[0.07] p-2.5"
                >
                  <div className="font-mono text-[9px] text-white/40">
                    {stat.label}
                  </div>
                  <div className="font-serif text-[16px] text-violet-300 leading-tight mt-0.5">
                    {stat.val}
                  </div>
                  <div className="text-[9px] text-white/40 mt-0.5">
                    {stat.sub}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-1.5">
              {[
                {
                  title: "System Design — RAG Architecture",
                  tag: "AI Summary",
                },
                {
                  title: "FastAPI Async Session Pooling Notes",
                  tag: "Indexed",
                },
              ].map((note) => (
                <div
                  key={note.title}
                  className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.03] border border-white/[0.06] px-3 py-2"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                    <span className="text-[11px] text-white/80 truncate">
                      {note.title}
                    </span>
                  </div>
                  <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-violet-500/15 text-violet-300 shrink-0">
                    {note.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="p-3.5 space-y-2.5">
            <div className="rounded-lg bg-violet-500/[0.09] border border-violet-400/20 p-3">
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-violet-300 mb-1.5">
                <Sparkles className="w-3 h-3" />
                AI-Assisted Workflow Pipeline
              </div>
              <div className="space-y-1.5 text-[11px] text-white/75">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>JWT token verified on protected dashboard route</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Async PostgreSQL mutation committed via FastAPI</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>AI summary &amp; structured key points generated</span>
                </div>
              </div>
            </div>
            <div className="rounded-lg bg-[#101018] border border-white/[0.06] px-3 py-2 font-mono text-[10px] text-white/55">
              async def create_note(user: CurrentUser, db: AsyncSession) -&gt; NoteOut
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
