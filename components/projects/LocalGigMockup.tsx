export function LocalGigMockup() {
  return (
    <>
      {/* ::before glow — top-right */}
      <div style={{ position:"absolute", top:-60, right:-60, width:280, height:280, borderRadius:"50%", background:"radial-gradient(circle,rgba(59,130,246,0.18) 0%,transparent 70%)", pointerEvents:"none", zIndex:0 }} />
      {/* ::after glow — bottom-left */}
      <div style={{ position:"absolute", bottom:-40, left:20, width:200, height:200, borderRadius:"50%", background:"radial-gradient(circle,rgba(99,102,241,0.12) 0%,transparent 70%)", pointerEvents:"none", zIndex:0 }} />

      {/* Floating: online badge */}
      <div style={{ position:"absolute", top:12, right:10, background:"rgba(255,255,255,0.96)", backdropFilter:"blur(10px)", border:"1px solid rgba(255,255,255,0.9)", borderRadius:99, padding:"4px 9px", display:"flex", alignItems:"center", gap:4, boxShadow:"0 2px 10px rgba(0,0,0,0.07)", zIndex:10, animation:"lg-float-c3 5s ease-in-out infinite 0.8s" }}>
        <span style={{ width:6, height:6, borderRadius:"50%", background:"#22c55e", boxShadow:"0 0 0 2px rgba(34,197,94,0.2)", display:"block", animation:"blink 2s ease-in-out infinite" }} />
        <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:7.5, fontWeight:600, color:"#15803d", whiteSpace:"nowrap" }}>247 tasks live</span>
      </div>

      {/* Floating: stats */}
      <div style={{ position:"absolute", top:12, left:-8, background:"rgba(255,255,255,0.96)", backdropFilter:"blur(10px)", border:"1px solid rgba(255,255,255,0.9)", borderRadius:10, padding:"8px 12px", boxShadow:"0 4px 16px rgba(0,0,0,0.08)", zIndex:10, animation:"lg-float-c1 6s ease-in-out infinite 0.5s" }}>
        <div style={{ fontFamily:"'Geist Mono',monospace", fontSize:7, color:"#6b7280", textTransform:"uppercase", letterSpacing:"0.05em", marginBottom:5 }}>This week</div>
        <div style={{ display:"flex", gap:10 }}>
          <div style={{ display:"flex", flexDirection:"column", gap:1 }}>
            <span style={{ fontFamily:"'Instrument Serif',Georgia,serif", fontSize:15, color:"#1e293b", lineHeight:1 }}>38</span>
            <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, color:"#9ca3af" }}>Tasks</span>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:1 }}>
            <span style={{ fontFamily:"'Instrument Serif',Georgia,serif", fontSize:15, color:"#2563eb", lineHeight:1 }}>₹24k</span>
            <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, color:"#9ca3af" }}>Paid out</span>
          </div>
        </div>
      </div>

      {/* Floating: activity */}
      <div style={{ position:"absolute", bottom:12, right:-6, background:"rgba(255,255,255,0.96)", backdropFilter:"blur(10px)", border:"1px solid rgba(255,255,255,0.9)", borderRadius:10, padding:"8px 10px", boxShadow:"0 4px 16px rgba(0,0,0,0.08)", zIndex:10, animation:"lg-float-c2 8s ease-in-out infinite 1.5s", minWidth:118 }}>
        <div style={{ fontFamily:"'Geist Mono',monospace", fontSize:7, color:"#6b7280", textTransform:"uppercase", letterSpacing:"0.05em", marginBottom:6 }}>Recent Activity</div>
        {[
          { av:"RK", bg:"#2563eb", name:"Raj K.",    desc:"Applied · Garden cleanup",    badge:"New",  badgeBg:"#dbeafe", badgeC:"#1d4ed8" },
          { av:"SP", bg:"#059669", name:"Sneha P.",  desc:"Completed · Delivery",        badge:"Done", badgeBg:"#dcfce7", badgeC:"#15803d" },
          { av:"AM", bg:"#7c3aed", name:"Arjun M.", desc:"Posted · Bedroom painting",   badge:"Live", badgeBg:"#ede9fe", badgeC:"#6d28d9" },
        ].map(a=>(
          <div key={a.av} style={{ display:"flex", alignItems:"center", gap:6, padding:"3px 0", borderBottom:"1px solid rgba(0,0,0,0.05)" }}>
            <div style={{ width:16, height:16, borderRadius:"50%", background:a.bg, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'DM Sans',sans-serif", fontSize:6.5, fontWeight:700, color:"#fff", flexShrink:0 }}>{a.av}</div>
            <div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:7.5, fontWeight:600, color:"#1e293b" }}>{a.name}</div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, color:"#9ca3af" }}>{a.desc}</div>
            </div>
            <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6, fontWeight:600, padding:"1.5px 4px", borderRadius:3, marginLeft:"auto", flexShrink:0, background:a.badgeBg, color:a.badgeC }}>{a.badge}</div>
          </div>
        ))}
      </div>

      {/* Main browser */}
      <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", zIndex:1, padding:16 }}>
        <div style={{ width:"94%", maxWidth:540, background:"#fff", borderRadius:12, boxShadow:"0 2px 4px rgba(0,0,0,0.04),0 8px 24px rgba(0,0,0,0.08),0 24px 64px rgba(59,130,246,0.12)", overflow:"hidden", animation:"lg-float-main 7s ease-in-out infinite" }}>
          {/* Browser bar */}
          <div style={{ background:"#f8f9fb", borderBottom:"1px solid rgba(0,0,0,0.07)", padding:"9px 12px", display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ display:"flex", gap:4, flexShrink:0 }}>
              <div style={{ width:8, height:8, borderRadius:"50%", background:"#ff5f57" }}/><div style={{ width:8, height:8, borderRadius:"50%", background:"#febc2e" }}/><div style={{ width:8, height:8, borderRadius:"50%", background:"#28c840" }}/>
            </div>
            <div style={{ flex:1, background:"#eef1f5", borderRadius:5, height:20, display:"flex", alignItems:"center", padding:"0 8px", gap:5 }}>
              <div style={{ width:7, height:7, background:"#9ca3af", borderRadius:1, flexShrink:0 }}/>
              <span style={{ fontFamily:"'Geist Mono',monospace", fontSize:9, color:"#6b7280" }}>localgig.app / tasks</span>
            </div>
          </div>
          {/* Dashboard */}
          <div style={{ display:"flex", height:210 }}>
            {/* Sidebar */}
            <div style={{ width:76, background:"#fff", borderRight:"1px solid rgba(0,0,0,0.07)", display:"flex", flexDirection:"column", padding:"10px 0", flexShrink:0 }}>
              <div style={{ display:"flex", alignItems:"center", gap:4, padding:"0 8px 8px", borderBottom:"1px solid rgba(0,0,0,0.07)", marginBottom:4 }}>
                <div style={{ width:18, height:18, background:"#2563eb", borderRadius:4, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
                </div>
                <span style={{ fontFamily:"'Geist Mono',monospace", fontSize:8, fontWeight:600, color:"#1e293b", lineHeight:1.1 }}>Local<br/>Gig</span>
              </div>
              {[{label:"Overview",active:false},{label:"Find Tasks",active:true},{label:"Saved",active:false},{label:"Messages",active:false}].map(n=>(
                <div key={n.label} style={{ display:"flex", alignItems:"center", gap:5, padding:"6px 8px", borderRadius:5, margin:"1px 4px", background:n.active?"#eff6ff":"transparent" }}>
                  <div style={{ width:12, height:12, borderRadius:2, flexShrink:0, background:n.active?"#dbeafe":"#f1f5f9" }}/>
                  <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:8, fontWeight:500, color:n.active?"#2563eb":"#6b7280", whiteSpace:"nowrap" }}>{n.label}</span>
                </div>
              ))}
            </div>
            {/* Main content */}
            <div style={{ flex:1, background:"#f9fbff", display:"flex", flexDirection:"column", padding:10, gap:7, overflow:"hidden" }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                  <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:10, fontWeight:600, color:"#1e293b" }}>Find Tasks</span>
                  <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:7, fontWeight:600, color:"#2563eb", background:"#dbeafe", borderRadius:99, padding:"2px 6px" }}>10 open</span>
                </div>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:7, fontWeight:600, color:"#fff", background:"#2563eb", borderRadius:5, padding:"3px 8px", boxShadow:"0 2px 6px rgba(37,99,235,0.35)" }}>+ Post a Task</div>
              </div>
              <div style={{ display:"flex", gap:4, alignItems:"center", flexWrap:"wrap" }}>
                {[{l:"All 10",a:true},{l:"Moving",a:false},{l:"Delivery",a:false},{l:"Repair",a:false},{l:"Tutoring",a:false}].map(f=>(
                  <div key={f.l} style={{ fontFamily:"'DM Sans',sans-serif", fontSize:7, fontWeight:500, padding:"2px 7px", borderRadius:99, border:"1px solid rgba(0,0,0,0.1)", color:f.a?"#fff":"#6b7280", background:f.a?"#2563eb":"#fff", display:"flex", alignItems:"center", gap:3 }}>{f.l}</div>
                ))}
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:5, background:"#fff", border:"1px solid rgba(0,0,0,0.09)", borderRadius:6, padding:"4px 8px" }}>
                <div style={{ width:7, height:7, background:"#d1d5db", borderRadius:"50%", flexShrink:0 }}/>
                <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:7, color:"#9ca3af" }}>Search tasks, categories, locations…</span>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:6, flex:1 }}>
                {[
                  { accent:"#22c55e", catBg:"#dcfce7", catC:"#15803d", cat:"CLEANING", price:"₹1,100", title:"Backyard Garden Trimming", meta:"Aundh, Pune · 3h" },
                  { accent:"#ef4444", catBg:"#fee2e2", catC:"#b91c1c", cat:"REPAIR",   price:"₹2,800", title:"Paint Master Bedroom (12×14)", meta:"Anna Nagar, Chennai · 5h" },
                  { accent:"#f59e0b", catBg:"#fef3c7", catC:"#b45309", cat:"DELIVERY", price:"₹750",   title:"Urgent Document Courier", meta:"Gachibowli, Hyd · 2h" },
                ].map(c=>(
                  <div key={c.cat} style={{ background:"#fff", borderRadius:7, border:"1px solid rgba(0,0,0,0.07)", padding:7, display:"flex", flexDirection:"column", gap:4, position:"relative", overflow:"hidden" }}>
                    <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:c.accent }}/>
                    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                      <div style={{ fontFamily:"'Geist Mono',monospace", fontSize:6, fontWeight:700, letterSpacing:"0.05em", padding:"1px 4px", borderRadius:3, background:c.catBg, color:c.catC }}>{c.cat}</div>
                      <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:9, fontWeight:700, color:"#1e293b" }}>{c.price}</div>
                    </div>
                    <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:7.5, fontWeight:600, color:"#1e293b", lineHeight:1.3 }}>{c.title}</div>
                    <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, color:"#9ca3af" }}>{c.meta}</div>
                    <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, fontWeight:600, color:"#fff", background:"#2563eb", borderRadius:3, padding:"2.5px 6px", alignSelf:"flex-start", boxShadow:"0 1px 3px rgba(37,99,235,0.3)", marginTop:"auto" }}>Apply Now</div>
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
