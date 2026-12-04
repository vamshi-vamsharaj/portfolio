import {
  Activity,
  Bot,
  CloudCog,
  Code2,
  DatabaseZap,
  Layers,
} from "lucide-react";
import { CAPABILITY_CARDS } from "@/data/portfolio";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeUp } from "@/components/motion/FadeUp";

const CARD_ICONS: Record<string, React.ReactNode> = {
  "rag-mcp": <DatabaseZap className="w-5 h-5 text-accent" />,
  "agentic-realtime": <Bot className="w-5 h-5 text-accent" />,
  "fullstack-ownership": <Layers className="w-5 h-5 text-accent" />,
  "serverless-infra": <CloudCog className="w-5 h-5 text-accent" />,
  "streaming-ux": <Activity className="w-5 h-5 text-accent" />,
  "dsa-craft": <Code2 className="w-5 h-5 text-accent" />,
};

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="bg-surface py-24 sm:py-28 border-t border-black/[0.06]"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        <FadeUp>
          <SectionLabel>Engineering Strengths</SectionLabel>
          <SectionHeading sub="Combining AI systems depth with full-stack product delivery — built for reliability, speed, and user experience.">
            How I engineer <em className="italic">software</em>
          </SectionHeading>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {CAPABILITY_CARDS.map((card, i) => (
            <FadeUp key={card.id} delay={0.05 * ((i % 3) + 1)}>
              <div
                data-cursor-hover
                className="group relative h-full rounded-2xl bg-bg border border-black/[0.08] p-7 hover:border-accent/25 hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(9,9,11,0.07)] transition-all duration-300 overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(79,70,229,0.08),transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                />
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-accent-soft border border-accent/15 flex items-center justify-center">
                      {CARD_ICONS[card.id]}
                    </div>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] px-2.5 py-1 rounded-md bg-surface border border-black/[0.07] text-text-3">
                      {card.pillar}
                    </span>
                  </div>
                  <h3 className="text-[17px] font-semibold text-text-1 mb-2">
                    {card.title}
                  </h3>
                  <p className="text-[14px] text-text-2 leading-[1.7]">
                    {card.description}
                  </p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
