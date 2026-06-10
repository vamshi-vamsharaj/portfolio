"use client";
import { useEffect, useRef } from "react";
import { PROJECTS } from "@/data/portfolio";
import { LocalGigMockup }  from "@/components/projects/LocalGigMockup";
import { ApplyFlowMockup } from "@/components/projects/ApplyFlowMockup";
import { AINotesMockup }   from "@/components/projects/AINotesMockup";
import { CRMMockup }       from "@/components/projects/CRMMockup";

const MOCKUPS: Record<string, React.ComponentType> = {
  localgig:  LocalGigMockup,
  applyflow: ApplyFlowMockup,
  ainotes:   AINotesMockup,
  crm:       CRMMockup,
};

/* exact background gradients from original CSS */
const BG: Record<string, string> = {
  localgig:  "linear-gradient(145deg,#f0f7ff 0%,#e8f0fe 50%,#eef4ff 100%)",
  applyflow: "linear-gradient(145deg,#fafafa 0%,#f4f4f8 50%,#f0f0f8 100%)",
  ainotes:   "linear-gradient(145deg,#0d0d14 0%,#111118 60%,#0f0f1a 100%)",
  crm:       "linear-gradient(145deg,#0c0c12 0%,#10101a 60%,#0e0e18 100%)",
};

/* number colour from original */
const NUM_STYLE: Record<string, React.CSSProperties> = {
  localgig:  { color:"rgba(30,41,59,0.25)" },
  applyflow: { color:"rgba(30,41,59,0.25)" },
  ainotes:   { color:"rgba(255,255,255,0.35)" },
  crm:       { color:"rgba(255,255,255,0.35)" },
};

