export function ApplyFlowMockup() {
  const cols = [
    { title:"Wish List",    count:3, color:"#06b6d4", jobs:[{company:"Stripe",   role:"Frontend Engineer",date:"2d ago",badge:"Saved",  bb:"#e0f2fe",bc:"#0369a1"},{company:"Figma",    role:"Product Designer", date:"4d ago",badge:"Saved",  bb:"#e0f2fe",bc:"#0369a1"}] },
    { title:"Applied",      count:5, color:"#a855f7", jobs:[{company:"Vercel",   role:"SWE — Frontend",   date:"1d ago",badge:"Applied", bb:"#ede9fe",bc:"#7c3aed"},{company:"Linear",   role:"Full-Stack Dev",   date:"3d ago",badge:"Applied", bb:"#ede9fe",bc:"#7c3aed"}] },
    { title:"Interviewing", count:3, color:"#22c55e", jobs:[{company:"Google",   role:"SWE L4",           date:"Today", badge:"Active",  bb:"#dcfce7",bc:"#15803d"}] },
    { title:"Offer",        count:1, color:"#f59e0b", jobs:[{company:"Razorpay", role:"SDE-2",            date:"1d ago",badge:"Offer!",  bb:"#fef3c7",bc:"#b45309"}] },
  ];

  return (
    <>
      {/* ::before glow */}
      <div style={{ position:"absolute", top:-40, right:-40, width:220, height:220, borderRadius:"50%", background:"radial-gradient(circle,rgba(239,68,125,0.1) 0%,transparent 70%)", pointerEvents:"none", zIndex:0 }} />

      {/* Floating: progress */}
      <div style={{ position:"absolute", top:14, left:-6, background:"rgba(255,255,255,0.97)", backdropFilter:"blur(12px)", border:"1px solid rgba(255,255,255,0.9)", borderRadius:10, padding:"9px 12px", boxShadow:"0 4px 18px rgba(0,0,0,0.1)", zIndex:10, animation:"af-float-p 6s ease-in-out infinite 0.3s", minWidth:110 }}>
        <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:7, color:"#9ca3af", marginBottom:4 }}>Applications</div>
        <div style={{ display:"flex", gap:6 }}>
          <div><div style={{ fontFamily:"'Instrument Serif',Georgia,serif", fontSize:16, color:"#1e293b", lineHeight:1 }}>12</div><div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, color:"#9ca3af" }}>Total</div></div>
          <div><div style={{ fontFamily:"'Instrument Serif',Georgia,serif", fontSize:16, color:"#ec4899", lineHeight:1 }}>3</div><div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, color:"#9ca3af" }}>Interviews</div></div>
        </div>
        <div style={{ height:3, background:"#f1f5f9", borderRadius:99, marginTop:4, overflow:"hidden" }}>
          <div style={{ height:"100%", width:"65%", background:"#ec4899", borderRadius:99 }}/>
        </div>
      </div>

      {/* Floating: notification */}
      <div style={{ position:"absolute", bottom:14, right:-10, background:"rgba(255,255,255,0.97)", backdropFilter:"blur(12px)", border:"1px solid rgba(255,255,255,0.9)", borderRadius:10, padding:"9px 12px", boxShadow:"0 4px 18px rgba(0,0,0,0.1)", zIndex:10, animation:"af-float-n 7s ease-in-out infinite 1s", minWidth:140 }}>
        <div style={{ display:"flex", alignItems:"center", gap:5, marginBottom:6 }}>
          <div style={{ width:8, height:8, borderRadius:"50%", background:"#22c55e", boxShadow:"0 0 0 2px rgba(34,197,94,0.2)", animation:"blink 2s ease-in-out infinite" }}/>
          <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:8, fontWeight:600, color:"#1e293b" }}>Interview scheduled!</span>
        </div>
        <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:7.5, color:"#64748b", lineHeight:1.4 }}>
          <span style={{ fontWeight:600, color:"#1e293b" }}>Google</span> · SWE L4<br/>Tomorrow at 2:00 PM IST
        </div>
      </div>

      {/* Main browser */}
      <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", zIndex:1, padding:14 }}>
        <div style={{ width:"96%", maxWidth:560, background:"#fff", borderRadius:12, boxShadow:"0 2px 4px rgba(0,0,0,0.04),0 8px 28px rgba(0,0,0,0.09)", overflow:"hidden", animation:"af-float 8s ease-in-out infinite" }}>
          {/* Browser bar */}
          <div style={{ background:"#f9f9fb", borderBottom:"1px solid rgba(0,0,0,0.07)", padding:"9px 12px", display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ display:"flex", gap:4 }}><div style={{ width:8, height:8, borderRadius:"50%", background:"#ff5f57" }}/><div style={{ width:8, height:8, borderRadius:"50%", background:"#febc2e" }}/><div style={{ width:8, height:8, borderRadius:"50%", background:"#28c840" }}/></div>
            <div style={{ flex:1, background:"#eef1f5", borderRadius:5, height:20, display:"flex", alignItems:"center", padding:"0 8px", gap:5 }}>
              <div style={{ width:7, height:7, background:"#9ca3af", borderRadius:1, flexShrink:0 }}/>
              <span style={{ fontFamily:"'Geist Mono',monospace", fontSize:9, color:"#6b7280" }}>applyflow.app / board</span>
            </div>
          </div>
          {/* Header */}
          <div style={{ display:"flex", alignItems:"center", padding:"12px 16px 10px", borderBottom:"1px solid rgba(0,0,0,0.06)", gap:10 }}>
            <div style={{ display:"flex", alignItems:"center", gap:6 }}>
              <span style={{ fontSize:13 }}>💼</span>
              <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, fontWeight:700, color:"#1e293b" }}>Apply<span style={{ color:"#ec4899" }}>Flow</span></span>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, fontWeight:700, color:"#1e293b" }}>Job Hunt</div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:8, color:"#9ca3af" }}>Track your job applications</div>
            </div>
            <div style={{ display:"flex", gap:8, marginLeft:"auto" }}>
              {[{n:"12",l:"Applied",c:""},{n:"3",l:"Interview",c:"#ec4899"},{n:"1",l:"Offer",c:"#22c55e"}].map(s=>(
                <div key={s.l} style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
                  <span style={{ fontFamily:"'Instrument Serif',Georgia,serif", fontSize:14, color:s.c||"#1e293b", lineHeight:1 }}>{s.n}</span>
                  <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, color:"#9ca3af" }}>{s.l}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Kanban board */}
          <div style={{ display:"flex", gap:8, padding:"10px 12px", height:188, overflow:"hidden" }}>
            {cols.map(col=>(
              <div key={col.title} style={{ flex:1, display:"flex", flexDirection:"column", gap:5, minWidth:0 }}>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"7px 8px", borderRadius:7, flexShrink:0, background:col.color }}>
                  <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:8, fontWeight:700, color:"#fff" }}>{col.title}</span>
                  <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:7, fontWeight:700, color:"rgba(255,255,255,0.8)", background:"rgba(0,0,0,0.15)", borderRadius:99, padding:"1px 5px" }}>{col.count}</span>
                </div>
                {col.jobs.map(j=>(
                  <div key={j.company} style={{ background:"#fff", border:"1px solid rgba(0,0,0,0.07)", borderRadius:6, padding:7, display:"flex", flexDirection:"column", gap:3, boxShadow:"0 1px 4px rgba(0,0,0,0.04)", flexShrink:0 }}>
                    <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:7, fontWeight:600, color:"#1e293b" }}>{j.company}</div>
                    <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, color:"#64748b" }}>{j.role}</div>
                    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginTop:2 }}>
                      <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6, color:"#9ca3af" }}>{j.date}</span>
                      <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6, fontWeight:600, padding:"1px 4px", borderRadius:3, background:j.bb, color:j.bc }}>{j.badge}</span>
                    </div>
                  </div>
                ))}
                <div style={{ display:"flex", alignItems:"center", gap:3, fontFamily:"'DM Sans',sans-serif", fontSize:7, color:"#9ca3af", border:"1px dashed rgba(0,0,0,0.12)", borderRadius:6, padding:"5px 8px", flexShrink:0 }}>+ Add Job</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
