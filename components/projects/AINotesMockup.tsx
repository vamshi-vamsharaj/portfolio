export function AINotesMockup() {
  return (
    <>
      {/* ::before glow */}
      <div style={{ position:"absolute", top:-60, right:-40, width:300, height:300, borderRadius:"50%", background:"radial-gradient(circle,rgba(124,58,237,0.2) 0%,transparent 65%)", pointerEvents:"none", zIndex:0 }}/>
      {/* ::after glow */}
      <div style={{ position:"absolute", bottom:-50, left:-30, width:240, height:240, borderRadius:"50%", background:"radial-gradient(circle,rgba(168,85,247,0.12) 0%,transparent 65%)", pointerEvents:"none", zIndex:0 }}/>

      {/* Floating: insights */}
      <div style={{ position:"absolute", top:10, left:-8, background:"rgba(20,18,35,0.97)", backdropFilter:"blur(12px)", border:"1px solid rgba(124,58,237,0.3)", borderRadius:10, padding:"9px 12px", boxShadow:"0 4px 20px rgba(0,0,0,0.4),0 0 20px rgba(124,58,237,0.15)", zIndex:10, animation:"ai-float-c1 7s ease-in-out infinite 0.5s", minWidth:110 }}>
        <div style={{ fontFamily:"'Geist Mono',monospace", fontSize:7, color:"rgba(168,85,247,0.8)", textTransform:"uppercase", letterSpacing:"0.06em", marginBottom:5 }}>AI Insights</div>
        <div style={{ display:"flex", gap:10 }}>
          <div><span style={{ fontFamily:"'Instrument Serif',Georgia,serif", fontSize:15, color:"#a855f7", lineHeight:1, display:"block" }}>42</span><span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, color:"rgba(255,255,255,0.3)" }}>Notes</span></div>
          <div><span style={{ fontFamily:"'Instrument Serif',Georgia,serif", fontSize:15, color:"rgba(255,255,255,0.9)", lineHeight:1, display:"block" }}>18</span><span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, color:"rgba(255,255,255,0.3)" }}>AI Enhanced</span></div>
        </div>
      </div>

      {/* Floating: summary */}
      <div style={{ position:"absolute", bottom:10, right:-8, background:"rgba(20,18,35,0.97)", backdropFilter:"blur(12px)", border:"1px solid rgba(124,58,237,0.3)", borderRadius:10, padding:"9px 12px", boxShadow:"0 4px 20px rgba(0,0,0,0.4),0 0 20px rgba(124,58,237,0.12)", zIndex:10, animation:"ai-float-c2 9s ease-in-out infinite 1.5s", minWidth:120 }}>
        <div style={{ fontFamily:"'Geist Mono',monospace", fontSize:7, color:"rgba(168,85,247,0.8)", textTransform:"uppercase", letterSpacing:"0.06em", marginBottom:5, display:"flex", alignItems:"center", gap:4 }}>
          <span style={{ width:5, height:5, borderRadius:"50%", background:"#a855f7", display:"block", animation:"blink 2s ease-in-out infinite" }}/>AI Processing
        </div>
        {[
          { text:"Project brief — summarized", badge:"Done", bb:"rgba(168,85,247,0.15)", bc:"#c084fc" },
          { text:"Research notes — tagged",    badge:"Done", bb:"rgba(168,85,247,0.15)", bc:"#c084fc" },
          { text:"Meeting notes — indexing",   badge:"…",    bb:"rgba(234,179,8,0.15)",  bc:"#fbbf24" },
        ].map(i=>(
          <div key={i.text} style={{ display:"flex", alignItems:"center", gap:5, padding:"3px 0", borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ width:4, height:4, borderRadius:"50%", background:"#a855f7", flexShrink:0 }}/>
            <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:7.5, color:"rgba(255,255,255,0.6)", flex:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{i.text}</span>
            <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6, padding:"1.5px 4px", borderRadius:3, marginLeft:"auto", flexShrink:0, background:i.bb, color:i.bc }}>{i.badge}</div>
          </div>
        ))}
      </div>

      {/* Main browser */}
      <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", zIndex:1, padding:14 }}>
        <div style={{ width:"96%", maxWidth:540, background:"#16161e", borderRadius:12, border:"1px solid rgba(255,255,255,0.08)", boxShadow:"0 4px 8px rgba(0,0,0,0.3),0 20px 60px rgba(0,0,0,0.5),0 0 80px rgba(124,58,237,0.1)", overflow:"hidden", animation:"ai-float 8s ease-in-out infinite" }}>
          <div style={{ background:"#1a1a24", borderBottom:"1px solid rgba(255,255,255,0.07)", padding:"8px 12px", display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ display:"flex", gap:4 }}><div style={{ width:8, height:8, borderRadius:"50%", background:"#ff5f57" }}/><div style={{ width:8, height:8, borderRadius:"50%", background:"#febc2e" }}/><div style={{ width:8, height:8, borderRadius:"50%", background:"#28c840" }}/></div>
            <div style={{ flex:1, background:"rgba(255,255,255,0.06)", borderRadius:5, height:18, display:"flex", alignItems:"center", padding:"0 8px" }}>
              <span style={{ fontFamily:"'Geist Mono',monospace", fontSize:9, color:"rgba(255,255,255,0.3)" }}>noteflow.app / workspace</span>
            </div>
          </div>
          <div style={{ display:"flex", height:205 }}>
            {/* Sidebar */}
            <div style={{ width:80, background:"#131319", borderRight:"1px solid rgba(255,255,255,0.06)", padding:"10px 0", display:"flex", flexDirection:"column", flexShrink:0 }}>
              <div style={{ padding:"0 8px 8px", borderBottom:"1px solid rgba(255,255,255,0.06)", marginBottom:4 }}>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:9, fontWeight:700, color:"#fff" }}>Note<span style={{ color:"#a855f7" }}>Flow</span></div>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, color:"rgba(255,255,255,0.3)" }}>Workspace</div>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:3, fontFamily:"'DM Sans',sans-serif", fontSize:7, fontWeight:600, color:"#fff", background:"#7c3aed", borderRadius:5, padding:"4px 6px", margin:"6px 6px 0" }}>+ New note</div>
              <div style={{ fontFamily:"'Geist Mono',monospace", fontSize:6.5, color:"rgba(255,255,255,0.3)", letterSpacing:"0.06em", padding:"6px 8px 2px", textTransform:"uppercase" }}>Navigation</div>
              {[{t:"Overview",a:true},{t:"Notes",a:false},{t:"Archive",a:false},{t:"AI Insights",a:false}].map(n=>(
                <div key={n.t} style={{ display:"flex", alignItems:"center", gap:5, padding:"5px 8px", borderRadius:5, margin:"1px 4px", background:n.a?"rgba(124,58,237,0.2)":"transparent" }}>
                  <div style={{ width:10, height:10, borderRadius:2, flexShrink:0, background:n.a?"rgba(168,85,247,0.4)":"rgba(255,255,255,0.1)" }}/>
                  <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:7.5, color:n.a?"rgba(255,255,255,0.85)":"rgba(255,255,255,0.4)" }}>{n.t}</span>
                </div>
              ))}
            </div>
            {/* Main */}
            <div style={{ flex:1, background:"#0f0f16", display:"flex", flexDirection:"column", padding:10, gap:7, overflow:"hidden" }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <div>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:9.5, fontWeight:600, color:"rgba(255,255,255,0.85)" }}>Good evening, <span style={{ color:"#a855f7" }}>Vamshi</span></div>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:7, color:"rgba(255,255,255,0.3)" }}>Here&apos;s what&apos;s happening in your workspace.</div>
                </div>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:7, fontWeight:600, color:"#fff", background:"#7c3aed", borderRadius:5, padding:"3px 8px", boxShadow:"0 2px 8px rgba(124,58,237,0.4)" }}>+ New note</div>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:5 }}>
                {[
                  {label:"Total notes",n:"42", sub:"8 edited this week",ic:"rgba(99,102,241,0.2)", nc:"rgba(255,255,255,0.85)"},
                  {label:"AI enhanced",n:"18", sub:"43% of notes",      ic:"rgba(168,85,247,0.2)",nc:"#a855f7"},
                  {label:"Writing streak",n:"7d",sub:"Personal best!",  ic:"rgba(234,179,8,0.2)", nc:"rgba(255,255,255,0.85)"},
                  {label:"Words written",n:"2.4k",sub:"avg 57 per note",ic:"rgba(59,130,246,0.2)",nc:"rgba(255,255,255,0.85)"},
                ].map(s=>(
                  <div key={s.label} style={{ background:"#1a1a26", border:"1px solid rgba(255,255,255,0.07)", borderRadius:6, padding:"6px 7px" }}>
                    <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, color:"rgba(255,255,255,0.35)", marginBottom:2, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                      {s.label}<div style={{ width:10, height:10, borderRadius:2, background:s.ic }}/>
                    </div>
                    <div style={{ fontFamily:"'Instrument Serif',Georgia,serif", fontSize:14, color:s.nc, lineHeight:1 }}>{s.n}</div>
                    <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6, color:"rgba(255,255,255,0.25)", marginTop:1 }}>{s.sub}</div>
                  </div>
                ))}
              </div>
              <div style={{ display:"flex", gap:5, flex:1 }}>
                <div style={{ flex:1, background:"#1a1a26", border:"1px solid rgba(255,255,255,0.07)", borderRadius:6, padding:7, overflow:"hidden" }}>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, color:"rgba(255,255,255,0.35)", marginBottom:5 }}>7-day activity</div>
                  <div style={{ display:"flex", alignItems:"flex-end", gap:2, height:28 }}>
                    {[40,65,30,85,55,100,70].map((h,i)=>(
                      <div key={i} style={{ flex:1, borderRadius:"2px 2px 0 0", background:h>=80?"#7c3aed":"rgba(124,58,237,0.35)", height:`${h}%` }}/>
                    ))}
                  </div>
                </div>
                <div style={{ width:70, background:"#1a1a26", border:"1px solid rgba(255,255,255,0.07)", borderRadius:6, padding:7, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6.5, color:"rgba(255,255,255,0.35)", marginBottom:5 }}>AI coverage</div>
                  <div style={{ position:"relative", width:36, height:36, display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <svg style={{ position:"absolute", inset:0 }} viewBox="0 0 36 36" fill="none">
                      <circle cx="18" cy="18" r="14" stroke="rgba(255,255,255,0.08)" strokeWidth="3"/>
                      <circle cx="18" cy="18" r="14" stroke="#7c3aed" strokeWidth="3" strokeDasharray="38 50" strokeLinecap="round" strokeDashoffset="22" transform="rotate(-90 18 18)"/>
                    </svg>
                    <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:8, fontWeight:700, color:"rgba(255,255,255,0.7)" }}>43%</span>
                  </div>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:6, color:"rgba(255,255,255,0.3)", marginTop:3 }}>covered</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
