import {
  Award,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Layers,
  Server,
  Sparkles,
  Volume2,
} from "lucide-react";
import { ACHIEVEMENTS, EDUCATION, EXPERIENCE } from "@/data/portfolio";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StackBadge } from "@/components/ui/StackBadge";
import { FadeUp } from "@/components/motion/FadeUp";

const SYSTEM_ICONS: Record<string, React.ReactNode> = {
  "medhas-academy": <Volume2 className="w-4 h-4 text-accent" />,
  "semantic-mcp": <Sparkles className="w-4 h-4 text-accent" />,
  councilgpt: <Layers className="w-4 h-4 text-accent" />,
  "serverless-microservices": <Server className="w-4 h-4 text-accent" />,
};

export function Experience() {
  return (
    <section
      id="experience"
      className="bg-bg py-24 sm:py-28 border-t border-black/[0.06]"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-start">
          {/* Left Sticky Header */}
          <div className="lg:sticky lg:top-28">
            <FadeUp>
              <SectionLabel>Experience &amp; Education</SectionLabel>
              <SectionHeading
                sub="Production experience shipping AI systems, custom MCP infrastructure, and serverless full-stack applications."
              >
                Where I&apos;ve shipped
                <br />
                <em className="italic">in production</em>
              </SectionHeading>
            </FadeUp>

            {/* Education Card */}
            <FadeUp delay={0.12}>
              <div className="mt-8 rounded-2xl border border-black/[0.08] bg-surface p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-accent">
                    <GraduationCap className="w-4 h-4" />
                    Education
                  </div>
                  <span className="font-mono text-[11px] text-text-3">
                    {EDUCATION.period}
                  </span>
                </div>
                <h3 className="font-serif text-[23px] leading-snug text-text-1">
                  {EDUCATION.institution}
                </h3>
                <p className="text-[14px] text-text-2 mt-1">
                  {EDUCATION.degree}
                </p>
                <div className="flex items-center justify-between gap-2 mt-4 pt-3.5 border-t border-black/[0.06] text-[13px]">
                  <span className="font-mono font-medium text-emerald bg-emerald/10 px-2.5 py-0.5 rounded-md">
                    {EDUCATION.cgpa}
                  </span>
                  <span className="text-text-3">{EDUCATION.location}</span>
                </div>
              </div>
            </FadeUp>

            {/* Certifications & Achievements */}
            <FadeUp delay={0.18}>
              <div className="mt-4 rounded-2xl border border-black/[0.08] bg-surface p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-accent mb-4">
                  <Award className="w-4 h-4" />
                  Certifications &amp; Achievements
                </div>
                <div className="space-y-4">
                  {ACHIEVEMENTS.map((item) => (
                    <div
                      key={item.title}
                      className="pb-3.5 last:pb-0 border-b last:border-b-0 border-black/[0.06]"
                    >
                      <div className="text-[14px] font-medium text-text-1">
                        {item.title}
                      </div>
                      <p className="text-[13px] text-text-3 leading-relaxed mt-1">
                        {item.detail}
                      </p>
                      {item.href && (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11.5px] text-accent hover:underline mt-1.5"
                        >
                          {item.linkLabel ?? "View Profile"}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Right Column: Production Experience Timeline & Systems */}
          <div className="relative pl-6 sm:pl-8 border-l border-black/[0.1]">
            {EXPERIENCE.map((exp) => (
              <FadeUp key={`${exp.company}-${exp.date}`}>
                <div className="relative">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-accent border-[3px] border-bg shadow-[0_0_0_4px_rgba(79,70,229,0.12)]"
                  />

                  {/* Role Card */}
                  <div className="rounded-2xl border border-black/[0.08] bg-surface p-6 sm:p-8 shadow-[0_6px_24px_rgba(9,9,11,0.04)]">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-accent bg-accent-soft border border-accent/15 px-3 py-1 rounded-full">
                        <Briefcase className="w-3.5 h-3.5" />
                        {exp.date}
                      </span>
                      <span className="font-mono text-[12px] text-text-3">
                        {exp.location}
                      </span>
                    </div>

                    <h3 className="font-serif text-[32px] leading-[1.15] text-text-1">
                      {exp.role}
                    </h3>
                    <div className="text-[15px] font-medium text-accent mt-1 mb-4">
                      {exp.company}
                    </div>

                    <p className="text-[15px] text-text-2 leading-[1.7] mb-6">
                      {exp.summary}
                    </p>

                    {/* Production Systems Grid */}
                    <div className="mb-6">
                      <div className="font-mono text-[11px] uppercase tracking-[0.07em] text-text-3 mb-3">
                        Production Systems &amp; Contributions
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {exp.systems.map((sys) => (
                          <div
                            key={sys.id}
                            className="rounded-xl border border-black/[0.07] bg-bg p-4 flex flex-col justify-between hover:border-accent/25 transition-colors"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-2">
                                <span className="font-mono text-[10.5px] uppercase tracking-[0.04em] text-text-3">
                                  {sys.category}
                                </span>
                                <span className="w-7 h-7 rounded-lg bg-accent-soft flex items-center justify-center shrink-0">
                                  {SYSTEM_ICONS[sys.id]}
                                </span>
                              </div>
                              <div className="text-[15px] font-semibold text-text-1">
                                {sys.name}
                              </div>
                              <p className="text-[13px] text-text-2 leading-[1.6] mt-1.5">
                                {sys.summary}
                              </p>
                            </div>

                            <div className="mt-3 pt-3 border-t border-black/[0.06]">
                              {sys.impact && (
                                <div className="font-mono text-[11px] text-emerald font-medium mb-2">
                                  {sys.impact}
                                </div>
                              )}
                              <div className="flex flex-wrap gap-1">
                                {sys.stack.map((tech) => (
                                  <span
                                    key={tech}
                                    className="font-mono text-[10.5px] px-2 py-0.5 rounded bg-surface border border-black/[0.07] text-text-2"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Detailed Bullet Points */}
                    <div className="space-y-2.5 pt-4 border-t border-black/[0.06]">
                      {exp.highlights.map((bullet) => (
                        <div
                          key={bullet}
                          className="flex items-start gap-2.5 text-[13.5px] text-text-2 leading-[1.65]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-6 pt-5 border-t border-black/[0.06]">
                      {exp.tags.map((tag) => (
                        <StackBadge key={tag}>{tag}</StackBadge>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