function Reveal({ children, delay=0 }: { children:React.ReactNode; delay?:number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const el=ref.current; if(!el) return;
    const obs=new IntersectionObserver(([e])=>{
      if(e.isIntersecting){el.style.opacity="1";el.style.transform="none";}
    },{threshold:0.08});
    obs.observe(el); return ()=>obs.disconnect();
  },[]);
  return (
    <div ref={ref} style={{opacity:0,transform:"translateY(28px)",transition:`opacity 0.7s cubic-bezier(.22,1,.36,1) ${delay}s,transform 0.7s cubic-bezier(.22,1,.36,1) ${delay}s`}}>
      {children}
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" style={{ background:"#fff", padding:"120px 0" }}>
      <div style={{ maxWidth:1160, margin:"0 auto", padding:"0 24px" }}>

        {/* Header */}
        <Reveal>
          <span style={{ display:"inline-flex",alignItems:"center",gap:8,fontSize:12,fontWeight:500,letterSpacing:"0.08em",textTransform:"uppercase",color:"#4f46e5",background:"rgba(79,70,229,0.08)",padding:"6px 14px",borderRadius:99,border:"1px solid rgba(79,70,229,0.15)" }}>
            <span style={{width:5,height:5,borderRadius:"50%",background:"#4f46e5",display:"block"}}/>Featured Work
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 style={{fontFamily:"'Instrument Serif',Georgia,serif",fontSize:"clamp(36px,5vw,56px)",fontWeight:400,lineHeight:1.15,color:"#0a0a0a",marginTop:16}}>
            Products I&apos;ve built
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p style={{fontSize:17,color:"#86868b",lineHeight:1.7,maxWidth:520,marginTop:12}}>
            End-to-end SaaS platforms and web applications built for real-world use.
          </p>
        </Reveal>

        {/* Projects list */}
        <div style={{ display:"flex", flexDirection:"column", gap:80, marginTop:60 }}>
          {PROJECTS.map((project) => {
            const Mockup  = MOCKUPS[project.id];
            const reverse = project.reverse;

            return (
              <Reveal key={project.id}>
                {/* Outer wrapper — uses direction:rtl trick exactly like original */}
                <div
                  className="project-item-grid"
                  style={{
                    display:"grid",
                    gridTemplateColumns:"1fr 1fr",
                    gap:60,
                    alignItems:"center",
                    direction: reverse ? "rtl" : "ltr",
                  }}
                >
                  {/* Visual */}
                  <div
                    style={{
                      aspectRatio:"16/10",
                      borderRadius:24,
                      border:"1px solid rgba(0,0,0,0.07)",
                      boxShadow:"0 40px 100px rgba(0,0,0,0.10),0 16px 40px rgba(0,0,0,0.06)",
                      overflow:"hidden",
                      position:"relative",
                      background: BG[project.id],
                      transition:"transform 0.4s cubic-bezier(.22,1,.36,1),box-shadow 0.4s",
                      direction:"ltr",
                    }}
                    onMouseEnter={e => { const el=e.currentTarget; el.style.transform="scale(1.02) translateY(-4px)"; el.style.boxShadow="0 40px 100px rgba(0,0,0,0.12)"; }}
                    onMouseLeave={e => { const el=e.currentTarget; el.style.transform="none"; el.style.boxShadow="0 40px 100px rgba(0,0,0,0.10),0 16px 40px rgba(0,0,0,0.06)"; }}
                  >
                    <Mockup />
                    {/* Project number — bottom-left, exact position from original */}
                    <span style={{ position:"absolute", bottom:14, left:18, fontFamily:"'Geist Mono',monospace", fontSize:11, letterSpacing:"0.05em", zIndex:20, pointerEvents:"none", ...NUM_STYLE[project.id] }}>
                      {project.number}
                    </span>
                  </div>

                  {/* Content — direction reset to ltr */}
                  <div style={{ direction:"ltr" }}>
                    <span style={{ fontFamily:"'Geist Mono',monospace", fontSize:11, color:"#86868b", letterSpacing:"0.05em", marginBottom:8, display:"block" }}>{project.tag}</span>
                    <h3 style={{ fontFamily:"'Instrument Serif',Georgia,serif", fontSize:"clamp(28px,3.5vw,40px)", lineHeight:1.2, color:"#0a0a0a", marginBottom:12 }}>{project.name}</h3>
                    <p style={{ fontSize:16, color:"#3a3a3c", lineHeight:1.7, marginBottom:20 }}>{project.description}</p>

                    <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:24 }}>
                      {project.features.map(f => (
                        <div key={f} style={{ display:"flex", alignItems:"flex-start", gap:10, fontSize:14, color:"#3a3a3c" }}>
                          <span style={{ color:"#4f46e5", fontSize:13, flexShrink:0, marginTop:2 }}>→</span>
                          {f}
                        </div>
                      ))}
                    </div>

                    <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:24 }}>
                      {project.stack.map(s => (
                        <span key={s} style={{ fontSize:12, fontWeight:500, padding:"4px 10px", borderRadius:6, background:"#fafafa", border:"1px solid rgba(0,0,0,0.07)", color:"#3a3a3c" }}>{s}</span>
                      ))}
                    </div>

                    <div style={{ display:"flex", gap:12 }}>
                      <a href={project.github} target="_blank" rel="noreferrer"
                        style={{ display:"inline-flex",alignItems:"center",gap:8,fontSize:13,fontWeight:500,color:"#0a0a0a",background:"#fff",padding:"9px 18px",borderRadius:12,textDecoration:"none",border:"1px solid rgba(0,0,0,0.07)",transition:"all 0.25s cubic-bezier(.22,1,.36,1)",boxShadow:"0 1px 3px rgba(0,0,0,0.06)" }}
                        onMouseEnter={e=>{const el=e.currentTarget;el.style.borderColor="rgba(79,70,229,0.3)";el.style.background="rgba(79,70,229,0.04)";el.style.transform="translateY(-2px)";el.style.boxShadow="0 4px 16px rgba(0,0,0,0.06)";}}
                        onMouseLeave={e=>{const el=e.currentTarget;el.style.borderColor="rgba(0,0,0,0.07)";el.style.background="#fff";el.style.transform="translateY(0)";el.style.boxShadow="0 1px 3px rgba(0,0,0,0.06)";}}
                      >GitHub ↗</a>
                      <a href={project.demo} target="_blank" rel="noreferrer"
                        style={{ display:"inline-flex",alignItems:"center",gap:8,fontSize:13,fontWeight:500,color:"white",background:"#0a0a0a",padding:"9px 18px",borderRadius:12,textDecoration:"none",border:"none",cursor:"pointer",transition:"all 0.25s cubic-bezier(.22,1,.36,1)",boxShadow:"0 2px 12px rgba(0,0,0,0.15)" }}
                        onMouseEnter={e=>{const el=e.currentTarget;el.style.background="#4f46e5";el.style.transform="translateY(-2px)";el.style.boxShadow="0 8px 24px rgba(79,70,229,0.35)";}}
                        onMouseLeave={e=>{const el=e.currentTarget;el.style.background="#0a0a0a";el.style.transform="translateY(0)";el.style.boxShadow="0 2px 12px rgba(0,0,0,0.15)";}}
                      >Live Demo ↗</a>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <style>{`
        @media(max-width:900px){
          .project-item-grid{
            grid-template-columns:1fr!important;
            direction:ltr!important;
            gap:32px!important;
          }
        }
      `}</style>
    </section>
  );
}
