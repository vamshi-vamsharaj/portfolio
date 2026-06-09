"use client";
import { useEffect, useRef } from "react";
import { TIMELINE } from "@/data/portfolio";

function Reveal({ children, delay=0, style={} }: { children:React.ReactNode; delay?:number; style?:React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(()=>{const el=ref.current;if(!el)return;const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting){el.style.opacity="1";el.style.transform="none";}},{threshold:0.12});obs.observe(el);return()=>obs.disconnect();},[]);
  return <div ref={ref} style={{opacity:0,transform:"translateY(28px)",transition:`opacity 0.7s cubic-bezier(.22,1,.36,1) ${delay}s,transform 0.7s cubic-bezier(.22,1,.36,1) ${delay}s`,...style}}>{children}</div>;
}

export function Experience() {
  return (
    <section id="experience" style={{ background:"#fafafa", padding:"120px 0" }}>
      <div style={{ maxWidth:1160, margin:"0 auto", padding:"0 24px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"start" }} className="exp-grid-responsive">
          <div>
            <Reveal>
              <span style={{ display:"inline-flex",alignItems:"center",gap:8,fontSize:12,fontWeight:500,letterSpacing:"0.08em",textTransform:"uppercase",color:"#4f46e5",background:"rgba(79,70,229,0.08)",padding:"6px 14px",borderRadius:99,border:"1px solid rgba(79,70,229,0.15)"}}>
                <span style={{width:5,height:5,borderRadius:"50%",background:"#4f46e5",display:"block"}}/>Journey
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 style={{fontFamily:"'Instrument Serif',Georgia,serif",fontSize:"clamp(36px,5vw,56px)",fontWeight:400,lineHeight:1.15,color:"#0a0a0a",marginTop:16}}>Experience &amp;<br/>Education</h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p style={{fontSize:17,color:"#86868b",lineHeight:1.7,maxWidth:520,marginTop:12}}>Building experience across the full stack, one project at a time.</p>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <div style={{ position:"relative", marginTop:0 }}>
              {/* Timeline line */}
              <div style={{ position:"absolute", left:0, top:0, bottom:0, width:1, background:"linear-gradient(to bottom,transparent,rgba(0,0,0,0.07) 10%,rgba(0,0,0,0.07) 90%,transparent)" }} />
              {TIMELINE.map((item) => (
                <div key={item.date} style={{ paddingLeft:48, paddingBottom:56, position:"relative" }}>
                  <div style={{ position:"absolute", left:-6, top:4, width:13, height:13, borderRadius:"50%", background:"#4f46e5", border:"2px solid #fafafa", boxShadow:"0 0 0 3px rgba(79,70,229,0.08)" }} />
                  <div style={{ fontFamily:"'Geist Mono',monospace", fontSize:12, color:"#86868b", marginBottom:8 }}>{item.date}</div>
                  <div style={{ fontFamily:"'Instrument Serif',Georgia,serif", fontSize:24, color:"#0a0a0a", marginBottom:4 }}>{item.role}</div>
                  <div style={{ fontSize:14, fontWeight:500, color:"#4f46e5", marginBottom:12 }}>{item.company}</div>
                  <p style={{ fontSize:15, color:"#3a3a3c", lineHeight:1.7, maxWidth:600 }}>{item.description}</p>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginTop:12 }}>
                    {item.tags.map(t=>(
                      <span key={t} style={{ fontSize:11, fontWeight:500, padding:"4px 10px", borderRadius:6, border:"1px solid rgba(0,0,0,0.07)", color:"#3a3a3c" }}>{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
      <style>{`@media(max-width:900px){.exp-grid-responsive{grid-template-columns:1fr!important;gap:48px!important;}}`}</style>
    </section>
  );
}
