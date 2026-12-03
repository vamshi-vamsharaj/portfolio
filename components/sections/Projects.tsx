import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { ADDITIONAL_PROJECTS, PROJECTS } from "@/data/portfolio";
import { CairnMockup } from "@/components/projects/CairnMockup";
import { AINotesMockup } from "@/components/projects/AINotesMockup";
import { LocalGigMockup } from "@/components/projects/LocalGigMockup";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StackBadge } from "@/components/ui/StackBadge";
import { FadeUp } from "@/components/motion/FadeUp";

const MOCKUPS: Record<"cairn" | "ainotes" | "localgig", React.ComponentType> = {
  cairn: CairnMockup,
  ainotes: AINotesMockup,
  localgig: LocalGigMockup,
};

const VISUAL_BG: Record<"cairn" | "ainotes" | "localgig", string> = {
  cairn: "bg-gradient-to-br from-[#0b0b12] via-[#10101a] to-[#0d0f18]",
  ainotes: "bg-gradient-to-br from-[#0e0c16] via-[#12101d] to-[#100e19]",
  localgig: "bg-gradient-to-br from-[#eef5ff] via-[#e8f0fe] to-[#f4f7ff]",
};

export function Projects() {
  return (
    <section
      id="projects"
      className="bg-surface py-24 sm:py-28 border-t border-black/[0.06]"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        <FadeUp>
          <SectionLabel>Featured Work</SectionLabel>
          <SectionHeading sub="End-to-end AI assistants and full-stack web platforms designed, architected, and shipped from database schema to UI.">
            Selected <em className="italic">projects</em>
          </SectionHeading>
        </FadeUp>

        {/* Featured 3 Projects */}
        <div className="flex flex-col gap-20 mt-14">
          {PROJECTS.map((project) => {
            const Mockup = MOCKUPS[project.id];
            const isReversed = Boolean(project.reverse);

            return (
              <FadeUp key={project.id}>
                <article className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
                  {/* Interactive Mockup Visual */}
                  <div
                    data-cursor-hover
                    className={`relative rounded-3xl border border-black/[0.08] shadow-[0_28px_80px_rgba(9,9,11,0.09)] overflow-hidden min-h-[340px] sm:min-h-[380px] flex items-center justify-center transition-transform duration-300 hover:-translate-y-1 ${
                      VISUAL_BG[project.id]
                    } ${isReversed ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <Mockup />
                    <span
                      className={`absolute bottom-3.5 left-4 font-mono text-[11px] tracking-[0.06em] pointer-events-none ${
                        project.id === "localgig"
                          ? "text-slate-900/35"
                          : "text-white/35"
                      }`}
                    >
                      {project.number}
                    </span>
                  </div>

                  {/* Project Copy & Architecture */}
                  <div className={isReversed ? "lg:order-1" : "lg:order-2"}>
                    <div className="flex items-center gap-2.5 mb-2.5 flex-wrap">
                      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-accent bg-accent-soft border border-accent/15 px-2.5 py-0.5 rounded-md">
                        {project.category}
                      </span>
                      <span className="font-mono text-[11.5px] text-text-3">
                        {project.subtitle}
                      </span>
                    </div>

                    <h3 className="font-serif text-[clamp(30px,3.5vw,42px)] leading-[1.15] text-text-1 mb-3">
                      {project.name}
                    </h3>

                    <p className="text-[15.5px] text-text-2 leading-[1.7] mb-4">
                      {project.description}
                    </p>

                    <p className="font-mono text-[12px] text-text-2 bg-bg border border-black/[0.07] rounded-xl px-3.5 py-2.5 mb-5 leading-relaxed">
                      {project.architectureNote}
                    </p>

                    <div className="space-y-2 mb-5">
                      {project.features.map((feat) => (
                        <div
                          key={feat}
                          className="flex items-start gap-2.5 text-[14px] text-text-2"
                        >
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.stack.map((tech) => (
                        <StackBadge key={tech}>{tech}</StackBadge>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-[13.5px] font-medium text-text-1 bg-surface border border-black/[0.09] hover:border-accent/35 hover:bg-accent/[0.03] px-4 py-2.5 rounded-xl transition-all duration-200 shadow-[0_1px_3px_rgba(0,0,0,0.05)]"
                      >
                        <GitHubIcon className="w-4 h-4" />
                        {project.githubLabel ?? "GitHub"}
                        <ArrowUpRight className="w-3.5 h-3.5 text-text-3" />
                      </a>

                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-[13.5px] font-medium text-white bg-text-1 hover:bg-accent px-4 py-2.5 rounded-xl transition-all duration-200 shadow-[0_2px_10px_rgba(9,9,11,0.15)] hover:shadow-[0_8px_22px_rgba(79,70,229,0.28)]"
                        >
                          Live Demo
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </FadeUp>
            );
          })}
        </div>

        {/* Additional Full-Stack SaaS Build */}
        {ADDITIONAL_PROJECTS.length > 0 && (
          <FadeUp delay={0.1}>
            <div className="mt-20 pt-12 border-t border-black/[0.07]">
              <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-3 mb-5">
                Additional Full-Stack Engineering
              </div>

              <div className="grid grid-cols-1 gap-5">
                {ADDITIONAL_PROJECTS.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-2xl border border-black/[0.08] bg-bg p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                  >
                    <div className="max-w-[680px]">
                      <div className="font-mono text-[11px] text-accent mb-1.5">
                        {item.tag}
                      </div>
                      <h4 className="font-serif text-[26px] text-text-1 leading-tight mb-2">
                        {item.name}
                      </h4>
                      <p className="text-[14.5px] text-text-2 leading-[1.65] mb-3">
                        {item.description}
                      </p>
                      <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-text-2 mb-4">
                        {item.highlights.map((h) => (
                          <span
                            key={h}
                            className="inline-flex items-center gap-1.5"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald shrink-0" />
                            {h}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {item.stack.map((tech) => (
                          <StackBadge key={tech}>{tech}</StackBadge>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <a
                        href={item.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-[13.5px] font-medium text-text-1 bg-surface border border-black/[0.09] hover:border-accent/35 px-4 py-2.5 rounded-xl transition-all"
                      >
                        <GitHubIcon className="w-4 h-4" />
                        {item.githubLabel}
                        <ArrowUpRight className="w-3.5 h-3.5 text-text-3" />
                      </a>
                      {item.demo && (
                        <a
                          href={item.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-[13.5px] font-medium text-white bg-text-1 hover:bg-accent px-4 py-2.5 rounded-xl transition-all"
                        >
                          Live Demo
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        )}
      </div>
    </section>
  );
}
