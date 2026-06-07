"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { HERO_STATS, HERO_CHIPS } from "@/data/portfolio";

export function Hero() {
  // Hero entry animation matching original JS
  useEffect(() => {
    const left  = document.getElementById("hero-left");
    const right = document.getElementById("hero-right");
    if (left)  { left.style.opacity  = "0"; left.style.animation  = "heroIn 1s cubic-bezier(.22,1,.36,1) forwards"; }
    if (right) { right.style.opacity = "0"; right.style.animation = "heroIn 1s cubic-bezier(.22,1,.36,1) 0.2s forwards"; }

    // Parallax glows
    const glow1 = document.getElementById("hero-glow-1");
    const glow2 = document.getElementById("hero-glow-2");
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth  - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      if (glow1) glow1.style.transform = `translate(${x * 0.5}px,${y * 0.5}px) scale(1)`;
      if (glow2) glow2.style.transform = `translate(${-x * 0.3}px,${-y * 0.3}px)`;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section id="hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: 80, position: "relative", overflow: "hidden" }}>

      {/* ─── Ambient glows ─── */}
      <div id="hero-glow-1" style={{ position: "absolute", top: -100, right: -100, width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle,rgba(79,70,229,0.08) 0%,transparent 70%)", pointerEvents: "none", animation: "pulse 8s ease-in-out infinite" }} />
      <div id="hero-glow-2" style={{ position: "absolute", bottom: -150, left: -100, width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,rgba(124,58,237,0.06) 0%,transparent 70%)", pointerEvents: "none", animation: "pulse 10s ease-in-out infinite 2s" }} />
      <div style={{ position: "absolute", top: "40%", left: "35%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(8,145,178,0.04) 0%,transparent 70%)", pointerEvents: "none", animation: "pulse 12s ease-in-out infinite 4s" }} />

      {/* ─── Grid ─── */}
      <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 24px", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center", position: "relative", zIndex: 1 }}
        className="hero-grid-responsive">

        {/* ─── LEFT ─── */}
        <div id="hero-left">
          {/* Available badge */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 500, color: "#059669", background: "rgba(5,150,105,0.08)", border: "1px solid rgba(5,150,105,0.2)", padding: "6px 14px", borderRadius: 99, marginBottom: 28 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#059669", boxShadow: "0 0 0 3px rgba(5,150,105,0.2)", display: "block", animation: "blink 2s ease-in-out infinite", flexShrink: 0 }} />
            Available for work
          </div>

          {/* Title — exact font, size, italic accent */}
          <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: "clamp(44px,6vw,72px)", fontWeight: 400, lineHeight: 1.1, letterSpacing: "-0.02em", color: "#0a0a0a", marginBottom: 24 }}>
            Full-Stack<br />
            <em style={{ fontStyle: "italic", color: "#4f46e5" }}>Developer</em>
          </h1>

          <p style={{ fontSize: 18, color: "#3a3a3c", lineHeight: 1.7, maxWidth: 480, marginBottom: 36 }}>
            Crafting scalable SaaS products and premium modern web experiences with React, TypeScript, Node.js, and a relentless focus on performance and design.
          </p>

          {/* CTAs */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", marginBottom: 48 }}>
            <a href="#projects"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 500, color: "white", background: "#0a0a0a", padding: "12px 24px", borderRadius: 12, textDecoration: "none", border: "none", cursor: "pointer", transition: "all 0.25s cubic-bezier(.22,1,.36,1)", boxShadow: "0 2px 12px rgba(0,0,0,0.15)" }}
              onMouseEnter={e => { const el = e.currentTarget; el.style.background="#4f46e5"; el.style.transform="translateY(-2px)"; el.style.boxShadow="0 8px 24px rgba(79,70,229,0.35)"; }}
              onMouseLeave={e => { const el = e.currentTarget; el.style.background="#0a0a0a"; el.style.transform="translateY(0)"; el.style.boxShadow="0 2px 12px rgba(0,0,0,0.15)"; }}
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M3 7h18M3 12h18M3 17h18"/></svg>
              View Projects
            </a>
            <a href="#contact"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 500, color: "#0a0a0a", background: "#fff", padding: "12px 24px", borderRadius: 12, textDecoration: "none", border: "1px solid rgba(0,0,0,0.07)", transition: "all 0.25s cubic-bezier(.22,1,.36,1)", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
              onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor="rgba(79,70,229,0.3)"; el.style.background="rgba(79,70,229,0.04)"; el.style.transform="translateY(-2px)"; el.style.boxShadow="0 4px 16px rgba(0,0,0,0.06)"; }}
              onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor="rgba(0,0,0,0.07)"; el.style.background="#fff"; el.style.transform="translateY(0)"; el.style.boxShadow="0 1px 3px rgba(0,0,0,0.06)"; }}
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
              Get In Touch
            </a>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 32 }}>
            {HERO_STATS.map(s => (
              <div key={s.label} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <span style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 28, fontWeight: 400, color: "#0a0a0a", letterSpacing: "-0.03em", lineHeight: 1 }}>{s.number}</span>
                <span style={{ fontSize: 13, color: "#86868b", fontWeight: 400 }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ─── RIGHT — floating cards ─── */}
        <div id="hero-right" style={{ position: "relative", height: 520 }} className="hero-visual-hide">
          {/* Badge card */}
          <div style={{ position: "absolute", top: 20, right: 0, background: "#fff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 16, boxShadow: "0 20px 60px rgba(0,0,0,0.08),0 8px 24px rgba(0,0,0,0.05)", padding: "12px 16px", backdropFilter: "blur(10px)", animation: "float3 5s ease-in-out infinite 0.5s", zIndex: 2 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 500, color: "#3a3a3c", whiteSpace: "nowrap" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#059669", boxShadow: "0 0 0 3px rgba(5,150,105,0.2)", display: "block", animation: "blink 2s ease-in-out infinite" }} />
              Open to opportunities
            </div>
          </div>

          {/* Main profile card */}
          <div style={{ position: "absolute", top: 40, left: 20, right: 0, background: "#fff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 16, boxShadow: "0 20px 60px rgba(0,0,0,0.08),0 8px 24px rgba(0,0,0,0.05)", padding: "28px 28px 24px", backdropFilter: "blur(10px)", animation: "float1 6s ease-in-out infinite" }}>
            {/* Avatar — exact gradient from original */}
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "linear-gradient(135deg,#4f46e5,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 20, color: "white", marginBottom: 14 }}>VS</div>
            <div style={{ fontSize: 16, fontWeight: 500, color: "#0a0a0a", marginBottom: 2 }}>Vamshi Shyamala</div>
            <div style={{ fontSize: 13, color: "#86868b" }}>Full-Stack Developer · Hyderabad, IN</div>
            <div style={{ height: 1, background: "rgba(0,0,0,0.07)", margin: "14px 0" }} />
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {HERO_CHIPS.map(c => (
                <span key={c.label} style={{ fontSize: 11, fontWeight: 500, padding: "4px 10px", borderRadius: 6, border: `1px solid ${c.highlight ? "rgba(79,70,229,0.2)" : "rgba(0,0,0,0.07)"}`, color: c.highlight ? "#4f46e5" : "#3a3a3c", background: c.highlight ? "rgba(79,70,229,0.08)" : "transparent" }}>
                  {c.label}
                </span>
              ))}
            </div>
          </div>

          {/* Code card */}
          <div style={{ position: "absolute", bottom: 80, right: -10, left: 80, background: "#fff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 16, boxShadow: "0 20px 60px rgba(0,0,0,0.08),0 8px 24px rgba(0,0,0,0.05)", padding: "16px 20px", backdropFilter: "blur(10px)", animation: "float2 7s ease-in-out infinite 1s" }}>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 12, lineHeight: 1.8 }}>
              <div style={{ color: "#86868b" }}><span style={{ color: "#4f46e5" }}>const</span> dev = {"{"}</div>
              <div style={{ color: "#86868b" }}>&nbsp;&nbsp;name: <span style={{ color: "#e67e22" }}>&quot;Vamshi&quot;</span>,</div>
              <div style={{ color: "#86868b" }}>&nbsp;&nbsp;role: <span style={{ color: "#e67e22" }}>&quot;Full-Stack&quot;</span>,</div>
              <div style={{ color: "#86868b" }}>&nbsp;&nbsp;ready: <span style={{ color: "#059669" }}>true</span></div>
              <div style={{ color: "#86868b" }}>{"}"}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "#86868b", animation: "bounce 2s ease-in-out infinite" }}>
        <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom,rgba(0,0,0,0.07),transparent)" }} />
        <span>scroll</span>
      </div>

      {/* Responsive style for grid */}
      <style>{`
        .hero-grid-responsive { grid-template-columns: 1fr 1fr; }
        @media (max-width: 900px) {
          .hero-grid-responsive { grid-template-columns: 1fr !important; gap: 48px !important; }
          .hero-visual-hide { display: none; }
        }
      `}</style>
    </section>
  );
}
