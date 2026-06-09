"use client";
import { useEffect, useRef } from "react";
import { Btn } from "@/components/ui/Button";

const CARDS = [
  { icon:"⚡", bg:"rgba(79,70,229,0.08)",  title:"Performance-First", desc:"Building fast, optimised applications that scale with your users and your business." },
  { icon:"🎨", bg:"rgba(5,150,105,0.08)",  title:"Design-Focused",    desc:"Strong eye for UI/UX — code that looks as good as it works, with premium polish." },
  { icon:"🚀", bg:"rgba(8,145,178,0.08)",  title:"Startup-Ready",     desc:"Move fast, ship clean code, adapt to evolving product needs with production-grade output." },
];

function useReveal(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.style.opacity="1"; el.style.transform="none"; } }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
}

function Reveal({ children, delay = 0, style = {} }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.style.opacity="1"; el.style.transform="none"; } }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ opacity: 0, transform: "translateY(28px)", transition: `opacity 0.7s cubic-bezier(.22,1,.36,1) ${delay}s, transform 0.7s cubic-bezier(.22,1,.36,1) ${delay}s`, ...style }}>
      {children}
    </div>
  );
}

export function About() {
  return (
    <section id="about" style={{ background: "#fff", padding: "120px 0" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}
          className="about-grid-responsive">

          {/* Left */}
          <div>
            <Reveal>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "#4f46e5", background: "rgba(79,70,229,0.08)", padding: "6px 14px", borderRadius: 99, border: "1px solid rgba(79,70,229,0.15)" }}>
                <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#4f46e5", display: "block" }} />
                About Me
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: "clamp(36px,5vw,56px)", fontWeight: 400, lineHeight: 1.15, color: "#0a0a0a", marginTop: 16 }}>
                Turning ideas into<br /><em style={{ fontStyle: "italic" }}>digital realities</em>
              </h2>
            </Reveal>

            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 40 }}>
              {CARDS.map((c, i) => (
                <Reveal key={c.title} delay={0.2 + i * 0.1}>
                  <div
                    style={{ background: "#fafafa", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 16, padding: "20px 24px", transition: "all 0.3s", cursor: "default" }}
                    onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor="rgba(79,70,229,0.2)"; el.style.boxShadow="0 4px 20px rgba(79,70,229,0.08)"; el.style.transform="translateX(4px)"; }}
                    onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor="rgba(0,0,0,0.07)"; el.style.boxShadow="none"; el.style.transform="translateX(0)"; }}
                  >
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: c.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, marginBottom: 10 }}>{c.icon}</div>
                    <div style={{ fontSize: 15, fontWeight: 500, color: "#0a0a0a", marginBottom: 4 }}>{c.title}</div>
                    <div style={{ fontSize: 14, color: "#86868b", lineHeight: 1.6 }}>{c.desc}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24, marginTop: 40 }}>
            <Reveal>
              <blockquote style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: 22, fontStyle: "italic", color: "#3a3a3c", lineHeight: 1.5, paddingLeft: 20, borderLeft: "3px solid #4f46e5", margin: 0 }}>
                &ldquo;Code is the closest thing to a superpower — write it with care, ship it with confidence.&rdquo;
              </blockquote>
            </Reveal>
            <Reveal delay={0.1}><p style={{ fontSize: 16, color: "#3a3a3c", lineHeight: 1.8 }}>I&apos;m Vamshi Shyamala, a passionate Full-Stack Developer based in Hyderabad, India. I specialise in building scalable, user-focused web applications using React, TypeScript, Node.js, Express, and MongoDB.</p></Reveal>
            <Reveal delay={0.2}><p style={{ fontSize: 16, color: "#3a3a3c", lineHeight: 1.8 }}>From responsive SaaS platforms to AI-powered productivity tools, I focus on bridging the gap between strong engineering fundamentals and elegant, modern product design.</p></Reveal>
            <Reveal delay={0.3}><p style={{ fontSize: 16, color: "#3a3a3c", lineHeight: 1.8 }}>When I&apos;m not building, I&apos;m exploring new developer tooling, contributing to open source, and learning everything I can about AI and systems design.</p></Reveal>
            <Reveal delay={0.4}>
              <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                <Btn href="https://github.com/vamshi-vamsharaj" target="_blank" rel="noreferrer" variant="secondary" size="sm">GitHub ↗</Btn>
                <Btn href="https://linkedin.com/in/vamshi-shyamala" target="_blank" rel="noreferrer" variant="secondary" size="sm">LinkedIn ↗</Btn>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
      <style>{`
        @media(max-width:900px){.about-grid-responsive{grid-template-columns:1fr!important;gap:48px!important;}}
      `}</style>
    </section>
  );
}
