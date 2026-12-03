import { ArrowRight, Download } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { HERO_METRICS, PROFILE } from "@/data/portfolio";
import { RESUME_PATH } from "@/constants";
import { HeroArchitectureCard } from "@/components/sections/HeroArchitectureCard";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center pt-28 pb-20 overflow-hidden bg-grid-subtle"
    >
      {/* Subtle radial wash */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_75%_15%,rgba(79,70,229,0.07),transparent_70%),radial-gradient(ellipse_50%_45%_at_15%_85%,rgba(5,150,105,0.05),transparent_70%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-bg to-transparent pointer-events-none"
      />

      <div className="max-w-[1160px] mx-auto px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-12 lg:gap-14 items-center">
          {/* Left Column */}
          <div>
            <div className="inline-flex items-center gap-2 text-[12.5px] font-medium text-emerald bg-emerald/[0.08] border border-emerald/20 px-3.5 py-1.5 rounded-full mb-7">
              <span className="w-2 h-2 rounded-full bg-emerald shadow-[0_0_0_3px_rgba(5,150,105,0.18)] animate-[blink_2s_ease-in-out_infinite] shrink-0" />
              {PROFILE.availability}
            </div>

            <h1 className="font-serif text-[clamp(44px,5.6vw,68px)] font-normal leading-[1.04] tracking-[-0.025em] text-text-1 mb-5">
              AI Engineer &amp;
              <br />
              <em className="italic text-accent">Full-Stack Developer</em>
            </h1>

            <p className="text-[17px] sm:text-[18px] text-text-2 leading-[1.7] max-w-[540px] mb-8">
              I build production{" "}
              <span className="text-text-1 font-medium">
                Agentic AI workflows, RAG pipelines, and custom MCP servers
              </span>{" "}
              alongside scalable{" "}
              <span className="text-text-1 font-medium">
                Next.js, TypeScript, and FastAPI
              </span>{" "}
              web applications — from vector database architecture to polished
              user interfaces.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 mb-10">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 text-[14.5px] font-medium text-white bg-text-1 hover:bg-accent px-5 py-3 rounded-xl transition-all duration-200 shadow-[0_2px_12px_rgba(9,9,11,0.16)] hover:shadow-[0_8px_24px_rgba(79,70,229,0.3)] hover:-translate-y-0.5"
              >
                View Selected Work
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={RESUME_PATH}
                download="Vamshi_Shyamala_Resume.pdf"
                className="inline-flex items-center gap-2 text-[14.5px] font-medium text-text-1 bg-surface border border-black/[0.09] hover:border-accent/35 hover:bg-accent/[0.03] px-5 py-3 rounded-xl transition-all duration-200 shadow-[0_1px_3px_rgba(0,0,0,0.05)] hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-accent" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-text-2 hover:text-text-1 px-3 py-3 rounded-xl transition-colors"
              >
                Get In Touch
              </a>
            </div>

            {/* Social quick links */}
            <div className="flex items-center gap-5 text-[13px] text-text-3 mb-10">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-text-1 transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
                github.com/vamshi-vamsharaj
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-text-1 transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
                LinkedIn
              </a>
            </div>

            {/* Verified Proof Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-black/[0.08]">
              {HERO_METRICS.map((metric) => (
                <div key={metric.label} className="min-w-0">
                  <div className="font-serif text-[28px] text-text-1 leading-none tracking-[-0.02em]">
                    {metric.value}
                  </div>
                  <div className="text-[12.5px] font-medium text-text-2 mt-1.5 leading-snug">
                    {metric.label}
                  </div>
                  <div className="font-mono text-[10.5px] text-text-3 mt-0.5 truncate">
                    {metric.context}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Architecture Switcher */}
          <div>
            <HeroArchitectureCard />
          </div>
        </div>
      </div>
    </section>
  );
}
