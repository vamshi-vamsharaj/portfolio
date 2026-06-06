"use client";
import { CONTACT_ENTRIES } from "@/data/portfolio";

const NAV    = ["#about","#skills","#projects","#experience"];
const LABELS = ["About","Skills","Projects","Experience"];
const PROJECTS = [
  { label:"LocalGig",  href:"https://localgig.vercel.app/" },
  { label:"ApplyFlow", href:"https://applyflow-iota.vercel.app" },
  { label:"AI Notes",  href:"https://ai-notes-workspace-pi.vercel.app/dashboard" },
  { label:"Lead CRM",  href:"https://leadflow-sigma-ten.vercel.app/" },
];

export function Footer() {
  return (
    <footer style={{ background:"#fafafa", borderTop:"1px solid rgba(0,0,0,0.07)", paddingTop:56, paddingBottom:32 }}>
      <div style={{ maxWidth:1160, margin:"0 auto", padding:"0 24px" }}>

        {/* 4-col grid */}
        <div style={{ display:"grid", gridTemplateColumns:"1.5fr 1fr 1fr 1fr", gap:40, marginBottom:48 }}
          className="footer-grid-responsive">
          {/* Brand */}
          <div>
            <div style={{ fontFamily:"'Instrument Serif',Georgia,serif", fontSize:22, color:"#0a0a0a", marginBottom:10 }}>
              V<span style={{ color:"#4f46e5" }}>.</span>S
            </div>
            <p style={{ fontSize:14, color:"#86868b", lineHeight:1.7, maxWidth:240 }}>
              Full-Stack Developer crafting premium web experiences and scalable SaaS products from Hyderabad, India.
            </p>
          </div>

          {/* Navigate */}
          <div>
            <div style={{ fontSize:13, fontWeight:500, color:"#0a0a0a", marginBottom:16, letterSpacing:"0.03em" }}>Navigate</div>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {NAV.map((h,i)=>(
                <a key={h} href={h} style={{ fontSize:14, color:"#86868b", textDecoration:"none", transition:"color 0.2s" }}
                  onMouseEnter={e=>(e.currentTarget.style.color="#0a0a0a")}
                  onMouseLeave={e=>(e.currentTarget.style.color="#86868b")}>{LABELS[i]}</a>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <div style={{ fontSize:13, fontWeight:500, color:"#0a0a0a", marginBottom:16, letterSpacing:"0.03em" }}>Projects</div>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {PROJECTS.map(p=>(
                <a key={p.label} href={p.href} target="_blank" rel="noreferrer"
                  style={{ fontSize:14, color:"#86868b", textDecoration:"none", transition:"color 0.2s" }}
                  onMouseEnter={e=>(e.currentTarget.style.color="#0a0a0a")}
                  onMouseLeave={e=>(e.currentTarget.style.color="#86868b")}>{p.label}</a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <div style={{ fontSize:13, fontWeight:500, color:"#0a0a0a", marginBottom:16, letterSpacing:"0.03em" }}>Connect</div>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {CONTACT_ENTRIES.map(e=>(
                <a key={e.label} href={e.href}
                  target={e.href.startsWith("http")?"_blank":undefined} rel="noreferrer"
                  style={{ fontSize:14, color:"#86868b", textDecoration:"none", transition:"color 0.2s" }}
                  onMouseEnter={ev=>(ev.currentTarget.style.color="#0a0a0a")}
                  onMouseLeave={ev=>(ev.currentTarget.style.color="#86868b")}>{e.label}</a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", paddingTop:24, borderTop:"1px solid rgba(0,0,0,0.07)" }}>
          <span style={{ fontSize:13, color:"#86868b" }}>© 2025 Vamshi Shyamala. Built with care.</span>
          <div style={{ display:"flex", gap:10 }}>
            {[
              { label:"GH", href:"https://github.com/vamshi-vamsharaj" },
              { label:"LI", href:"https://linkedin.com/in/vamshi-shyamala" },
              { label:"✉",  href:"mailto:vamshivamsharaj123@gmail.com" },
            ].map(s=>(
              <a key={s.label} href={s.href}
                target={s.href.startsWith("http")?"_blank":undefined} rel="noreferrer"
                style={{ width:34, height:34, borderRadius:8, border:"1px solid rgba(0,0,0,0.07)", background:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, color:"#3a3a3c", textDecoration:"none", transition:"all 0.2s" }}
                onMouseEnter={e=>{const el=e.currentTarget;el.style.borderColor="rgba(79,70,229,0.3)";el.style.color="#4f46e5";el.style.background="rgba(79,70,229,0.08)";}}
                onMouseLeave={e=>{const el=e.currentTarget;el.style.borderColor="rgba(0,0,0,0.07)";el.style.color="#3a3a3c";el.style.background="#fff";}}
              >{s.label}</a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){.footer-grid-responsive{grid-template-columns:1fr 1fr!important;}}
        @media(max-width:600px){.footer-grid-responsive{grid-template-columns:1fr!important;}}
      `}</style>
    </footer>
  );
}
