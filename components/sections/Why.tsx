"use client";
import { useEffect, useRef } from "react";
import { WHY_CARDS } from "@/data/portfolio";

function Reveal({ children, delay=0 }: { children:React.ReactNode; delay?:number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(()=>{const el=ref.current;if(!el)return;const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting){el.style.opacity="1";el.style.transform="none";}},{threshold:0.12});obs.observe(el);return()=>obs.disconnect();},[]);
  return <div ref={ref} style={{opacity:0,transform:"translateY(28px)",transition:`opacity 0.7s cubic-bezier(.22,1,.36,1) ${delay}s,transform 0.7s cubic-bezier(.22,1,.36,1) ${delay}s`}}>{children}</div>;
}

export function Why() {
  return (
    <section id="why" style={{ background:"#fff", padding:"120px 0" }}>
      <div style={{ maxWidth:1160, margin:"0 auto", padding:"0 24px" }}>
        <Reveal>
          <span style={{ display:"inline-flex",alignItems:"center",gap:8,fontSize:12,fontWeight:500,letterSpacing:"0.08em",textTransform:"uppercase",color:"#4f46e5",background:"rgba(79,70,229,0.08)",padding:"6px 14px",borderRadius:99,border:"1px solid rgba(79,70,229,0.15)"}}>
            <span style={{width:5,height:5,borderRadius:"50%",background:"#4f46e5",display:"block"}}/>Why Me
          </span>
        </Reveal>
        <Reveal delay={0.1}><h2 style={{fontFamily:"'Instrument Serif',Georgia,serif",fontSize:"clamp(36px,5vw,56px)",fontWeight:400,lineHeight:1.15,color:"#0a0a0a",marginTop:16}}>What sets me apart</h2></Reveal>
        <Reveal delay={0.2}><p style={{fontSize:17,color:"#86868b",lineHeight:1.7,maxWidth:520,marginTop:12}}>Not just a developer — a product-minded engineer who cares about the full picture.</p></Reveal>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20, marginTop:56 }} className="why-grid-responsive">
          {WHY_CARDS.map((card, i) => (
            <Reveal key={card.title} delay={0.1 * (i % 3 + 1)}>
              <div
                style={{ background:"#fafafa", border:"1px solid rgba(0,0,0,0.07)", borderRadius:24, padding:"28px 28px 32px", transition:"all 0.35s cubic-bezier(.22,1,.36,1)", position:"relative", overflow:"hidden", cursor:"default" }}
                onMouseEnter={e => { const el=e.currentTarget; el.style.borderColor="rgba(79,70,229,0.25)"; el.style.transform="translateY(-4px)"; el.style.boxShadow="0 20px 60px rgba(0,0,0,0.08),0 8px 24px rgba(0,0,0,0.05)"; (el.querySelector(".why-glow") as HTMLElement)!.style.opacity="1"; }}
                onMouseLeave={e => { const el=e.currentTarget; el.style.borderColor="rgba(0,0,0,0.07)"; el.style.transform="translateY(0)"; el.style.boxShadow="none"; (el.querySelector(".why-glow") as HTMLElement)!.style.opacity="0"; }}
              >
                <div className="why-glow" style={{ position:"absolute", inset:0, background:"linear-gradient(135deg,rgba(79,70,229,0.15) 0%,transparent 60%)", opacity:0, transition:"opacity 0.35s", pointerEvents:"none" }} />
                <div style={{ position:"relative", zIndex:1 }}>
                  <div style={{ width:44, height:44, borderRadius:12, background:"rgba(79,70,229,0.08)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, marginBottom:18 }}>{card.icon}</div>
                  <div style={{ fontSize:17, fontWeight:500, color:"#0a0a0a", marginBottom:8 }}>{card.title}</div>
                  <div style={{ fontSize:14, color:"#86868b", lineHeight:1.7 }}>{card.description}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:900px){.why-grid-responsive{grid-template-columns:1fr 1fr!important;}}@media(max-width:600px){.why-grid-responsive{grid-template-columns:1fr!important;}}`}</style>
    </section>
  );
}
