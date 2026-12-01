import { Check, Cpu, Layers, Download, ExternalLink } from "lucide-react";
import { DISCIPLINE_PILLARS, EDUCATION, PROFILE } from "@/data/portfolio";
import { RESUME_PATH } from "@/constants";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StackBadge } from "@/components/ui/StackBadge";
import { Btn } from "@/components/ui/Button";
import { FadeUp } from "@/components/motion/FadeUp";

export function About() {
  return (
    <section id="about" className="bg-surface py-24 sm:py-28 border-t border-black/[0.06]">
      <div className="max-w-[1160px] mx-auto px-6">
        {/* Top introduction grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-start">
          <FadeUp>
            <SectionLabel>About Me</SectionLabel>
            <SectionHeading>
              Bridging <em className="italic">intelligent AI</em>
              <br />
              and full-stack craft
            </SectionHeading>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="space-y-4 text-[16px] text-text-2 leading-[1.75]">
              <p>
                I&apos;m{" "}
                <span className="text-text-1 font-medium">{PROFILE.name}</span>,
                an AI Engineer and Full-Stack Developer pursuing a{" "}
                <span className="text-text-1 font-medium">
                  {EDUCATION.degree}
                </span>{" "}
                at {EDUCATION.institution} ({EDUCATION.cgpa}).
              </p>
              <p>
                During my internship at{" "}
                <span className="text-text-1 font-medium">
                  SreeMedhas Software Technologies
                </span>
                , I shipped production systems spanning both disciplines — from
                live AI voice interview platforms and custom Qdrant-cached MCP
                servers to containerized AWS Lambda microservices and scalable
                Next.js &amp; FastAPI applications.
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <Btn
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  variant="secondary"
                  size="sm"
                >
                  GitHub <ExternalLink className="w-3.5 h-3.5" />
                </Btn>
                <Btn
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  variant="secondary"
                  size="sm"
                >
                  LinkedIn <ExternalLink className="w-3.5 h-3.5" />
                </Btn>
                <Btn
                  href={PROFILE.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  variant="secondary"
                  size="sm"
                >
                  LeetCode <ExternalLink className="w-3.5 h-3.5" />
                </Btn>
                <Btn
                  href={RESUME_PATH}
                  download="Vamshi_Shyamala_Resume.pdf"
                  variant="primary"
                  size="sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  Resume PDF
                </Btn>
              </div>
            </div>
          </FadeUp>
        </div>

        {/* Equal-weight Dual Discipline Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-14">
          {DISCIPLINE_PILLARS.map((pillar, index) => {
            const Icon = pillar.id === "ai" ? Cpu : Layers;
            return (
              <FadeUp key={pillar.id} delay={0.08 * (index + 1)}>
                <div className="h-full rounded-2xl border border-black/[0.08] bg-bg p-7 sm:p-8 flex flex-col justify-between hover:border-accent/25 hover:shadow-[0_12px_36px_rgba(9,9,11,0.05)] transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                        {pillar.eyebrow}
                      </span>
                      <div className="w-9 h-9 rounded-xl bg-accent-soft border border-accent/15 flex items-center justify-center text-accent">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="font-serif text-[28px] leading-[1.2] text-text-1 mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-[14.5px] text-text-2 leading-[1.7] mb-6">
                      {pillar.summary}
                    </p>

                    <ul className="space-y-2.5 mb-6">
                      {pillar.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[14px] text-text-2"
                        >
                          <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-5 border-t border-black/[0.06]">
                    {pillar.stack.map((tech) => (
                      <StackBadge key={tech}>{tech}</StackBadge>
                    ))}
                  </div>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
