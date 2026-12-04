"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cloud,
  Code2,
  Cpu,
  Database,
  LayoutTemplate,
  ServerCog,
} from "lucide-react";
import { SKILL_TABS } from "@/data/portfolio";
import type { SkillCategoryId } from "@/types";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";

const TAB_ICONS: Record<SkillCategoryId, React.ReactNode> = {
  ai: <Cpu className="w-3.5 h-3.5" />,
  frontend: <LayoutTemplate className="w-3.5 h-3.5" />,
  backend: <ServerCog className="w-3.5 h-3.5" />,
  databases: <Database className="w-3.5 h-3.5" />,
  cloud: <Cloud className="w-3.5 h-3.5" />,
  languages: <Code2 className="w-3.5 h-3.5" />,
};

export function Skills() {
  const [active, setActive] = useState<SkillCategoryId | "all">("ai");

  const activeTab =
    active === "all" ? null : SKILL_TABS.find((t) => t.id === active)!;

  return (
    <section
      id="skills"
      className="bg-bg py-24 sm:py-28 border-t border-black/[0.06]"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <SectionLabel>Technical Stack</SectionLabel>
            <SectionHeading sub="Technologies I use across production AI pipelines, real-time backends, vector databases, and full-stack web interfaces.">
              Tools &amp; <em className="italic">architecture</em>
            </SectionHeading>
          </div>

          <button
            type="button"
            onClick={() => setActive(active === "all" ? "ai" : "all")}
            className={`self-start md:self-auto font-mono text-[12px] px-3.5 py-2 rounded-lg border transition-all cursor-pointer ${
              active === "all"
                ? "bg-text-1 text-white border-transparent"
                : "bg-surface text-text-2 border-black/[0.08] hover:border-accent/30 hover:text-text-1"
            }`}
          >
            {active === "all" ? "Showing All Categories" : "View Full Stack"}
          </button>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="flex flex-wrap gap-2 mt-10 mb-8"
        >
          {SKILL_TABS.map((tab) => {
            const isActive = active === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(tab.id)}
                className={`inline-flex items-center gap-2 text-[13.5px] font-medium px-4 py-2 rounded-xl border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-text-1 text-white border-transparent shadow-[0_4px_14px_rgba(9,9,11,0.16)]"
                    : "bg-surface text-text-2 border-black/[0.08] hover:border-accent/30 hover:text-text-1"
                }`}
              >
                <span className={isActive ? "text-indigo-300" : "text-accent"}>
                  {TAB_ICONS[tab.id]}
                </span>
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {active === "all" ? (
            <motion.div
              key="all"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {SKILL_TABS.map((group) => (
                <div
                  key={group.id}
                  className="rounded-2xl border border-black/[0.08] bg-surface p-6"
                >
                  <div className="flex items-center gap-2 text-[14px] font-semibold text-text-1 mb-1.5">
                    <span className="text-accent">{TAB_ICONS[group.id]}</span>
                    {group.label}
                  </div>
                  <p className="text-[12.5px] text-text-3 leading-relaxed mb-4">
                    {group.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="font-mono text-[11.5px] px-2.5 py-1 rounded-md bg-bg border border-black/[0.07] text-text-2"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            activeTab && (
              <motion.div
                key={activeTab.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[14.5px] text-text-2 mb-5">
                  {activeTab.summary}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {activeTab.skills.map((skill) => (
                    <div
                      key={skill.name}
                      data-cursor-hover
                      className="rounded-xl bg-surface border border-black/[0.08] px-4 py-4 flex flex-col justify-between gap-2 hover:border-accent/30 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(79,70,229,0.08)] transition-all duration-200"
                    >
                      <span className="text-[14.5px] font-medium text-text-1 leading-snug">
                        {skill.name}
                      </span>
                      {skill.tag && (
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.05em] text-text-3">
                          {skill.tag}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
