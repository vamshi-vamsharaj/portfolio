"use client";
import { useState, useEffect, useRef } from "react";
import { SKILL_TABS } from "@/data/portfolio";

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.style.opacity="1"; el.style.transform="none"; } }, { threshold: 0.12 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return <div ref={ref} style={{ opacity:0, transform:"translateY(28px)", transition:`opacity 0.7s cubic-bezier(.22,1,.36,1) ${delay}s, transform 0.7s cubic-bezier(.22,1,.36,1) ${delay}s` }}>{children}</div>;
}

export function Skills() {
  const [active, setActive] = useState("frontend");
  const tab = SKILL_TABS.find(t => t.id === active)!;

  return (
    <section id="skills" style={{ background: "#fafafa", padding: "120px 0" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 24px" }}>
        <Reveal>
          <span style={{ display:"inline-flex", alignItems:"center", gap:8, fontSize:12, fontWeight:500, letterSpacing:"0.08em", textTransform:"uppercase", color:"#4f46e5", background:"rgba(79,70,229,0.08)", padding:"6px 14px", borderRadius:99, border:"1px solid rgba(79,70,229,0.15)" }}>
            <span style={{ width:5, height:5, borderRadius:"50%", background:"#4f46e5", display:"block" }}/>Tech Stack
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 style={{ fontFamily:"'Instrument Serif',Georgia,serif", fontSize:"clamp(36px,5vw,56px)", fontWeight:400, lineHeight:1.15, color:"#0a0a0a", marginTop:16 }}>Tools I build with</h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p style={{ fontSize:17, color:"#86868b", lineHeight:1.7, maxWidth:520, marginTop:12 }}>A curated set of technologies I use to craft performant, modern applications end-to-end.</p>
        </Reveal>

        {/* Tabs */}
        <Reveal delay={0.3}>
          <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginTop:40, marginBottom:32 }}>
            {SKILL_TABS.map(t => (
              <button key={t.id} onClick={() => setActive(t.id)}
                style={{ fontSize:14, fontWeight:500, padding:"8px 18px", borderRadius:10, cursor:"pointer", transition:"all 0.2s",
                  background: t.id===active ? "#0a0a0a" : "#fff",
                  color:      t.id===active ? "white" : "#3a3a3c",
                  border:     t.id===active ? "1px solid transparent" : "1px solid rgba(0,0,0,0.07)",
                  boxShadow:  t.id===active ? "0 2px 8px rgba(0,0,0,0.15)" : "none",
                }}>
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Skills grid */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(120px,1fr))", gap:12 }}>
          {tab.skills.map(skill => (
            <div key={skill.name}
              style={{ background:"#fff", border:"1px solid rgba(0,0,0,0.07)", borderRadius:10, padding:"14px 16px", display:"flex", flexDirection:"column", alignItems:"center", gap:8, transition:"all 0.25s", cursor:"default", textAlign:"center" }}
              onMouseEnter={e => { const el=e.currentTarget; el.style.borderColor="rgba(79,70,229,0.25)"; el.style.boxShadow="0 4px 20px rgba(79,70,229,0.1)"; el.style.transform="translateY(-2px)"; }}
              onMouseLeave={e => { const el=e.currentTarget; el.style.borderColor="rgba(0,0,0,0.07)"; el.style.boxShadow="none"; el.style.transform="translateY(0)"; }}
            >
              <span style={{ fontSize:24 }}>{skill.icon}</span>
              <span style={{ fontSize:13, fontWeight:500, color:"#3a3a3c" }}>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
