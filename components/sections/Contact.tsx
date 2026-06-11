"use client";
import { useRef, useState, useEffect } from "react";
import { CONTACT_ENTRIES } from "@/data/portfolio";
import { EMAILJS_PUBLIC_KEY, EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID } from "@/constants";

function Reveal({ children, delay=0, style={} }: { children:React.ReactNode; delay?:number; style?:React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(()=>{const el=ref.current;if(!el)return;const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting){el.style.opacity="1";el.style.transform="none";}},{threshold:0.12});obs.observe(el);return()=>obs.disconnect();},[]);
  return <div ref={ref} style={{opacity:0,transform:"translateY(28px)",transition:`opacity 0.7s cubic-bezier(.22,1,.36,1) ${delay}s,transform 0.7s cubic-bezier(.22,1,.36,1) ${delay}s`,...style}}>{children}</div>;
}

type Status = "idle"|"sending"|"success"|"error";

const inputStyle: React.CSSProperties = {
  fontFamily:"'DM Sans',system-ui,sans-serif", fontSize:15, color:"#0a0a0a",
  background:"#fafafa", border:"1px solid rgba(0,0,0,0.07)", borderRadius:10,
  padding:"12px 16px", outline:"none", transition:"all 0.2s", resize:"none" as const, width:"100%",
  display:"block",
};

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const emailjs = await import("@emailjs/browser");
      emailjs.init(EMAILJS_PUBLIC_KEY);
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current!);
      setStatus("success");
      formRef.current?.reset();
      setTimeout(() => setStatus("idle"), 2500);
    } catch (err) {
      console.error(err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 2500);
    }
  };

  const btnLabel   = { idle:"Send Message →", sending:"Sending...", success:"Message Sent ✓", error:"Failed to Send" }[status];
  const btnBg      = { idle:"#0a0a0a", sending:"#0a0a0a", success:"#16a34a", error:"#dc2626" }[status];
  const btnShadow  = { idle:"0 2px 12px rgba(0,0,0,0.15)", sending:"0 2px 12px rgba(0,0,0,0.15)", success:"0 8px 24px rgba(22,163,74,0.35)", error:"0 8px 24px rgba(220,38,38,0.35)" }[status];

  return (
    <section id="contact" style={{ background:"#fff", padding:"120px 0" }}>
      <div style={{ maxWidth:1160, margin:"0 auto", padding:"0 24px" }}>

        {/* Centred heading */}
        <div style={{ textAlign:"center", maxWidth:560, margin:"0 auto 60px" }}>
          <Reveal style={{ display:"flex", justifyContent:"center" }}>
            <span style={{ display:"inline-flex",alignItems:"center",gap:8,fontSize:12,fontWeight:500,letterSpacing:"0.08em",textTransform:"uppercase",color:"#4f46e5",background:"rgba(79,70,229,0.08)",padding:"6px 14px",borderRadius:99,border:"1px solid rgba(79,70,229,0.15)"}}>
              <span style={{width:5,height:5,borderRadius:"50%",background:"#4f46e5",display:"block"}}/>Let&apos;s Build Together
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 style={{fontFamily:"'Instrument Serif',Georgia,serif",fontSize:"clamp(36px,5vw,56px)",fontWeight:400,lineHeight:1.15,color:"#0a0a0a",marginTop:16}}>
              Ready to start<br />a <em style={{fontStyle:"italic"}}>project?</em>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p style={{fontSize:17,color:"#86868b",lineHeight:1.7,maxWidth:440,margin:"12px auto 0"}}>
              Whether you need a full-stack SaaS, a polished web app, or just a great developer on your team — I&apos;m open to work.
            </p>
          </Reveal>
        </div>

        {/* Grid */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:60 }} className="contact-grid-responsive">

          {/* Contact links */}
          <Reveal>
            <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
              {CONTACT_ENTRIES.map(entry => (
                <a key={entry.label} href={entry.href}
                  target={entry.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                  style={{ display:"flex", alignItems:"center", gap:16, background:"#fafafa", border:"1px solid rgba(0,0,0,0.07)", borderRadius:16, padding:"16px 20px", textDecoration:"none", transition:"all 0.25s" }}
                  onMouseEnter={e => { const el=e.currentTarget; el.style.borderColor="rgba(79,70,229,0.25)"; el.style.boxShadow="0 4px 16px rgba(0,0,0,0.06)"; el.style.transform="translateX(4px)"; (el.querySelector(".contact-arrow") as HTMLElement)!.style.transform="translateX(3px)"; (el.querySelector(".contact-arrow") as HTMLElement)!.style.color="#4f46e5"; }}
                  onMouseLeave={e => { const el=e.currentTarget; el.style.borderColor="rgba(0,0,0,0.07)"; el.style.boxShadow="none"; el.style.transform="translateX(0)"; (el.querySelector(".contact-arrow") as HTMLElement)!.style.transform="translateX(0)"; (el.querySelector(".contact-arrow") as HTMLElement)!.style.color="#86868b"; }}
                >
                  <div style={{ width:40, height:40, borderRadius:10, background:"rgba(79,70,229,0.08)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{entry.icon}</div>
                  <div style={{ minWidth:0, flex:1 }}>
                    <div style={{ fontSize:12, color:"#86868b", marginBottom:2 }}>{entry.label}</div>
                    <div style={{ fontSize:14, fontWeight:500, color:"#0a0a0a", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{entry.value}</div>
                  </div>
                  <span className="contact-arrow" style={{ marginLeft:"auto", color:"#86868b", fontSize:16, transition:"all 0.2s", flexShrink:0 }}>→</span>
                </a>
              ))}
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.2}>
            <form ref={formRef} onSubmit={handleSubmit} style={{ display:"flex", flexDirection:"column", gap:16 }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }} className="form-row-responsive">
                <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                  <label style={{ fontSize:13, fontWeight:500, color:"#3a3a3c" }}>Name</label>
                  <input name="from_name" type="text" placeholder="Your name" required style={inputStyle}
                    onFocus={e => { e.target.style.borderColor="#4f46e5"; e.target.style.boxShadow="0 0 0 3px rgba(79,70,229,0.1)"; e.target.style.background="#fff"; }}
                    onBlur={e  => { e.target.style.borderColor="rgba(0,0,0,0.07)"; e.target.style.boxShadow="none"; e.target.style.background="#fafafa"; }}
                  />
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                  <label style={{ fontSize:13, fontWeight:500, color:"#3a3a3c" }}>Email</label>
                  <input name="from_email" type="email" placeholder="your@email.com" required style={inputStyle}
                    onFocus={e => { e.target.style.borderColor="#4f46e5"; e.target.style.boxShadow="0 0 0 3px rgba(79,70,229,0.1)"; e.target.style.background="#fff"; }}
                    onBlur={e  => { e.target.style.borderColor="rgba(0,0,0,0.07)"; e.target.style.boxShadow="none"; e.target.style.background="#fafafa"; }}
                  />
                </div>
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                <label style={{ fontSize:13, fontWeight:500, color:"#3a3a3c" }}>Subject</label>
                <input name="subject" type="text" placeholder="What's this about?" required style={inputStyle}
                  onFocus={e => { e.target.style.borderColor="#4f46e5"; e.target.style.boxShadow="0 0 0 3px rgba(79,70,229,0.1)"; e.target.style.background="#fff"; }}
                  onBlur={e  => { e.target.style.borderColor="rgba(0,0,0,0.07)"; e.target.style.boxShadow="none"; e.target.style.background="#fafafa"; }}
                />
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                <label style={{ fontSize:13, fontWeight:500, color:"#3a3a3c" }}>Message</label>
                <textarea name="message" placeholder="Tell me about your project..." required rows={5}
                  style={{ ...inputStyle, height:120 }}
                  onFocus={e => { e.target.style.borderColor="#4f46e5"; e.target.style.boxShadow="0 0 0 3px rgba(79,70,229,0.1)"; e.target.style.background="#fff"; }}
                  onBlur={e  => { e.target.style.borderColor="rgba(0,0,0,0.07)"; e.target.style.boxShadow="none"; e.target.style.background="#fafafa"; }}
                />
              </div>
              <button type="submit" disabled={status==="sending"}
                style={{ display:"inline-flex", alignItems:"center", justifyContent:"center", fontSize:15, fontWeight:500, color:"white", background:btnBg, padding:"14px 24px", borderRadius:12, border:"none", cursor:status==="sending"?"not-allowed":"pointer", transition:"all 0.25s", boxShadow:btnShadow, width:"100%", opacity:status==="sending"?0.8:1 }}>
                {btnLabel}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
      <style>{`
        @media(max-width:900px){.contact-grid-responsive{grid-template-columns:1fr!important;gap:48px!important;}}
        @media(max-width:600px){.form-row-responsive{grid-template-columns:1fr!important;}}
      `}</style>
    </section>
  );
}
