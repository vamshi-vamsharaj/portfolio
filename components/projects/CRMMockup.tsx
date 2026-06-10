export function CRMMockup() {
  const rows = [
    { av:"R",  bg:"#22c55e", name:"ravi",       source:"WhatsApp", sBg:"rgba(34,197,94,0.1)",  sC:"#4ade80", status:"Converted", stBg:"rgba(34,197,94,0.15)",  stC:"#4ade80", time:"7h ago"  },
    { av:"V",  bg:"#4f46e5", name:"Vamshi",     source:"Call",     sBg:"rgba(99,102,241,0.1)", sC:"#818cf8", status:"Converted", stBg:"rgba(34,197,94,0.15)",  stC:"#4ade80", time:"16h ago" },
    { av:"AS", bg:"#f59e0b", name:"Anita Singh", source:"WhatsApp",sBg:"rgba(34,197,94,0.1)",  sC:"#4ade80", status:"New",       stBg:"rgba(234,179,8,0.15)", stC:"#fbbf24", time:"1d ago"  },
  ];

  return (
    <>
      {/* ::before glow */}
      <div style={{ position:"absolute", top:-50, right:-30, width:260, height:260, borderRadius:"50%", background:"radial-gradient(circle,rgba(79,70,229,0.18) 0%,transparent 65%)", pointerEvents:"none", zIndex:0 }}/>
      {/* ::after glow */}
      <div style={{ position:"absolute", bottom:-50, left:10, width:200, height:200, borderRadius:"50%", background:"radial-gradient(circle,rgba(16,185,129,0.08) 0%,transparent 65%)", pointerEvents:"none", zIndex:0 }}/>

      {/* Floating: pipeline */}
      <div style={{ position:"absolute", top:10, left:-8, background:"rgba(15,14,25,0.97)", backdropFilter:"blur(12px)", border:"1px solid rgba(79,70,229,0.3)", borderRadius:10, padding:"9px 12px", boxShadow:"0 4px 20px rgba(0,0,0,0.5),0 0 20px rgba(79,70,229,0.12)", zIndex:10, animation:"crm-float-c1 6s ease-in-out infinite 0.5s", minWidth:105 }}>
        <div style={{ fontFamily:"'Geist Mono',monospace", fontSize:7, color:"rgba(129,140,248,0.8)", textTransform:"uppercase", letterSpacing:"0.06em", marginBottom:5 }}>Pipeline</div>
        <div style={{ display:"flex", gap:10 }}>
          <div><div style={{ fontFamily:"'Instrument Serif',Georgia,serif", fontSize:16, color:"#818cf8", lineHeight:1 }}>33%</div><div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, color:"rgba(255,255,255,0.3)" }}>Convert rate</div></div>
          <div><div style={{ fontFamily:"'Instrument Serif',Georgia,serif", fontSize:16, color:"#10b981", lineHeight:1 }}>4</div><div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, color:"rgba(255,255,255,0.3)" }}>Converted</div></div>
        </div>
      </div>

      {/* Floating: recent activity */}
      <div style={{ position:"absolute", bottom:10, right:-8, background:"rgba(15,14,25,0.97)", backdropFilter:"blur(12px)", border:"1px solid rgba(79,70,229,0.3)", borderRadius:10, padding:"9px 12px", boxShadow:"0 4px 20px rgba(0,0,0,0.5),0 0 20px rgba(79,70,229,0.1)", zIndex:10, animation:"crm-float-c2 8s ease-in-out infinite 1.5s", minWidth:125 }}>
        <div style={{ fontFamily:"'Geist Mono',monospace", fontSize:7, color:"rgba(129,140,248,0.8)", textTransform:"uppercase", letterSpacing:"0.06em", marginBottom:6 }}>Recent Leads</div>
        {[
          { av:"R",  bg:"#22c55e", name:"ravi",       desc:"WhatsApp · 7h ago",  badge:"Conv.", bb:"rgba(34,197,94,0.15)",  bc:"#4ade80" },
          { av:"V",  bg:"#4f46e5", name:"Vamshi",     desc:"Call · 16h ago",     badge:"Conv.", bb:"rgba(34,197,94,0.15)",  bc:"#4ade80" },
          { av:"AS", bg:"#f59e0b", name:"Anita Singh", desc:"WhatsApp · 1d ago", badge:"New",   bb:"rgba(234,179,8,0.15)", bc:"#fbbf24" },
        ].map(a=>(
          <div key={a.name} style={{ display:"flex", alignItems:"center", gap:5, padding:"3px 0", borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ width:16, height:16, borderRadius:"50%", background:a.bg, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'DM Sans',sans-serif", fontSize:6.5, fontWeight:700, color:"#fff", flexShrink:0 }}>{a.av}</div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:7.5, fontWeight:600, color:"rgba(255,255,255,0.75)", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{a.name}</div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, color:"rgba(255,255,255,0.3)", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{a.desc}</div>
            </div>
            <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6, fontWeight:600, padding:"1.5px 4px", borderRadius:3, flexShrink:0, background:a.bb, color:a.bc }}>{a.badge}</div>
          </div>
        ))}
      </div>

      {/* Main browser */}
      <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", zIndex:1, padding:14 }}>
        <div style={{ width:"96%", maxWidth:540, background:"#13131c", borderRadius:12, border:"1px solid rgba(255,255,255,0.08)", boxShadow:"0 4px 8px rgba(0,0,0,0.3),0 20px 60px rgba(0,0,0,0.5),0 0 80px rgba(79,70,229,0.08)", overflow:"hidden", animation:"crm-float 7.5s ease-in-out infinite" }}>
          <div style={{ background:"#191923", borderBottom:"1px solid rgba(255,255,255,0.07)", padding:"8px 12px", display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ display:"flex", gap:4 }}><div style={{ width:8, height:8, borderRadius:"50%", background:"#ff5f57" }}/><div style={{ width:8, height:8, borderRadius:"50%", background:"#febc2e" }}/><div style={{ width:8, height:8, borderRadius:"50%", background:"#28c840" }}/></div>
            <div style={{ flex:1, background:"rgba(255,255,255,0.05)", borderRadius:5, height:18, display:"flex", alignItems:"center", padding:"0 8px" }}>
              <span style={{ fontFamily:"'Geist Mono',monospace", fontSize:9, color:"rgba(255,255,255,0.25)" }}>leadflow.io / dashboard</span>
            </div>
          </div>
          <div style={{ display:"flex", height:205 }}>
            {/* Sidebar */}
            <div style={{ width:78, background:"#111119", borderRight:"1px solid rgba(255,255,255,0.06)", padding:"10px 0", display:"flex", flexDirection:"column", flexShrink:0 }}>
              <div style={{ padding:"0 8px 8px", borderBottom:"1px solid rgba(255,255,255,0.06)", marginBottom:6 }}>
                <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                  <div style={{ width:16, height:16, background:"#4f46e5", borderRadius:4, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                  </div>
                  <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:9, fontWeight:700, color:"#fff" }}>Lead<span style={{ color:"#818cf8" }}>Flow</span></span>
                </div>
              </div>
              <div style={{ fontFamily:"'Geist Mono',monospace", fontSize:6, color:"rgba(255,255,255,0.25)", padding:"5px 8px 2px", letterSpacing:"0.08em", textTransform:"uppercase" }}>Menu</div>
              {[{t:"Dashboard",a:true},{t:"Leads",a:false}].map(n=>(
                <div key={n.t} style={{ display:"flex", alignItems:"center", gap:5, padding:"5px 8px", borderRadius:5, margin:"1px 4px", background:n.a?"rgba(79,70,229,0.2)":"transparent" }}>
                  <div style={{ width:5, height:5, borderRadius:"50%", flexShrink:0, background:n.a?"#818cf8":"rgba(255,255,255,0.15)", boxShadow:n.a?"0 0 4px rgba(129,140,248,0.5)":"none" }}/>
                  <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:7.5, color:n.a?"rgba(255,255,255,0.85)":"rgba(255,255,255,0.35)" }}>{n.t}</span>
                </div>
              ))}
            </div>
            {/* Main */}
            <div style={{ flex:1, background:"#0e0e17", display:"flex", flexDirection:"column", padding:10, gap:7, overflow:"hidden" }}>
              <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between" }}>
                <div>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:10, fontWeight:600, color:"rgba(255,255,255,0.85)" }}>Dashboard</div>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:7, color:"rgba(255,255,255,0.3)" }}>Overview of your lead pipeline</div>
                </div>
                <div style={{ width:18, height:18, background:"rgba(255,255,255,0.06)", borderRadius:5, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></svg>
                </div>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:5 }}>
                {[{n:"12",c:"#818cf8",l:"Total Leads"},{n:"3",c:"#10b981",l:"Interested"},{n:"4",c:"#fbbf24",l:"Converted"},{n:"2",c:"#f87171",l:"Not Interested"}].map(s=>(
                  <div key={s.l} style={{ background:"#1a1a26", border:"1px solid rgba(255,255,255,0.07)", borderRadius:6, padding:"6px 7px" }}>
                    <div style={{ fontFamily:"'Instrument Serif',Georgia,serif", fontSize:14, lineHeight:1, color:s.c }}>{s.n}</div>
                    <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, color:"rgba(255,255,255,0.3)", marginTop:1 }}>{s.l}</div>
                  </div>
                ))}
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:5 }}>
                {[{t:"Added this week",v:"8",vs:"",s:"leads in 7 days"},{t:"Conversion rate",v:"33%",vs:"color:#10b981",s:"4 of 12 leads"}].map(c=>(
                  <div key={c.t} style={{ background:"#1a1a26", border:"1px solid rgba(255,255,255,0.07)", borderRadius:6, padding:7 }}>
                    <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, color:"rgba(255,255,255,0.3)", marginBottom:3 }}>{c.t}</div>
                    <div style={{ fontFamily:"'Instrument Serif',Georgia,serif", fontSize:14, color: c.vs?"#10b981":"rgba(255,255,255,0.85)", lineHeight:1 }}>{c.v}</div>
                    <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, color:"rgba(255,255,255,0.3)", marginTop:1 }}>{c.s}</div>
                  </div>
                ))}
              </div>
              {/* Table */}
              <div style={{ flex:1, overflow:"hidden" }}>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:5 }}>
                  <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:8.5, fontWeight:600, color:"rgba(255,255,255,0.7)" }}>Recent Leads</span>
                  <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:7, color:"#818cf8" }}>View all →</span>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"1.5fr 0.8fr 0.8fr 0.7fr", gap:4, padding:"0 6px 4px", borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
                  {["Lead","Source","Status","Added"].map(h=><span key={h} style={{ fontFamily:"'Geist Mono',monospace", fontSize:6, color:"rgba(255,255,255,0.2)", letterSpacing:"0.05em", textTransform:"uppercase" }}>{h}</span>)}
                </div>
                {rows.map(r=>(
                  <div key={r.name} style={{ display:"grid", gridTemplateColumns:"1.5fr 0.8fr 0.8fr 0.7fr", gap:4, padding:"5px 6px", borderBottom:"1px solid rgba(255,255,255,0.04)", alignItems:"center" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                      <div style={{ width:16, height:16, borderRadius:"50%", background:r.bg, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'DM Sans',sans-serif", fontSize:6.5, fontWeight:700, color:"#fff", flexShrink:0 }}>{r.av}</div>
                      <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:7.5, fontWeight:500, color:"rgba(255,255,255,0.75)", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{r.name}</span>
                    </div>
                    <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, padding:"1.5px 5px", borderRadius:4, display:"inline-flex", background:r.sBg, color:r.sC }}>{r.source}</div>
                    <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, fontWeight:600, padding:"1.5px 5px", borderRadius:4, background:r.stBg, color:r.stC }}>{r.status}</div>
                    <span style={{ fontFamily:"'Geist Mono',monospace", fontSize:6.5, color:"rgba(255,255,255,0.25)" }}>{r.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
