import { useState, useEffect } from "react";

// ── Brand tokens ──────────────────────────────────────────────────────────────
const N = "#0C1465";   // Navy
const B = "#3D84EF";   // Blue accent
const LN = "#E8EAF6";  // Light navy
const LB = "#E6F1FB";  // Light blue
const GBG = "#E1F5EE"; // Green bg
const GT = "#0F6E56";  // Green text
const ABG = "#FAEEDA"; // Amber bg
const AT = "#633806";  // Amber text
const RBG = "#FCEBEB"; // Red bg
const RT = "#A32D2D";  // Red text

// ── Shared primitives ─────────────────────────────────────────────────────────
const card = { background:"var(--color-background-primary,#fff)", border:"0.5px solid var(--color-border-tertiary,#e5e5e5)", borderRadius:12, padding:"14px 16px" };
const badge = (bg,color,txt) => <span style={{fontSize:9,padding:"2px 7px",borderRadius:10,fontWeight:500,background:bg,color,display:"inline-block"}}>{txt}</span>;
const Chip = ({c="s1",t}) => { const m={s1:[LN,N],s2:[LB,"#185FA5"],s3:[GBG,GT],g:[ABG,AT],r:[RBG,RT],ok:[GBG,GT],warn:[ABG,AT],err:[RBG,RT]}; const [bg,tc]=m[c]||m.s1; return badge(bg,tc,t); };
const Btn = ({onClick,primary,children,sm,style={}}) => <button onClick={onClick} style={{fontSize:sm?10:11,padding:sm?"3px 9px":"5px 12px",borderRadius:20,cursor:"pointer",border:`0.5px solid ${primary?N:"var(--color-border-secondary,#ccc)"}`,background:primary?N:"transparent",color:primary?"#fff":"var(--color-text-primary,#111)",fontWeight:primary?500:400,...style}}>{children}</button>;
const Row = ({label,val,mono}) => <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"5px 0",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontSize:11}}><span style={{color:"var(--color-text-secondary,#888)"}}>{label}</span><span style={{fontWeight:500,color:"var(--color-text-primary,#111)",fontFamily:mono?"monospace":"inherit"}}>{val}</span></div>;
const Kpi = ({label,value,sub,sc}) => <div style={{...card,flex:1,minWidth:0,padding:"10px 12px"}}><div style={{fontSize:10,color:"var(--color-text-secondary,#888)",marginBottom:3}}>{label}</div><div style={{fontSize:19,fontWeight:500,color:"var(--color-text-primary,#111)",lineHeight:1}}>{value}</div>{sub&&<div style={{fontSize:10,color:sc||"var(--color-text-secondary,#888)",marginTop:3}}>{sub}</div>}</div>;
const SectionHdr = ({code,title,req}) => <div style={{display:"flex",alignItems:"center",gap:8,padding:"7px 10px",background:"var(--color-background-secondary,#f8f8f8)",borderRadius:8,marginBottom:10}}><span style={{fontSize:10,fontWeight:500,color:"#185FA5",background:LB,padding:"2px 7px",borderRadius:10,fontFamily:"monospace"}}>{code}</span><span style={{fontSize:12,fontWeight:500,color:"var(--color-text-primary,#111)"}}>{title}</span>{req&&<span style={{fontSize:10,color:"var(--color-text-secondary,#888)",marginLeft:"auto"}}>{req}</span>}</div>;

// ── App-level navigation pages ────────────────────────────────────────────────
const PAGES = ["landing","login","dashboard","environmental","social","governance","data-entry","settings","reports","report-view"];

// ═══════════════════════════════════════════════════════════════════════════════
// LANDING PAGE
// ═══════════════════════════════════════════════════════════════════════════════
function LandingPage({go}) {
  const features = [
    {icon:"🌍",title:"Environmental Module",desc:"GHG Scopes 1–3, water, waste, biodiversity, spill tracking — IPCC AR6 emission factors pre-loaded"},
    {icon:"👥",title:"Social Module",desc:"Workforce, HSSE, DEI, training, community development, human rights — GRI 401–413 aligned"},
    {icon:"🏛",title:"Governance Module",desc:"Board structure, anti-corruption, executive pay, compliance register — FRCN/GRI 2 compliant"},
    {icon:"📊",title:"Multi-Framework Reporting",desc:"Auto-generate GRI, ISSB S1/S2, TCFD, PIA 2021, NUPRC reports from one data input"},
    {icon:"⚡",title:"Real-Time Dashboard",desc:"Live KPIs, data gap alerts, submission tracker and performance benchmarking"},
    {icon:"🔒",title:"Audit Trail",desc:"Every data point timestamped with submitter ID, factor applied and verification status"},
  ];
  const frameworks = ["GRI Standards 2021","ISSB S1 / S2","TCFD","GHG Protocol","PIA 2021","NUPRC HSSE","FRCN Code","Nigerian Content Act","NESREA","IFC PS4 & PS5","UN Global Compact","API RP 754"];
  return (
    <div style={{minHeight:"100vh",background:"#fff",fontFamily:"system-ui,sans-serif"}}>
      {/* Nav */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 40px",borderBottom:`2px solid ${N}`,position:"sticky",top:0,background:"#fff",zIndex:10}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:32,height:32,background:N,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>♻</div>
          <div><div style={{fontWeight:700,fontSize:15,color:N,letterSpacing:"-0.02em"}}>TOTALESG360™</div><div style={{fontSize:9,color:"#888",marginTop:-1}}>by Mortin Consult Ltd</div></div>
        </div>
        <div style={{display:"flex",gap:24,fontSize:12,color:"#555"}}>
          {["Platform","Frameworks","Sectors","Pricing"].map(l=><span key={l} style={{cursor:"pointer"}}>{l}</span>)}
        </div>
        <div style={{display:"flex",gap:8}}>
          <Btn onClick={()=>go("login")}>Sign in</Btn>
          <Btn onClick={()=>go("login")} primary>Request demo</Btn>
        </div>
      </div>

      {/* Hero */}
      <div style={{background:`linear-gradient(135deg,${N} 0%,#1a2a8e 60%,#0a3d6b 100%)`,padding:"80px 40px 60px",textAlign:"center"}}>
        <div style={{display:"inline-block",background:"rgba(61,132,239,0.2)",border:"0.5px solid rgba(61,132,239,0.4)",borderRadius:20,padding:"4px 14px",fontSize:11,color:"#B5D4F4",marginBottom:20}}>Nigeria's leading ESG data management platform</div>
        <h1 style={{fontSize:48,fontWeight:700,color:"#fff",lineHeight:1.15,margin:"0 0 20px",letterSpacing:"-0.03em"}}>Investor-grade ESG reporting.<br/><span style={{color:B}}>Built for Nigeria.</span></h1>
        <p style={{fontSize:16,color:"rgba(255,255,255,0.7)",maxWidth:560,margin:"0 auto 36px",lineHeight:1.6}}>TOTALESG360™ turns your environmental, social and governance data into audit-ready disclosures aligned to GRI, ISSB, TCFD, PIA 2021 and NUPRC — automatically.</p>
        <div style={{display:"flex",gap:12,justifyContent:"center"}}>
          <button onClick={()=>go("login")} style={{padding:"13px 28px",background:B,color:"#fff",border:"none",borderRadius:8,fontSize:14,fontWeight:600,cursor:"pointer",letterSpacing:"-0.01em"}}>Start free demo →</button>
          <button style={{padding:"13px 28px",background:"transparent",color:"#fff",border:"1px solid rgba(255,255,255,0.3)",borderRadius:8,fontSize:14,cursor:"pointer"}}>Watch 3-min overview</button>
        </div>
        {/* Stats */}
        <div style={{display:"flex",justifyContent:"center",gap:48,marginTop:52,paddingTop:40,borderTop:"0.5px solid rgba(255,255,255,0.15)"}}>
          {[["12+","Reporting frameworks"],["3","ESG modules"],["100%","Nigerian regulatory coverage"],["<30 days","To first report"]].map(([v,l])=>(
            <div key={l} style={{textAlign:"center"}}><div style={{fontSize:28,fontWeight:700,color:"#fff"}}>{v}</div><div style={{fontSize:11,color:"rgba(255,255,255,0.55)",marginTop:4}}>{l}</div></div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div style={{padding:"60px 40px",background:"var(--color-background-secondary,#f8f8f8)"}}>
        <div style={{textAlign:"center",marginBottom:40}}>
          <h2 style={{fontSize:30,fontWeight:700,color:N,margin:"0 0 10px",letterSpacing:"-0.02em"}}>Everything ESG, in one platform</h2>
          <p style={{fontSize:14,color:"#666",margin:0}}>Three modules. One source of truth. Multiple framework outputs.</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:16,maxWidth:960,margin:"0 auto"}}>
          {features.map(f=>(
            <div key={f.title} style={{...card,transition:"box-shadow 0.2s"}}>
              <div style={{fontSize:28,marginBottom:10}}>{f.icon}</div>
              <div style={{fontSize:14,fontWeight:600,color:N,marginBottom:6}}>{f.title}</div>
              <div style={{fontSize:12,color:"#666",lineHeight:1.6}}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Frameworks */}
      <div style={{padding:"48px 40px",textAlign:"center"}}>
        <div style={{fontSize:12,color:"#888",marginBottom:16,textTransform:"uppercase",letterSpacing:"0.08em"}}>Pre-configured for these frameworks</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center",maxWidth:780,margin:"0 auto"}}>
          {frameworks.map(f=><span key={f} style={{fontSize:11,padding:"5px 12px",borderRadius:20,border:`0.5px solid ${N}`,color:N,background:LN}}>{f}</span>)}
        </div>
      </div>

      {/* CTA */}
      <div style={{background:N,padding:"48px 40px",textAlign:"center"}}>
        <h2 style={{fontSize:26,fontWeight:700,color:"#fff",margin:"0 0 14px"}}>Ready to see it with your data?</h2>
        <p style={{fontSize:13,color:"rgba(255,255,255,0.6)",margin:"0 0 24px"}}>Mortin Consult Ltd · Bassam Plaza, CBD Abuja · info@mortinconsult.com · +234 818 186 7400</p>
        <button onClick={()=>go("login")} style={{padding:"13px 32px",background:B,color:"#fff",border:"none",borderRadius:8,fontSize:14,fontWeight:600,cursor:"pointer"}}>Enter platform demo →</button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// LOGIN PAGE
// ═══════════════════════════════════════════════════════════════════════════════
function LoginPage({go}) {
  const [email,setEmail]=useState("admin@heirsenergies.com");
  const [pw,setPw]=useState("••••••••");
  const [loading,setLoading]=useState(false);
  const handleLogin = ()=>{ setLoading(true); setTimeout(()=>{setLoading(false);go("dashboard");},900); };
  return (
    <div style={{minHeight:"100vh",display:"grid",gridTemplateColumns:"1fr 1fr",fontFamily:"system-ui,sans-serif"}}>
      {/* Left panel */}
      <div style={{background:`linear-gradient(160deg,${N} 0%,#1a3a9e 100%)`,padding:"48px 40px",display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:32,height:32,background:B,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>♻</div>
          <div style={{fontWeight:700,fontSize:15,color:"#fff",letterSpacing:"-0.02em"}}>TOTALESG360™</div>
        </div>
        <div>
          <h2 style={{fontSize:32,fontWeight:700,color:"#fff",lineHeight:1.2,margin:"0 0 16px",letterSpacing:"-0.02em"}}>Your ESG data.<br/>Investor-ready.</h2>
          <p style={{fontSize:13,color:"rgba(255,255,255,0.6)",lineHeight:1.7,marginBottom:32}}>Nigeria's first AI-powered ESG platform aligned to GRI, ISSB S1/S2, PIA 2021, NUPRC and FRCN standards — all in one place.</p>
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            {[["📊","Multi-framework reporting — one data input"],["🔒","Audit-ready with full data provenance"],["🇳🇬","Nigerian regulatory standards built in"]].map(([i,t])=>(
              <div key={t} style={{display:"flex",alignItems:"center",gap:10,fontSize:12,color:"rgba(255,255,255,0.8)"}}><span style={{fontSize:16}}>{i}</span>{t}</div>
            ))}
          </div>
        </div>
        <div style={{fontSize:10,color:"rgba(255,255,255,0.35)"}}>© 2026 Mortin Consult Ltd · info@mortinconsult.com</div>
      </div>

      {/* Right panel */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"center",padding:40,background:"var(--color-background-secondary,#f8f8f8)"}}>
        <div style={{...card,width:"100%",maxWidth:400,padding:"36px 32px"}}>
          <div style={{marginBottom:28}}>
            <div style={{fontSize:20,fontWeight:700,color:N,marginBottom:6}}>Welcome back</div>
            <div style={{fontSize:12,color:"#888"}}>Sign in to your TOTALESG360™ workspace</div>
          </div>
          {/* Demo accounts */}
          <div style={{background:LB,border:`0.5px solid #B5D4F4`,borderRadius:8,padding:"10px 12px",marginBottom:20,fontSize:11}}>
            <div style={{color:"#185FA5",fontWeight:500,marginBottom:4}}>Demo accounts</div>
            {[["admin@heirsenergies.com","Heirs Energies (O&G)"],["admin@ncfnigeria.org","NCF (NGO)"]].map(([e,l])=>(
              <div key={e} style={{color:"#185FA5",cursor:"pointer",marginTop:2}} onClick={()=>setEmail(e)}>→ {e} <span style={{color:"#888"}}>({l})</span></div>
            ))}
          </div>
          <div style={{marginBottom:16}}>
            <label style={{fontSize:11,color:"#666",display:"block",marginBottom:5}}>Email address</label>
            <input value={email} onChange={e=>setEmail(e.target.value)} style={{width:"100%",fontSize:12,padding:"9px 12px",borderRadius:6,border:"0.5px solid var(--color-border-secondary,#ccc)",background:"var(--color-background-primary,#fff)",color:"var(--color-text-primary,#111)",boxSizing:"border-box"}}/>
          </div>
          <div style={{marginBottom:24}}>
            <label style={{fontSize:11,color:"#666",display:"block",marginBottom:5}}>Password</label>
            <input type="password" value={pw} onChange={e=>setPw(e.target.value)} style={{width:"100%",fontSize:12,padding:"9px 12px",borderRadius:6,border:"0.5px solid var(--color-border-secondary,#ccc)",background:"var(--color-background-primary,#fff)",color:"var(--color-text-primary,#111)",boxSizing:"border-box"}}/>
          </div>
          <button onClick={handleLogin} style={{width:"100%",padding:"11px",background:loading?"#8a9bb8":N,color:"#fff",border:"none",borderRadius:8,fontSize:13,fontWeight:600,cursor:"pointer",transition:"background 0.2s"}}>
            {loading?"Signing in…":"Sign in →"}
          </button>
          <div style={{textAlign:"center",fontSize:11,color:"#888",marginTop:16}}>Forgot password? <span style={{color:B,cursor:"pointer"}}>Reset</span></div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SHARED SHELL (sidebar + topbar)
// ═══════════════════════════════════════════════════════════════════════════════
function Shell({page,go,children}) {
  const nav = [
    {key:"dashboard",icon:"⊞",label:"Dashboard"},
    {key:"environmental",icon:"🌿",label:"Environmental"},
    {key:"social",icon:"👥",label:"Social"},
    {key:"governance",icon:"🏛",label:"Governance"},
    {key:"data-entry",icon:"✏️",label:"Data Entry"},
    {key:"reports",icon:"📄",label:"Reports"},
    {key:"settings",icon:"⚙️",label:"Settings"},
  ];
  return (
    <div style={{display:"flex",height:"100vh",fontFamily:"system-ui,sans-serif",background:"var(--color-background-tertiary,#f2f2f0)"}}>
      {/* Sidebar */}
      <div style={{width:210,flexShrink:0,background:N,display:"flex",flexDirection:"column",overflow:"hidden"}}>
        <div style={{padding:"16px 14px 12px",borderBottom:"0.5px solid rgba(255,255,255,0.1)"}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:3}}>
            <div style={{width:24,height:24,background:B,borderRadius:4,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>♻</div>
            <span style={{fontSize:12,fontWeight:600,color:"#fff",letterSpacing:"-0.01em"}}>TOTALESG360™</span>
          </div>
          <div style={{fontSize:9,color:"rgba(255,255,255,0.4)"}}>Heirs Energies Limited</div>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"8px 0"}}>
          {nav.map(n=>(
            <div key={n.key} onClick={()=>go(n.key)}
              style={{display:"flex",alignItems:"center",gap:10,padding:"8px 14px",fontSize:12,color:page===n.key?B:"rgba(255,255,255,0.65)",background:page===n.key?"rgba(61,132,239,0.18)":"transparent",borderRight:page===n.key?`2px solid ${B}`:"2px solid transparent",cursor:"pointer",transition:"all 0.1s"}}>
              <span style={{fontSize:15}}>{n.icon}</span>{n.label}
            </div>
          ))}
        </div>
        <div style={{padding:"10px 14px 16px",borderTop:"0.5px solid rgba(255,255,255,0.1)"}}>
          <div style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer"}} onClick={()=>go("landing")}>
            <div style={{width:28,height:28,background:"rgba(255,255,255,0.1)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13}}>👤</div>
            <div><div style={{fontSize:11,color:"rgba(255,255,255,0.85)",fontWeight:500}}>Dr. Ulari Admin</div><div style={{fontSize:9,color:"rgba(255,255,255,0.4)"}}>Sign out</div></div>
          </div>
        </div>
      </div>
      {/* Main */}
      <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
        {/* Topbar */}
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 20px",background:"var(--color-background-primary,#fff)",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",flexShrink:0}}>
          <div style={{fontSize:13,fontWeight:500,color:"var(--color-text-primary,#111)"}}>
            {nav.find(n=>n.key===page)?.label||"TOTALESG360™"}
          </div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <span style={{fontSize:11,padding:"3px 10px",borderRadius:10,background:GBG,color:GT,fontWeight:500}}>FY 2025 · Q4</span>
            <span style={{fontSize:11,color:"var(--color-text-secondary,#888)"}}>OML 17 | Rivers State</span>
            <div style={{width:28,height:28,background:LN,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,cursor:"pointer",color:N,fontWeight:600}}>H</div>
          </div>
        </div>
        <div style={{flex:1,overflowY:"auto"}}>{children}</div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ADMIN DASHBOARD
// ═══════════════════════════════════════════════════════════════════════════════
function Dashboard({go}) {
  const alerts = [
    {type:"err",msg:"Flooded paddy CH₄ — WACOT: 14 days overdue"},
    {type:"warn",msg:"Hexane solvent loss — WASIL: pending submission"},
    {type:"warn",msg:"R-22 refrigerant top-up — Chi Farms: due in 5 days"},
    {type:"ok",msg:"GRI 305 disclosure: ready to generate"},
  ];
  const modules = [
    {label:"Environmental",score:68,color:GT,bg:GBG,sub:"GHG, Water, Waste, Biodiversity"},
    {label:"Social",score:82,color:"#185FA5",bg:LB,sub:"HSSE, DEI, Community, Training"},
    {label:"Governance",score:91,color:N,bg:LN,sub:"Board, Anti-Corruption, Compliance"},
  ];
  const recentActivity = [
    {who:"A. Yusuf",action:"Submitted diesel consumption — WACOT generators",time:"2h ago",icon:"↑"},
    {who:"System",action:"GRI 305-1 auto-calculation completed — 16,220 tCO₂e",time:"2h ago",icon:"⚙"},
    {who:"F. Ibrahim",action:"Updated HSSE data — LTIF Q3 2025",time:"5h ago",icon:"✏"},
    {who:"M. Okeke",action:"Board composition data verified — Governance module",time:"1d ago",icon:"✓"},
    {who:"System",action:"ISSB S2 climate risk disclosure flagged 2 gaps",time:"1d ago",icon:"⚠"},
  ];
  return (
    <div style={{padding:20}}>
      {/* ESG Score bar */}
      <div style={{...card,marginBottom:16,padding:"14px 18px"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
          <div><div style={{fontSize:13,fontWeight:600,color:N}}>ESG Performance Overview — Heirs Energies Limited</div><div style={{fontSize:11,color:"#888"}}>FY 2025 · OML 17 Operations · Reporting period: Jan–Dec 2025</div></div>
          <Btn primary onClick={()=>go("reports")}>Generate report ↗</Btn>
        </div>
        <div style={{display:"flex",gap:12}}>
          {modules.map(m=>(
            <div key={m.label} style={{flex:1,background:m.bg,borderRadius:10,padding:"12px 14px",cursor:"pointer"}} onClick={()=>go(m.label.toLowerCase())}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                <div style={{fontSize:12,fontWeight:600,color:m.color}}>{m.label}</div>
                <div style={{fontSize:22,fontWeight:700,color:m.color}}>{m.score}<span style={{fontSize:12}}>/100</span></div>
              </div>
              <div style={{height:5,background:"rgba(255,255,255,0.5)",borderRadius:3,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${m.score}%`,background:m.color,borderRadius:3,transition:"width 0.6s"}}/>
              </div>
              <div style={{fontSize:10,color:m.color,marginTop:6,opacity:0.8}}>{m.sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:12,marginBottom:16}}>
        <Kpi label="Total GHG (tCO₂e)" value="71,660" sub="↑ 4% vs FY 2024" sc={AT}/>
        <Kpi label="LTIF (per 200k hrs)" value="0.3" sub="↓ 40% improvement" sc={GT}/>
        <Kpi label="Women in workforce" value="23%" sub="Target: 30% by 2028"/>
        <Kpi label="HCDT investment" value="₦1.26B" sub="PIA 2021 compliant" sc={GT}/>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16}}>
        {/* Alerts */}
        <div style={card}>
          <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:12}}>Data submission alerts</div>
          {alerts.map((a,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"7px 0",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}>
              <span style={{fontSize:16}}>{a.type==="err"?"🔴":a.type==="warn"?"🟡":"🟢"}</span>
              <span style={{fontSize:11,color:"var(--color-text-primary,#111)"}}>{a.msg}</span>
            </div>
          ))}
          <div style={{marginTop:10,display:"flex",gap:8}}>
            <Btn sm onClick={()=>go("data-entry")}>Enter data ↗</Btn>
            <Btn sm onClick={()=>go("environmental")}>View module ↗</Btn>
          </div>
        </div>
        {/* Recent activity */}
        <div style={card}>
          <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:12}}>Recent activity</div>
          {recentActivity.map((a,i)=>(
            <div key={i} style={{display:"flex",gap:8,padding:"6px 0",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}>
              <span style={{fontSize:12,color:B,flexShrink:0}}>{a.icon}</span>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:10,fontWeight:500,color:"var(--color-text-primary,#111)"}}>{a.who}</div>
                <div style={{fontSize:10,color:"var(--color-text-secondary,#888)",lineHeight:1.4,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{a.action}</div>
              </div>
              <div style={{fontSize:9,color:"var(--color-text-tertiary,#aaa)",flexShrink:0}}>{a.time}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Framework status */}
      <div style={{...card,marginTop:16}}>
        <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:12}}>Reporting framework status</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,minmax(0,1fr))",gap:8}}>
          {[["GRI 305","85%","ok"],["GRI 401–413","72%","warn"],["ISSB S2","60%","warn"],["PIA 2021","94%","ok"],["NUPRC HSSE","89%","ok"],["FRCN Code","96%","ok"],["TCFD","55%","warn"],["NCA 2010","100%","ok"]].map(([f,p,s])=>(
            <div key={f} style={{background:"var(--color-background-secondary,#f8f8f8)",borderRadius:8,padding:"8px 10px"}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                <span style={{fontSize:10,fontWeight:500,color:"var(--color-text-primary,#111)"}}>{f}</span>
                <Chip c={s} t={p}/>
              </div>
              <div style={{height:4,background:"var(--color-background-primary,#fff)",borderRadius:2,overflow:"hidden"}}>
                <div style={{height:"100%",width:p,background:s==="ok"?GT:s==="warn"?"#BA7517":RT,borderRadius:2,transition:"width 0.5s"}}/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ENVIRONMENTAL MODULE
// ═══════════════════════════════════════════════════════════════════════════════
function Environmental({go}) {
  const [tab,setTab]=useState("ghg");
  const tabs=[{k:"ghg",l:"GHG Emissions"},{k:"water",l:"Water"},{k:"waste",l:"Waste & Spills"},{k:"biodiversity",l:"Biodiversity"},{k:"energy",l:"Energy"}];

  const ghgData = [
    {scope:"Scope 1",source:"Diesel combustion — generators",value:"4,820",unit:"tCO₂e",ef:"2.68 kg CO₂e/L",std:"DEFRA 2023",entity:"WACOT",status:"submitted"},
    {scope:"Scope 1",source:"Diesel combustion — boilers",value:"3,210",unit:"tCO₂e",ef:"2.68 kg CO₂e/L",std:"DEFRA 2023",entity:"WASIL",status:"submitted"},
    {scope:"Scope 1",source:"Hexane solvent losses (fugitive)",value:"—",unit:"tCO₂e",ef:"VOC GWP=1",std:"IPCC AR6",entity:"WASIL",status:"pending"},
    {scope:"Scope 1",source:"Flooded paddy CH₄ — 5,143 ha",value:"8,200",unit:"tCO₂e",ef:"1.3 kg CH₄/ha/day",std:"IPCC 2006 Ch.5",entity:"WACOT",status:"overdue"},
    {scope:"Scope 1",source:"Gas flaring — Agbada plant (2.1%)",value:"1,840",unit:"tCO₂e",ef:"NUPRC factor",std:"NUPRC / IPCC",entity:"HEL",status:"submitted"},
    {scope:"Scope 1",source:"Refrigerant R-22 leakage",value:"—",unit:"tCO₂e",ef:"GWP 1,810",std:"IPCC AR6",entity:"Chi Farms",status:"pending"},
    {scope:"Scope 2",source:"Grid electricity — all entities",value:"5,340",unit:"tCO₂e",ef:"0.431 kg CO₂e/kWh",std:"ECREEE 2022",entity:"All",status:"submitted"},
    {scope:"Scope 3",source:"Outgrower fertiliser N₂O",value:"7,200",unit:"tCO₂e",ef:"1% N applied",std:"IPCC 2006 Ch.11",entity:"WACOT",status:"submitted"},
    {scope:"Scope 3",source:"Upstream feed procurement",value:"18,500",unit:"tCO₂e",ef:"GHG Protocol Agri.",std:"GHG Protocol",entity:"Chi Farms",status:"submitted"},
    {scope:"Scope 3",source:"Road freight / logistics",value:"9,600",unit:"tCO₂e",ef:"0.11 kg CO₂e/t-km",std:"DEFRA 2023",entity:"All",status:"submitted"},
  ];

  const waterData = [
    {metric:"Total water withdrawal",value:"2.4M",unit:"m³/yr",source:"OML 17 operations + processing"},
    {metric:"Water recycled / reused",value:"38%",unit:"of withdrawal",source:"Water management programme"},
    {metric:"Water discharge to watercourses",value:"1.1M",unit:"m³/yr",source:"Treated; NESREA limits met"},
    {metric:"Water intensity (production)",value:"0.42",unit:"m³/barrel",source:"OML 17 FY 2025"},
    {metric:"Communities with water access (HCDT)",value:"8 of 12",unit:"communities",source:"HCDT programme"},
  ];

  const wasteData = [
    {category:"Drill cuttings — treated/disposed",qty:"4,820",unit:"tonnes",method:"Licensed facility",status:"ok"},
    {category:"Produced water re-injected",qty:"1.2M",unit:"barrels",method:"Re-injection",status:"ok"},
    {category:"Oil spills — number",qty:"3",unit:"incidents",method:"Contained & remediated",status:"warn"},
    {category:"Oil spills — volume",qty:"2.4",unit:"bbls total",method:"<5 bbls each; NUPRC reported",status:"warn"},
    {category:"Solid / general waste — recycled",qty:"62%",unit:"recycling rate",method:"Partner recyclers",status:"ok"},
    {category:"Hazardous waste disposed",qty:"118",unit:"tonnes",method:"NESREA-licensed contractors",status:"ok"},
  ];

  const StatusBadge = ({s}) => {
    const m={submitted:[GBG,GT,"✓ Submitted"],pending:[ABG,AT,"○ Pending"],overdue:[RBG,RT,"! Overdue"],ok:[GBG,GT,"✓"],warn:[ABG,AT,"⚠"],err:[RBG,RT,"✗"]};
    const [bg,tc,lbl]=m[s]||m.pending;
    return <span style={{fontSize:9,padding:"2px 7px",borderRadius:10,fontWeight:500,background:bg,color:tc}}>{lbl}</span>;
  };

  return (
    <div style={{padding:20}}>
      <div style={{display:"flex",gap:12,marginBottom:16}}>
        <Kpi label="Total Scope 1 (tCO₂e)" value="16,220" sub="Direct emissions" sc={AT}/>
        <Kpi label="Total Scope 2 (tCO₂e)" value="5,340" sub="Location-based" />
        <Kpi label="Total Scope 3 (tCO₂e)" value="57,300" sub="Value chain"/>
        <Kpi label="Gas flaring rate" value="2.1%" sub="Target <1% by 2026" sc={AT}/>
        <Kpi label="Water recycled" value="38%" sub="↑ from 28% FY2024" sc={GT}/>
      </div>

      <div style={{...card,marginBottom:16}}>
        <div style={{display:"flex",gap:6,marginBottom:14,flexWrap:"wrap"}}>
          {tabs.map(t=><button key={t.k} onClick={()=>setTab(t.k)} style={{fontSize:11,padding:"5px 12px",borderRadius:20,cursor:"pointer",border:`0.5px solid ${tab===t.k?N:"var(--color-border-tertiary,#e5e5e5)"}`,background:tab===t.k?N:"transparent",color:tab===t.k?"#fff":"var(--color-text-secondary,#888)"}}>{t.l}</button>)}
        </div>

        {tab==="ghg" && (
          <>
            <SectionHdr code="GRI 305" title="GHG Emissions — Scope 1, 2 & 3" req="IPCC AR6 / GHG Protocol / DEFRA 2023"/>
            <div style={{overflowX:"auto"}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:11,tableLayout:"fixed"}}>
                <thead><tr style={{background:"var(--color-background-secondary,#f8f8f8)"}}>{["Scope","Emission source","tCO₂e","EF applied","Standard","Entity","Status"].map(h=><th key={h} style={{fontSize:10,fontWeight:500,color:"var(--color-text-secondary,#888)",padding:"6px 8px",textAlign:"left",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}>{h}</th>)}</tr></thead>
                <tbody>{ghgData.map((r,i)=>(
                  <tr key={i}><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}><Chip c={r.scope==="Scope 1"?"s1":r.scope==="Scope 2"?"s2":"s3"} t={r.scope}/></td><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontSize:11,color:"var(--color-text-primary,#111)"}}>{r.source}</td><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontFamily:"monospace",fontWeight:500,color:N}}>{r.value}</td><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontSize:9,color:"var(--color-text-secondary,#888)",fontFamily:"monospace"}}>{r.ef}</td><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontSize:9,color:"var(--color-text-tertiary,#aaa)"}}>{r.std}</td><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontSize:10,color:"var(--color-text-secondary,#888)"}}>{r.entity}</td><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}><StatusBadge s={r.status}/></td></tr>
                ))}</tbody>
              </table>
            </div>
          </>
        )}
        {tab==="water" && (
          <>
            <SectionHdr code="GRI 303" title="Water & Effluent" req="NESREA / GRI 303:2018"/>
            {waterData.map((r,i)=><Row key={i} label={`${r.metric} — ${r.source}`} val={`${r.value} ${r.unit}`} mono/>)}
          </>
        )}
        {tab==="waste" && (
          <>
            <SectionHdr code="GRI 306 / NUPRC" title="Waste, Spills & Hazardous Materials"/>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
              <thead><tr>{["Category","Quantity","Unit","Method","Status"].map(h=><th key={h} style={{fontSize:10,fontWeight:500,color:"var(--color-text-secondary,#888)",padding:"6px 8px",textAlign:"left",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}>{h}</th>)}</tr></thead>
              <tbody>{wasteData.map((r,i)=><tr key={i}><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}>{r.category}</td><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontFamily:"monospace",fontWeight:500,color:N}}>{r.qty}</td><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontSize:10,color:"var(--color-text-secondary,#888)"}}>{r.unit}</td><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontSize:10,color:"var(--color-text-secondary,#888)"}}>{r.method}</td><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}><StatusBadge s={r.status}/></td></tr>)}</tbody>
            </table>
          </>
        )}
        {tab==="biodiversity" && (
          <>
            <SectionHdr code="GRI 304 / IUCN" title="Biodiversity & Land" req="Niger Delta Ecosystem"/>
            {[["Protected areas within/adjacent to OML 17","2 areas","IUCN Cat. VI adjacent"],["Species of conservation concern observed on-site","14 species","Annual biodiversity survey"],["Land rehabilitated post-operations","4.2 ha","FY 2025"],["Mangrove restoration — HCDT programme","12.8 ha","Buguma/Okrika creeks"],["EIA compliance status","Approved 2023","NESREA — 3yr renewal in progress"],["Biodiversity action plan in place","Yes","Reviewed Q1 2025"]].map(([l,v,n],i)=>(
              <div key={i} style={{padding:"7px 0",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",display:"flex",justifyContent:"space-between",fontSize:11}}>
                <span style={{color:"var(--color-text-secondary,#888)"}}>{l}</span><span style={{fontWeight:500,color:N}}>{v} <span style={{fontSize:10,color:"#888",fontWeight:400}}>({n})</span></span>
              </div>
            ))}
          </>
        )}
        {tab==="energy" && (
          <>
            <SectionHdr code="GRI 302" title="Energy Consumption & Intensity"/>
            {[["Total energy consumed (direct)","1,840 TJ","Diesel + gas + LPG"],["Renewable energy proportion","2.8%","Solar pilots at Agbada"],["Energy intensity (production)","0.31 GJ/barrel","OML 17 FY 2025"],["Grid electricity consumed","12.4M kWh","KEDS + IBEDC"],["Gas consumed own use (Agbada plant)","620 MMscf","Fuel gas for operations"],["Energy efficiency initiatives active","3","Boiler optimisation, LED retrofit, heat recovery"]].map(([l,v,n],i)=>(
              <div key={i} style={{padding:"7px 0",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",display:"flex",justifyContent:"space-between",fontSize:11}}>
                <span style={{color:"var(--color-text-secondary,#888)"}}>{l}</span><span style={{fontWeight:500,color:N}}>{v} <span style={{fontSize:10,color:"#888",fontWeight:400}}>({n})</span></span>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SOCIAL MODULE
// ═══════════════════════════════════════════════════════════════════════════════
function Social() {
  const [tab,setTab]=useState("workforce");
  const tabs=[{k:"workforce",l:"Workforce"},{k:"hsse",l:"HSSE"},{k:"dei",l:"DEI"},{k:"training",l:"Training"},{k:"community",l:"Community"},{k:"humanrights",l:"Human Rights"}];
  return (
    <div style={{padding:20}}>
      <div style={{display:"flex",gap:12,marginBottom:16}}>
        <Kpi label="Total employees" value="2,100" sub="100% Nigerian nationals" sc={GT}/>
        <Kpi label="LTIF" value="0.3" sub="↓ 40% vs FY 2024" sc={GT}/>
        <Kpi label="TRIR" value="0.9" sub="Per 200k hrs worked"/>
        <Kpi label="HCDT investment" value="₦1.26B" sub="58,000+ beneficiaries" sc={GT}/>
      </div>
      <div style={{...card}}>
        <div style={{display:"flex",gap:6,marginBottom:14,flexWrap:"wrap"}}>
          {tabs.map(t=><button key={t.k} onClick={()=>setTab(t.k)} style={{fontSize:11,padding:"5px 12px",borderRadius:20,cursor:"pointer",border:`0.5px solid ${tab===t.k?N:"var(--color-border-tertiary,#e5e5e5)"}`,background:tab===t.k?N:"transparent",color:tab===t.k?"#fff":"var(--color-text-secondary,#888)"}}>{t.l}</button>)}
        </div>
        {tab==="workforce" && (<>
          <SectionHdr code="GRI 2-7 / GRI 401" title="Workforce Composition — FY 2025"/>
          {[["Total permanent employees","2,100","1,620 M / 480 F"],["Total contractors (field)","4,240","3,280 M / 960 F"],["Senior management (VP+)","28","19 M / 9 F"],["Technical / operations staff","1,460","GRI 2-7 classification"],["Nigerian nationals (% permanent)","100%","Company policy"],["Niger Delta indigenes","42%","Host community hiring commitment"],["New hires FY 2025","305","210 M / 95 F"],["Voluntary resignations","110","Turnover: 5.2%"],["Youth employees (under 30)","590","28% of permanent workforce"]].map(([l,v,n],i)=>(
            <div key={i} style={{padding:"6px 0",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",display:"flex",justifyContent:"space-between",fontSize:11}}>
              <span style={{color:"var(--color-text-secondary,#888)"}}>{l}</span><span style={{fontWeight:500,color:N}}>{v} <span style={{fontSize:10,color:"#888",fontWeight:400}}>({n})</span></span>
            </div>
          ))}
        </>)}
        {tab==="hsse" && (<>
          <SectionHdr code="GRI 403 / API RP 754 / NUPRC" title="HSSE Performance"/>
          {[["TRIR (per 200k hrs)","0.9","↓ from 1.4 FY 2024"],["LTIF (per 200k hrs)","0.3","↓ from 0.5 FY 2024"],["Employee fatalities","0","Zero tolerance maintained"],["Contractor fatalities","0","↓ from 1 FY 2024"],["Process safety events — Tier 1 (API RP 754)","1","↓ from 2 FY 2024"],["Process safety events — Tier 2","3","↓ from 5 FY 2024"],["HIPO near-miss events","31","↑ reporting culture improving"],["Total man-hours worked","12.4M","Employees + contractors"],["Consecutive LTI-free hours (at Dec 2025)","2.1M+","Ongoing milestone"],["HSSE training hours","214,000","All personnel"],["Medical evacuations (field)","9","↓ from 14 FY 2024"],["Pipeline security incidents","3","↓ from 8 — anti-theft programme"]].map(([l,v,n],i)=>(
            <div key={i} style={{padding:"6px 0",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",display:"flex",justifyContent:"space-between",fontSize:11}}>
              <span style={{color:"var(--color-text-secondary,#888)"}}>{l}</span><span style={{fontWeight:500,color:N}}>{v} <span style={{fontSize:10,color:"#888",fontWeight:400}}>({n})</span></span>
            </div>
          ))}
        </>)}
        {tab==="dei" && (<>
          <SectionHdr code="GRI 405" title="Diversity, Equity & Inclusion"/>
          {[["Women in total workforce","23%","Target: 30% by 2028"],["Women in senior management","32%","Above Nigerian O&G industry avg"],["Pay equity ratio (women:men, like-for-like)","0.94","Target: 1.00 by 2027"],["Niger Delta indigenes","42%","Host community commitment"],["Youth (under 30)","28%","Graduate intake programme"],["Differently-abled employees","1.2% (26 staff)","Target: 2% by 2027"],["Age group 30–50","56%","Core workforce"],["Women in STEM/technical roles","14%","Of technical headcount"]].map(([l,v,n],i)=>(
            <div key={i} style={{padding:"6px 0",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",display:"flex",justifyContent:"space-between",fontSize:11}}>
              <span style={{color:"var(--color-text-secondary,#888)"}}>{l}</span><span style={{fontWeight:500,color:N}}>{v} <span style={{fontSize:10,color:"#888",fontWeight:400}}>({n})</span></span>
            </div>
          ))}
        </>)}
        {tab==="training" && (<>
          <SectionHdr code="GRI 404" title="Learning & Development"/>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
            <thead><tr>{["Category","Trained","Avg hrs","Total hrs","Budget (₦M)"].map(h=><th key={h} style={{fontSize:10,fontWeight:500,color:"var(--color-text-secondary,#888)",padding:"5px 8px",textAlign:"left",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}>{h}</th>)}</tr></thead>
            <tbody>{[["Technical/Petroleum Engineering","640","22","14,080","48.5"],["HSSE & Process Safety","2,100","10","21,000","24.2"],["Brownfield Excellence","310","16","4,960","12.8"],["Leadership & Management","180","24","4,320","10.4"],["Compliance & Anti-Corruption","2,100","4","8,400","5.2"],["Digital & Data Literacy","520","12","6,240","7.6"],["Host Community Youth Trainees","300","40","12,000","18.0"],["Total","—","—","71,000","126.7"]].map((r,i)=><tr key={i} style={{background:i===7?"var(--color-background-secondary,#f8f8f8)":"transparent"}}>{r.map((c,j)=><td key={j} style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontWeight:i===7?500:400,fontFamily:j>1?"monospace":"inherit",fontSize:11}}>{c}</td>)}</tr>)}</tbody>
          </table>
        </>)}
        {tab==="community" && (<>
          <SectionHdr code="GRI 413 / PIA 2021 (Ss.235–261)" title="Host Community Development Trust (HCDT)"/>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
            <thead><tr>{["Programme","Communities","Beneficiaries","Inv. (₦M)","SDG"].map(h=><th key={h} style={{fontSize:10,fontWeight:500,color:"var(--color-text-secondary,#888)",padding:"5px 8px",textAlign:"left",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}>{h}</th>)}</tr></thead>
            <tbody>{[["HCDT Annual Contribution (PIA Sec.235–258)","12 communities","~58,000","840.0","PIA/SDG 8"],["Decommissioning Fund (Escrow — Sec.261)","—","—","180.0","PIA Sec.261"],["University Scholarships (280+ awards)","8 communities","280","62.0","SDG 4"],["Youth Skills Training Centres (2 active)","6 communities","310 youths","88.0","SDG 8"],["Medical Outreach (20,000+ beneficiaries)","12 communities","20,400","34.0","SDG 3"],["Road Rehabilitation (4,500 sqm)","4 communities","14,000 residents","42.0","SDG 9,11"],["TOTAL","—","~93,000+","1,258.5","—"]].map((r,i)=><tr key={i} style={{background:i===6?"var(--color-background-secondary,#f8f8f8)":"transparent"}}>{r.map((c,j)=><td key={j} style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontWeight:i===6?500:400,fontSize:11}}>{c}</td>)}</tr>)}</tbody>
          </table>
        </>)}
        {tab==="humanrights" && (<>
          <SectionHdr code="IFC PS4 & PS5 / UNGC P1–2 / GRI 409–412" title="Human Rights, Land & Resettlement"/>
          {[["Land resettlement cases (active)","0","No new asset acquisitions FY 2025"],["Legacy compensation claims outstanding","52","62 resolved FY 2025; down from 114"],["Community grievances received","44","CLOs, toll-free line, digital portal"],["Grievances resolved within 90 days","38 (86%)","GRI 413 target: >80%"],["Grievances escalated to external mediation","2","—"],["Child labour incidents — supply chain","0","Third-party verified"],["Forced labour incidents","0","Verified"],["Community liaison officers active","12","One per host community"],["FPIC processes active (new infrastructure)","2","Gas pipeline corridor expansion"]].map(([l,v,n],i)=>(
            <div key={i} style={{padding:"6px 0",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",display:"flex",justifyContent:"space-between",fontSize:11}}>
              <span style={{color:"var(--color-text-secondary,#888)"}}>{l}</span><span style={{fontWeight:500,color:N}}>{v} <span style={{fontSize:10,color:"#888",fontWeight:400}}>({n})</span></span>
            </div>
          ))}
        </>)}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// GOVERNANCE MODULE
// ═══════════════════════════════════════════════════════════════════════════════
function Governance() {
  const [tab,setTab]=useState("board");
  const tabs=[{k:"board",l:"Board Structure"},{k:"anticorruption",l:"Anti-Corruption"},{k:"nigcontent",l:"Nigerian Content"},{k:"remuneration",l:"Remuneration"},{k:"compliance",l:"Compliance Register"}];
  return (
    <div style={{padding:20}}>
      <div style={{display:"flex",gap:12,marginBottom:16}}>
        <Kpi label="Board size" value="10" sub="7 NEDs / 3 Exec" sc={GT}/>
        <Kpi label="Board independence" value="70%" sub="FRCN: >50% ✓" sc={GT}/>
        <Kpi label="Women on board" value="40%" sub="4 of 10 directors" sc={GT}/>
        <Kpi label="Anti-corruption training" value="100%" sub="2,100 employees trained" sc={GT}/>
      </div>
      <div style={card}>
        <div style={{display:"flex",gap:6,marginBottom:14,flexWrap:"wrap"}}>
          {tabs.map(t=><button key={t.k} onClick={()=>setTab(t.k)} style={{fontSize:11,padding:"5px 12px",borderRadius:20,cursor:"pointer",border:`0.5px solid ${tab===t.k?N:"var(--color-border-tertiary,#e5e5e5)"}`,background:tab===t.k?N:"transparent",color:tab===t.k?"#fff":"var(--color-text-secondary,#888)"}}>{t.l}</button>)}
        </div>
        {tab==="board" && (<>
          <SectionHdr code="GRI 2-9 / FRCN Code 2018" title="Board Composition & Independence"/>
          {[["Total board members","10","FRCN: 7–15 ✓"],["Executive directors","3","—"],["Non-executive directors (NEDs)","7","Must form majority — FRCN ✓"],["Independent NEDs (INEDs)","4 (40%)","Min 1/3 required ✓"],["Female directors","4 (40%)","NGX target ≥30% ✓"],["Directors with O&G expertise","6","—"],["Directors with ESG expertise","2","—"],["Board meetings held FY 2025","7","Min 4 per year ✓"],["Average board attendance","94%","—"],["CEO/Chair separation","Yes","FRCN mandatory ✓"],["Annual board evaluation conducted","Yes","External facilitator"]].map(([l,v,n],i)=>(
            <div key={i} style={{padding:"6px 0",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",display:"flex",justifyContent:"space-between",fontSize:11}}>
              <span style={{color:"var(--color-text-secondary,#888)"}}>{l}</span><span style={{fontWeight:500,color:N}}>{v} <span style={{fontSize:10,color:"#888",fontWeight:400}}>({n})</span></span>
            </div>
          ))}
          <div style={{marginTop:14}}>
            <div style={{fontSize:11,fontWeight:500,color:N,marginBottom:8}}>Board committee structure</div>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:10}}>
              <thead><tr>{["Committee","Composition","Chair","Meetings","Mandate"].map(h=><th key={h} style={{fontSize:9,fontWeight:500,color:"var(--color-text-secondary,#888)",padding:"5px 6px",textAlign:"left",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}>{h}</th>)}</tr></thead>
              <tbody>{[["Audit & Finance","3 INEDs + 1 NED","INED","6","Financials, Afreximbank compliance"],["Risk & HSSE","3 NEDs + CEO","NED","5","Process safety, climate risk"],["Sustainability & ESG","3 NEDs","NED","4","HCDT, DEI, PIA compliance"],["Technical & Reserves","2 NEDs + CTO","NED","5","OML 17, gas plant CAPEX"],["Community Relations","2 NEDs + CLO","NED (indigene)","4","FPIC, grievance escalation"],["Nominations & Remuneration","3 INEDs","INED","3","Succession, ESG-linked pay"]].map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j} style={{padding:"5px 6px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",color:"var(--color-text-primary,#111)"}}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </>)}
        {tab==="anticorruption" && (<>
          <SectionHdr code="GRI 205 / ICPC Act / ISO 37001" title="Anti-Corruption, Ethics & Compliance"/>
          {[["Employees trained — anti-bribery policy","2,100 (100%)","FY 2025 — all staff"],["Third parties screened (due diligence)","242","↑ from 196 FY 2024"],["Confirmed bribery/corruption incidents","0","FY 2025"],["ICPC/EFCC formal investigations","0","—"],["Whistleblower reports received","24","↑ from 16 — reporting culture"],["Whistleblower reports resolved","24 (100%)","100% resolution rate"],["Reports leading to disciplinary action","5","—"],["NUPRC regulatory sanctions","0","↓ from 1 (₦12M fine) FY 2024"],["ISO 37001 Anti-Bribery Management System","Certified","Maintained FY 2025"],["Political contributions made","₦0","Policy: zero"]].map(([l,v,n],i)=>(
            <div key={i} style={{padding:"6px 0",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",display:"flex",justifyContent:"space-between",fontSize:11}}>
              <span style={{color:"var(--color-text-secondary,#888)"}}>{l}</span><span style={{fontWeight:500,color:N}}>{v} <span style={{fontSize:10,color:"#888",fontWeight:400}}>({n})</span></span>
            </div>
          ))}
        </>)}
        {tab==="nigcontent" && (<>
          <SectionHdr code="NCA 2010 / NCDMB" title="Nigerian Content Governance"/>
          {[["Contracts awarded to Nigerian companies","95%","↑ from 92%; NCDMB target ≥70% ✓"],["Value awarded to Nigerian firms","₦28.4B","↑ from ₦21.4B FY 2024"],["Nigerian employees in management","100%","Policy; NCDMB target ≥80% ✓"],["Nigerian Content Development Plan","NCDMB Approved","Annual renewal submitted"],["Quarterly NCDMB reporting compliance","4/4","All 4 quarterly reports filed ✓"],["First Nigerian to Qualify (FNQ) positions","9","↑ from 6; annual target: 8 ✓"],["Indigenous contractors (% of total)","97%","Company policy: ≥95% ✓"]].map(([l,v,n],i)=>(
            <div key={i} style={{padding:"6px 0",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",display:"flex",justifyContent:"space-between",fontSize:11}}>
              <span style={{color:"var(--color-text-secondary,#888)"}}>{l}</span><span style={{fontWeight:500,color:N}}>{v} <span style={{fontSize:10,color:"#888",fontWeight:400}}>({n})</span></span>
            </div>
          ))}
        </>)}
        {tab==="remuneration" && (<>
          <SectionHdr code="GRI 2-21" title="Executive Remuneration & ESG-Linked Pay"/>
          {[["CEO total remuneration (annual)","₦165.0M","Inclusive of STI and LTIP"],["Median permanent employee remuneration","₦4.8M","Permanent staff"],["CEO pay ratio","34.4:1","CEO vs median employee"],["Executives with ESG KPIs in remuneration","100%","All ExCo members"],["HSSE KPI weighting in STI","25%","TRIR, LTIF, Tier-1 PSE"],["HCDT/PIA community KPI in STI","15%","HCDT disbursement & grievance rate"],["Nigerian Content KPI in STI","10%","NCA compliance, FNQ creation"],["LTIP vesting — FY 2025","78%","3-year performance cycle"],["Malus/clawback policy","Yes","Triggered: major safety event or fraud"]].map(([l,v,n],i)=>(
            <div key={i} style={{padding:"6px 0",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",display:"flex",justifyContent:"space-between",fontSize:11}}>
              <span style={{color:"var(--color-text-secondary,#888)"}}>{l}</span><span style={{fontWeight:500,color:N}}>{v} <span style={{fontSize:10,color:"#888",fontWeight:400}}>({n})</span></span>
            </div>
          ))}
        </>)}
        {tab==="compliance" && (<>
          <SectionHdr code="GRI 2-27 / Regulatory Register" title="Compliance & Regulatory Status"/>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:10}}>
            <thead><tr>{["Regulation","Status","Regulator","Last review","Notes"].map(h=><th key={h} style={{fontSize:9,fontWeight:500,color:"var(--color-text-secondary,#888)",padding:"5px 6px",textAlign:"left",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}>{h}</th>)}</tr></thead>
            <tbody>{[["Petroleum Industry Act 2021","Compliant","NUPRC/NMDPRA","Q4 2025","All Sec.235–261 obligations met"],["OML 17 Operating Licence","Valid — Dec 2028","NUPRC","Q1 2025","Renewal pre-application filed"],["EIA","Approved 2023","NESREA","2023","3-yr renewal commenced"],["Gas Flaring (Agbada plant)","Flaring: 2.1%","NUPRC","Monthly","Target <1% by end-2026"],["Nigerian Content Dev. Plan","NCDMB Approved","NCDMB","Q1 2025","Annual renewal submitted"],["AML Compliance","Compliant","NFIU/CBN","Q3 2025","100% staff trained"],["Nigeria Data Protection Act 2023","Compliant","NITDA/NDPC","Q2 2025","DPO appointed; NDPC registered"],["Nigeria Tax Act 2025","Compliant","FIRS","Q4 2025","Upstream fiscal obligations current"]].map((r,i)=><tr key={i}><td style={{padding:"5px 6px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontWeight:500,color:N}}>{r[0]}</td><td style={{padding:"5px 6px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}><span style={{fontSize:9,padding:"2px 6px",borderRadius:8,background:r[1]==="Compliant"||r[1].includes("Approved")||r[1].includes("Valid")?GBG:ABG,color:r[1]==="Compliant"||r[1].includes("Approved")||r[1].includes("Valid")?GT:AT,fontWeight:500}}>{r[1]}</span></td>{r.slice(2).map((c,j)=><td key={j} style={{padding:"5px 6px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",color:"var(--color-text-secondary,#888)"}}>{c}</td>)}</tr>)}</tbody>
          </table>
        </>)}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// DATA ENTRY PAGE
// ═══════════════════════════════════════════════════════════════════════════════
function DataEntry() {
  const [tab,setTab]=useState("env");
  const [vals,setVals]=useState({diesel:"480000",elec:"12400000",flare:"2.1",ltif:"0.3",trir:"0.9",fatalities:"0",women:"23",hcdt:"1258.5",board:"10",indep:"70",anticorr:"100"});
  const upd=(k,v)=>setVals(p=>({...p,[k]:v}));
  const Field=({label,k,unit,note})=>(
    <div style={{marginBottom:12}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
        <label style={{fontSize:11,fontWeight:500,color:"var(--color-text-primary,#111)"}}>{label}</label>
        {note&&<span style={{fontSize:9,color:"var(--color-text-secondary,#888)"}}>{note}</span>}
      </div>
      <div style={{display:"flex",alignItems:"center",gap:6}}>
        <input value={vals[k]||""} onChange={e=>upd(k,e.target.value)} style={{flex:1,fontSize:12,padding:"7px 10px",borderRadius:6,border:"0.5px solid var(--color-border-secondary,#ccc)",background:"var(--color-background-primary,#fff)",color:"var(--color-text-primary,#111)"}}/>
        {unit&&<span style={{fontSize:10,color:"var(--color-text-secondary,#888)",minWidth:60}}>{unit}</span>}
      </div>
    </div>
  );
  const tabs=[{k:"env",l:"🌿 Environmental"},{k:"soc",l:"👥 Social"},{k:"gov",l:"🏛 Governance"}];
  return (
    <div style={{padding:20}}>
      <div style={{...card,marginBottom:16,padding:"12px 16px",background:LB,border:`0.5px solid #B5D4F4`}}>
        <div style={{display:"flex",alignItems:"center",gap:8,fontSize:11,color:"#0C447C"}}>
          <span style={{fontSize:16}}>ℹ️</span>
          <span><strong>Reporting period: FY 2025 (Jan–Dec)</strong> · Entity: Heirs Energies Limited · OML 17, Rivers State · All data auto-calculates to tCO₂e using pre-loaded emission factors</span>
        </div>
      </div>
      <div style={card}>
        <div style={{display:"flex",gap:6,marginBottom:20}}>
          {tabs.map(t=><button key={t.k} onClick={()=>setTab(t.k)} style={{fontSize:11,padding:"6px 14px",borderRadius:20,cursor:"pointer",border:`0.5px solid ${tab===t.k?N:"var(--color-border-tertiary,#e5e5e5)"}`,background:tab===t.k?N:"transparent",color:tab===t.k?"#fff":"var(--color-text-secondary,#888)"}}>{t.l}</button>)}
        </div>
        {tab==="env" && (
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
            <div>
              <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:12,borderBottom:`2px solid ${N}`,paddingBottom:6}}>Scope 1 — Direct emissions</div>
              <Field label="Diesel consumption — all generators" k="diesel" unit="litres/month" note="EF: 2.68 kg CO₂e/L (DEFRA 2023)"/>
              <Field label="Gas flaring rate — Agbada plant" k="flare" unit="% of production" note="NUPRC monthly reporting"/>
              <Field label="LPG combustion — brooder heating" k="lgp" unit="litres/month" note="EF: 1.56 kg CO₂e/L"/>
              <Field label="Refrigerant top-ups (R-22)" k="r22" unit="kg/year" note="GWP 1,810 · IPCC AR6"/>
              <Field label="Outgrower paddy hectares (flooded)" k="paddy" unit="ha-days/season" note="EF: 1.3 kg CH₄/ha/day"/>
              <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:12,marginTop:16,borderBottom:`2px solid ${N}`,paddingBottom:6}}>Scope 2 — Energy indirect</div>
              <Field label="Grid electricity consumed" k="elec" unit="kWh/month" note="EF: 0.431 kg CO₂e/kWh (ECREEE 2022)"/>
            </div>
            <div>
              <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:12,borderBottom:`2px solid ${N}`,paddingBottom:6}}>Scope 3 — Value chain</div>
              <Field label="Fertiliser distributed to outgrowers" k="fert" unit="kg N applied/season" note="EF: 1% N₂O-N (IPCC 2006)"/>
              <Field label="Road freight distances" k="freight" unit="tonne-km/month" note="EF: 0.11 kg CO₂e/t-km"/>
              <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:12,marginTop:16,borderBottom:`2px solid ${N}`,paddingBottom:6}}>Water & Waste</div>
              <Field label="Total water withdrawal" k="water" unit="m³/month" note="GRI 303"/>
              <Field label="Water recycled / reused" k="waterrec" unit="%" note="% of total withdrawal"/>
              <Field label="Oil spill incidents" k="spills" unit="number" note="NUPRC mandatory reporting"/>
              <Field label="Oil spill volume (total)" k="spillvol" unit="barrels" note="All incidents combined"/>
              <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:12,marginTop:16,borderBottom:`2px solid ${N}`,paddingBottom:6}}>Live calculation</div>
              <div style={{background:GBG,borderRadius:8,padding:12,fontSize:11,color:GT}}>
                <div style={{fontWeight:600,marginBottom:4}}>Estimated Scope 1 (diesel only)</div>
                <div style={{fontSize:18,fontWeight:700,fontFamily:"monospace"}}>{vals.diesel?(parseFloat(vals.diesel)*0.00268).toFixed(1)+" tCO₂e":"—"}</div>
                <div style={{fontSize:10,marginTop:2}}>Based on {vals.diesel||0} litres × 2.68 kg CO₂e/L</div>
              </div>
            </div>
          </div>
        )}
        {tab==="soc" && (
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
            <div>
              <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:12,borderBottom:`2px solid ${N}`,paddingBottom:6}}>HSSE Performance (GRI 403)</div>
              <Field label="Total Recordable Incident Rate (TRIR)" k="trir" unit="per 200k hrs" note="GRI 403-9"/>
              <Field label="Lost-Time Injury Frequency (LTIF)" k="ltif" unit="per 200k hrs" note="GRI 403-9"/>
              <Field label="Employee fatalities" k="fatalities" unit="number" note="Zero tolerance"/>
              <Field label="Process safety events — Tier 1" k="pse1" unit="number" note="API RP 754"/>
              <Field label="Total man-hours worked" k="manhours" unit="million hrs" note="Employees + contractors"/>
              <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:12,marginTop:16,borderBottom:`2px solid ${N}`,paddingBottom:6}}>Workforce (GRI 2-7)</div>
              <Field label="Total permanent employees" k="employees" unit="headcount" note="GRI 2-7"/>
              <Field label="Women in total workforce" k="women" unit="%" note="GRI 405 — target 30%"/>
              <Field label="Niger Delta indigenes" k="indigenes" unit="%" note="Host community policy"/>
            </div>
            <div>
              <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:12,borderBottom:`2px solid ${N}`,paddingBottom:6}}>Community (GRI 413 / PIA 2021)</div>
              <Field label="HCDT annual contribution" k="hcdt" unit="₦ million" note="PIA Sec.235–258"/>
              <Field label="Total beneficiaries (HCDT)" k="beneficiaries" unit="headcount" note="All HCDT programmes"/>
              <Field label="Community grievances received" k="grievances" unit="number" note="All channels"/>
              <Field label="Grievances resolved within 90 days" k="gresolve" unit="number" note="Target: >80%"/>
              <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:12,marginTop:16,borderBottom:`2px solid ${N}`,paddingBottom:6}}>Training (GRI 404)</div>
              <Field label="Total training hours" k="trainhrs" unit="hours/year" note="All personnel"/>
              <Field label="Training budget" k="trainbudget" unit="₦ million" note="Annual learning & development"/>
            </div>
          </div>
        )}
        {tab==="gov" && (
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
            <div>
              <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:12,borderBottom:`2px solid ${N}`,paddingBottom:6}}>Board Structure (GRI 2-9 / FRCN)</div>
              <Field label="Total board members" k="board" unit="number" note="FRCN: 7–15"/>
              <Field label="Board independence ratio" k="indep" unit="%" note="FRCN: >50%"/>
              <Field label="Women on board" k="womenboard" unit="%" note="NGX target ≥30%"/>
              <Field label="Board meetings held" k="meetings" unit="FY 2025" note="Min 4 per year"/>
              <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:12,marginTop:16,borderBottom:`2px solid ${N}`,paddingBottom:6}}>Anti-Corruption (GRI 205)</div>
              <Field label="Anti-corruption training coverage" k="anticorr" unit="%" note="GRI 205-2"/>
              <Field label="Confirmed corruption incidents" k="corrupt" unit="number" note="GRI 205-3 — target: 0"/>
              <Field label="Whistleblower reports received" k="whistle" unit="number" note="All channels"/>
            </div>
            <div>
              <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:12,borderBottom:`2px solid ${N}`,paddingBottom:6}}>Nigerian Content (NCA 2010)</div>
              <Field label="Contracts to Nigerian companies" k="nigcon" unit="%" note="NCDMB target ≥70%"/>
              <Field label="Value awarded to Nigerian firms" k="nigval" unit="₦ billion" note="FY 2025"/>
              <Field label="FNQ positions created" k="fnq" unit="number" note="Annual target: 8"/>
              <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:12,marginTop:16,borderBottom:`2px solid ${N}`,paddingBottom:6}}>Executive Pay (GRI 2-21)</div>
              <Field label="CEO total remuneration" k="ceopay" unit="₦ million" note="STI + LTIP included"/>
              <Field label="Median employee remuneration" k="medpay" unit="₦ million" note="Permanent staff"/>
              <Field label="LTIP vesting rate" k="ltip" unit="%" note="3-year performance cycle"/>
            </div>
          </div>
        )}
        <div style={{display:"flex",gap:8,marginTop:20,paddingTop:14,borderTop:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}>
          <Btn primary>Save & validate ↗</Btn>
          <Btn>Save draft</Btn>
          <Btn>Export template (.xlsx)</Btn>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SETTINGS PAGE
// ═══════════════════════════════════════════════════════════════════════════════
function Settings() {
  const [tab,setTab]=useState("frameworks");
  const [fw,setFw]=useState({gri305:true,gri401:true,gri2:true,issbs1:true,issbs2:true,tcfd:false,pia:true,nuprc:true,frcn:true,nca:true,ghgprotocol:true,api754:true});
  const toggle=(k)=>setFw(p=>({...p,[k]:!p[k]}));
  const frameworks=[
    {k:"gri305",name:"GRI 305: Emissions",cat:"Environmental",desc:"Scope 1, 2, 3 GHG disclosure"},
    {k:"gri2",name:"GRI 2 (2021): General",cat:"Governance",desc:"Org profile, governance, strategy"},
    {k:"gri401",name:"GRI 401–413: Social",cat:"Social",desc:"Employment, HSSE, communities, DEI"},
    {k:"issbs1",name:"ISSB S1: General",cat:"Cross-cutting",desc:"General sustainability disclosures"},
    {k:"issbs2",name:"ISSB S2: Climate",cat:"Environmental",desc:"Climate-related risks & opportunities"},
    {k:"tcfd",name:"TCFD",cat:"Environmental",desc:"Climate governance, risk, metrics"},
    {k:"pia",name:"PIA 2021 (HCDT)",cat:"Social",desc:"Sec.235–261 host community obligations"},
    {k:"nuprc",name:"NUPRC HSSE Regs",cat:"Environmental/Social",desc:"Process safety, spill reporting"},
    {k:"frcn",name:"FRCN Code 2018",cat:"Governance",desc:"Board independence, committees"},
    {k:"nca",name:"Nigerian Content Act",cat:"Governance",desc:"NCDMB reporting & localisation"},
    {k:"ghgprotocol",name:"GHG Protocol",cat:"Environmental",desc:"Corporate accounting standard"},
    {k:"api754",name:"API RP 754",cat:"Social/HSSE",desc:"Process safety event classification"},
  ];
  const efData=[
    {id:"EF-0041",source:"Diesel combustion",factor:"2.68 kg CO₂e/L",std:"DEFRA 2023",scope:"S1",status:"active"},
    {id:"EF-0042",source:"LPG combustion",factor:"1.56 kg CO₂e/L",std:"DEFRA 2023",scope:"S1",status:"active"},
    {id:"EF-0043",source:"Natural gas",factor:"2.04 kg CO₂e/m³",std:"IPCC AR6",scope:"S1",status:"active"},
    {id:"EF-0088",source:"Nigerian grid electricity",factor:"0.431 kg CO₂e/kWh",std:"ECREEE 2022",scope:"S2",status:"active"},
    {id:"EF-0101",source:"Rice paddy CH₄",factor:"1.3 kg CH₄/ha/day",std:"IPCC 2006 Ch.5",scope:"S3",status:"active"},
    {id:"EF-0102",source:"Fertiliser N₂O",factor:"1% N applied",std:"IPCC 2006 Ch.11",scope:"S3",status:"active"},
    {id:"EF-0120",source:"R-22 refrigerant",factor:"GWP 1,810",std:"IPCC AR6",scope:"S1",status:"active"},
    {id:"EF-0121",source:"R-404A refrigerant",factor:"GWP 3,922",std:"IPCC AR6",scope:"S1",status:"active"},
    {id:"EF-0130",source:"Road freight HGV",factor:"0.11 kg CO₂e/t-km",std:"DEFRA 2023",scope:"S3",status:"active"},
  ];
  const tabs=[{k:"frameworks",l:"Frameworks"},{k:"emission_factors",l:"Emission Factors"},{k:"entities",l:"Entities"},{k:"users",l:"Users"},{k:"boundary",l:"Reporting Boundary"}];
  return (
    <div style={{padding:20}}>
      <div style={card}>
        <div style={{display:"flex",gap:6,marginBottom:18,flexWrap:"wrap"}}>
          {tabs.map(t=><button key={t.k} onClick={()=>setTab(t.k)} style={{fontSize:11,padding:"5px 12px",borderRadius:20,cursor:"pointer",border:`0.5px solid ${tab===t.k?N:"var(--color-border-tertiary,#e5e5e5)"}`,background:tab===t.k?N:"transparent",color:tab===t.k?"#fff":"var(--color-text-secondary,#888)"}}>{t.l}</button>)}
        </div>
        {tab==="frameworks" && (<>
          <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:12}}>Active reporting frameworks</div>
          <div style={{fontSize:11,color:"var(--color-text-secondary,#888)",marginBottom:14}}>Select which frameworks this entity reports to. The platform will map your data to all active frameworks and flag any disclosure gaps.</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
            {frameworks.map(f=>(
              <div key={f.k} onClick={()=>toggle(f.k)} style={{...card,padding:"10px 12px",cursor:"pointer",border:`0.5px solid ${fw[f.k]?B:"var(--color-border-tertiary,#e5e5e5)"}`,background:fw[f.k]?LB:"var(--color-background-primary,#fff)",transition:"all 0.15s"}}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:3}}>
                  <div style={{fontSize:12,fontWeight:500,color:fw[f.k]?"#185FA5":"var(--color-text-primary,#111)"}}>{f.name}</div>
                  <div style={{width:16,height:16,borderRadius:4,border:`1.5px solid ${fw[f.k]?B:"var(--color-border-secondary,#ccc)"}`,background:fw[f.k]?B:"transparent",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:"#fff"}}>{fw[f.k]?"✓":""}</div>
                </div>
                <div style={{fontSize:10,color:"var(--color-text-secondary,#888)"}}>{f.desc}</div>
                <div style={{marginTop:4}}><span style={{fontSize:9,padding:"1px 6px",borderRadius:8,background:LN,color:N}}>{f.cat}</span></div>
              </div>
            ))}
          </div>
          <div style={{display:"flex",gap:8,marginTop:14}}>
            <Btn primary>Save framework config</Btn>
          </div>
        </>)}
        {tab==="emission_factors" && (<>
          <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:4}}>Emission factor library</div>
          <div style={{fontSize:11,color:"var(--color-text-secondary,#888)",marginBottom:12}}>Pre-loaded factors maintained centrally. Factor updates (e.g. DEFRA annual June release, IPCC version changes) are applied automatically — no manual recalculation required.</div>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
            <thead><tr style={{background:"var(--color-background-secondary,#f8f8f8)"}}>{["Factor ID","Source","Factor value","Standard","Scope","Status"].map(h=><th key={h} style={{fontSize:10,fontWeight:500,color:"var(--color-text-secondary,#888)",padding:"6px 8px",textAlign:"left",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}>{h}</th>)}</tr></thead>
            <tbody>{efData.map((r,i)=>(
              <tr key={i}><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontFamily:"monospace",fontSize:10,color:"var(--color-text-secondary,#888)"}}>{r.id}</td><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",color:"var(--color-text-primary,#111)"}}>{r.source}</td><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontFamily:"monospace",fontWeight:500,color:N}}>{r.factor}</td><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontSize:9,color:"var(--color-text-tertiary,#aaa)"}}>{r.std}</td><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}><Chip c={r.scope.toLowerCase()} t={r.scope}/></td><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}><Chip c="ok" t="Active"/></td></tr>
            ))}</tbody>
          </table>
        </>)}
        {tab==="entities" && (<>
          <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:12}}>Reporting entities</div>
          {[{id:"OG-001",name:"Heirs Energies Limited",sector:"Oil & Gas — Integrated E&P",asset:"OML 17, Rivers State",hq:"Victoria Island, Lagos",regulator:"NUPRC/NMDPRA",status:"Active"},
            {id:"OG-001a",name:"Agbada Gas Plant",sector:"Midstream — Gas Processing",asset:"Agbada Field, Rivers State",hq:"Rivers State",regulator:"NUPRC/NMDPRA",status:"Active"}
          ].map(e=>(
            <div key={e.id} style={{...card,marginBottom:10,border:`0.5px solid ${B}`}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                <div style={{fontSize:13,fontWeight:600,color:N}}>{e.name}</div>
                <Chip c="ok" t={e.status}/>
              </div>
              {[["Entity ID",e.id],["Sector",e.sector],["Key asset",e.asset],["HQ",e.hq],["Primary regulator",e.regulator]].map(([l,v])=><Row key={l} label={l} val={v}/>)}
            </div>
          ))}
          <Btn primary sm>+ Add entity</Btn>
        </>)}
        {tab==="users" && (<>
          <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:12}}>User management</div>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
            <thead><tr style={{background:"var(--color-background-secondary,#f8f8f8)"}}>{["Name","Email","Role","Module access","Last active"].map(h=><th key={h} style={{fontSize:10,fontWeight:500,color:"var(--color-text-secondary,#888)",padding:"6px 8px",textAlign:"left",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}>{h}</th>)}</tr></thead>
            <tbody>{[["Dr. Ulari (Admin)","admin@heirsenergies.com","Platform Admin","All modules","Now"],["A. Yusuf","a.yusuf@heirsenergies.com","Data Contributor","Environmental","2h ago"],["F. Ibrahim","f.ibrahim@heirsenergies.com","Data Contributor","Social/HSSE","5h ago"],["M. Okeke","m.okeke@heirsenergies.com","Data Contributor","Governance","1d ago"],["S. Eze (Auditor)","s.eze@deloitte.com","External Auditor","Read-only","3d ago"]].map((r,i)=>(
              <tr key={i}><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontWeight:500,color:N}}>{r[0]}</td><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontSize:10,fontFamily:"monospace",color:"var(--color-text-secondary,#888)"}}>{r[1]}</td><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}><Chip c={r[2]==="Platform Admin"?"g":r[2]==="External Auditor"?"r":"s2"} t={r[2]}/></td><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontSize:10,color:"var(--color-text-secondary,#888)"}}>{r[3]}</td><td style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontSize:10,color:"var(--color-text-secondary,#888)"}}>{r[4]}</td></tr>
            ))}</tbody>
          </table>
          <div style={{marginTop:10}}><Btn primary sm>+ Invite user</Btn></div>
        </>)}
        {tab==="boundary" && (<>
          <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:12}}>Reporting boundary & methodology</div>
          {[["Consolidation approach","Operational control","GHG Protocol — Operational Control Method"],["Reporting period","1 Jan – 31 Dec 2025","FY 2025 calendar year"],["Base year","FY 2024","First year of GHG accounting"],["GWP values applied","IPCC AR6 (100-year)","CO₂=1, CH₄=27.9, N₂O=273 (AR6)"],["Currency for financial metrics","Nigerian Naira (₦)","All monetary values in NGN"],["Intensity metric — E","tCO₂e per barrel of oil equivalent","OML 17 production"],["Intensity metric — S","TRIR / LTIF per 200,000 hrs worked","GRI 403-9"],["Assurance level","Limited (seeking reasonable)","External auditor: Deloitte (illustrative)"],["Restatement policy","Restate if >5% change in boundary","Annual review"]].map(([l,v,n],i)=>(
            <div key={i} style={{padding:"7px 0",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",display:"flex",flexDirection:"column",gap:1}}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:11}}><span style={{color:"var(--color-text-secondary,#888)"}}>{l}</span><span style={{fontWeight:500,color:N}}>{v}</span></div>
              <div style={{fontSize:10,color:"var(--color-text-tertiary,#aaa)"}}>{n}</div>
            </div>
          ))}
        </>)}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// REPORTS LIST PAGE
// ═══════════════════════════════════════════════════════════════════════════════
function Reports({go}) {
  const reports=[
    {id:"RPT-001",name:"GRI 305 — Emissions Disclosure 2025",framework:"GRI 305:2016",module:"Environmental",status:"ready",date:"Apr 2026",desc:"Full Scope 1, 2, 3 emissions with audit trail"},
    {id:"RPT-002",name:"Social & Workforce Report — GRI 401–413",framework:"GRI 401–413",module:"Social",status:"ready",date:"Apr 2026",desc:"HSSE, workforce, DEI, training, community"},
    {id:"RPT-003",name:"Corporate Governance Report — GRI 2 / FRCN",framework:"GRI 2 / FRCN",module:"Governance",status:"ready",date:"Apr 2026",desc:"Board, anti-corruption, NCA, remuneration"},
    {id:"RPT-004",name:"ISSB S2 Climate Disclosure",framework:"ISSB S2",module:"Environmental",status:"partial",date:"—",desc:"2 data gaps: TCFD scenario analysis, Scope 3 Cat.6"},
    {id:"RPT-005",name:"PIA 2021 HCDT Compliance Report",framework:"PIA 2021",module:"Social",status:"ready",date:"Apr 2026",desc:"Host Community Development Trust disclosures"},
    {id:"RPT-006",name:"NUPRC HSSE Regulatory Submission",framework:"NUPRC HSSE",module:"Social",status:"ready",date:"Apr 2026",desc:"Process safety, spill reporting, gas flaring"},
    {id:"RPT-007",name:"NCDMB Quarterly Nigerian Content Report",framework:"NCA 2010",module:"Governance",status:"ready",date:"Q1 2026",desc:"Contracts, FNQ positions, management nationality"},
    {id:"RPT-008",name:"Integrated ESG Report (Full)",framework:"GRI + ISSB + PIA",module:"All modules",status:"draft",date:"—",desc:"Consolidated annual sustainability disclosure"},
  ];
  const sc = s=>s==="ready"?"ok":s==="partial"?"warn":"g";
  return (
    <div style={{padding:20}}>
      <div style={{display:"flex",gap:12,marginBottom:16}}>
        <Kpi label="Reports ready" value="6" sub="Downloadable now" sc={GT}/>
        <Kpi label="Partial / gaps" value="2" sub="Data collection in progress" sc={AT}/>
        <Kpi label="Frameworks covered" value="8" sub="Active frameworks"/>
        <Kpi label="Data completeness" value="78%" sub="Across all modules"/>
      </div>
      <div style={card}>
        <div style={{fontSize:12,fontWeight:600,color:N,marginBottom:14}}>Available reports — FY 2025</div>
        {reports.map(r=>(
          <div key={r.id} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}>
            <div style={{width:40,height:40,background:LN,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>📄</div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontSize:12,fontWeight:500,color:"var(--color-text-primary,#111)",marginBottom:2}}>{r.name}</div>
              <div style={{fontSize:10,color:"var(--color-text-secondary,#888)"}}>{r.desc}</div>
              <div style={{display:"flex",gap:6,marginTop:4}}>
                <Chip c="s2" t={r.framework}/>
                <Chip c="s1" t={r.module}/>
              </div>
            </div>
            <div style={{textAlign:"right",flexShrink:0}}>
              <Chip c={sc(r.status)} t={r.status==="ready"?"✓ Ready":r.status==="partial"?"⚠ Partial":"Draft"}/>
              <div style={{fontSize:10,color:"var(--color-text-secondary,#888)",marginTop:3}}>{r.date}</div>
            </div>
            <Btn sm primary onClick={()=>go("report-view")} style={{flexShrink:0}}>View ↗</Btn>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// REPORT VIEW — Full integrated report template
// ═══════════════════════════════════════════════════════════════════════════════
function ReportView({go}) {
  const [tab,setTab]=useState("env");
  const tabs=[{k:"env",l:"Environmental"},{k:"social",l:"Social"},{k:"gov",l:"Governance"},{k:"audit",l:"Audit Trail"}];
  return (
    <div style={{padding:20}}>
      {/* Report header */}
      <div style={{background:N,borderRadius:12,padding:"18px 22px",marginBottom:16}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
          <div>
            <div style={{fontSize:16,fontWeight:700,color:"#fff",marginBottom:2}}>Integrated ESG & Sustainability Report 2025</div>
            <div style={{fontSize:11,color:"rgba(255,255,255,0.55)"}}>Heirs Energies Limited · OML 17, Rivers State · Generated by TOTALESG360™ · May 2026</div>
          </div>
          <div style={{display:"flex",gap:6}}>
            <Btn sm>Export .docx</Btn>
            <Btn sm>Export .pdf</Btn>
          </div>
        </div>
        <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
          {["GRI Standards 2021","ISSB S1/S2","PIA 2021 HCDT","NUPRC HSSE","FRCN Code 2018","NCA 2010","GHG Protocol","API RP 754"].map(b=>(
            <span key={b} style={{fontSize:9,padding:"3px 8px",borderRadius:10,fontWeight:500,background:"rgba(61,132,239,0.25)",color:"#B5D4F4",border:"0.5px solid rgba(61,132,239,0.3)"}}>{b}</span>
          ))}
        </div>
      </div>

      <div style={card}>
        <div style={{display:"flex",gap:6,marginBottom:16}}>
          {tabs.map(t=><button key={t.k} onClick={()=>setTab(t.k)} style={{fontSize:11,padding:"5px 12px",borderRadius:20,cursor:"pointer",border:`0.5px solid ${tab===t.k?N:"var(--color-border-tertiary,#e5e5e5)"}`,background:tab===t.k?N:"transparent",color:tab===t.k?"#fff":"var(--color-text-secondary,#888)"}}>{t.l}</button>)}
        </div>

        {tab==="env" && (<>
          <SectionHdr code="GRI 305-1" title="Direct (Scope 1) GHG Emissions" req="Required · IPCC AR6 · DEFRA 2023"/>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:11,marginBottom:12}}>
            <thead><tr style={{background:"var(--color-background-secondary,#f8f8f8)"}}>{["Entity","Primary sources","tCO₂e","% of S1","EF Standard"].map(h=><th key={h} style={{fontSize:10,fontWeight:500,color:"var(--color-text-secondary,#888)",padding:"6px 8px",textAlign:"left",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}>{h}</th>)}</tr></thead>
            <tbody>{[["Heirs Energies (HEL)","Gas flaring (2.1%), diesel, vehicle fleet","5,310","32.7%","NUPRC / DEFRA 23"],["Agbada Gas Plant","Process fuel gas, generator diesel","4,800","29.6%","IPCC AR6 / DEFRA 23"],["Associated operations","Refrigerants R-22/R-404A, LPG","2,110","13.0%","IPCC AR6 GWP"],["Supply chain upstream","Outgrower paddy CH₄, fertiliser N₂O","4,000","24.7%","IPCC 2006 Vol.4"],["Group Scope 1 total","All direct sources","16,220","100%",""]].map((r,i)=>(
              <tr key={i} style={{background:i===4?"var(--color-background-secondary,#f8f8f8)":"transparent"}}>{r.map((c,j)=><td key={j} style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontWeight:i===4?500:400,color:j===2?N:"var(--color-text-primary,#111)",fontFamily:j===2?"monospace":"inherit"}}>{c}</td>)}</tr>
            ))}</tbody>
          </table>
          <div style={{background:"var(--color-background-secondary,#f8f8f8)",borderRadius:8,padding:"10px 12px",marginBottom:16,fontSize:11,color:"var(--color-text-primary,#111)",lineHeight:1.6}}>
            Scope 1 emissions calculated using GHG Protocol Corporate Standard. Diesel: DEFRA 2023 (2.68 kg CO₂e/L). Gas flaring: NUPRC-specific factor for Nigerian onshore operations, adjusted for Agbada flare composition. Refrigerant leakage: IPCC AR6 100-yr GWP (R-22: 1,810; R-404A: 3,922). Agricultural emissions: IPCC 2006 Vol.4 Tier 1 default factors.
          </div>

          <SectionHdr code="GRI 305-2" title="Energy Indirect (Scope 2) GHG Emissions" req="Required · Location-based · ECREEE 2022"/>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:11,marginBottom:12}}>
            <thead><tr style={{background:"var(--color-background-secondary,#f8f8f8)"}}>{["Site","DisCo/Grid","kWh","tCO₂e (LB)","Grid EF"].map(h=><th key={h} style={{fontSize:10,fontWeight:500,color:"var(--color-text-secondary,#888)",padding:"6px 8px",textAlign:"left",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}>{h}</th>)}</tr></thead>
            <tbody>{[["Agbada Operations","PHEDC (Port Harcourt DisCo)","6,200,000","2,672","0.431 kg/kWh · ECREEE 22"],["HEL Victoria Island HQ","EKEDC","1,400,000","603","0.431 kg/kWh · ECREEE 22"],["Field logistics / offices","PHEDC / generators","4,800,000","2,065","0.431 kg/kWh · ECREEE 22"],["Group Scope 2 total (LB)","—","12,400,000","5,340","Nigeria-specific"]].map((r,i)=>(
              <tr key={i} style={{background:i===3?"var(--color-background-secondary,#f8f8f8)":"transparent"}}>{r.map((c,j)=><td key={j} style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontWeight:i===3?500:400}}>{c}</td>)}</tr>
            ))}</tbody>
          </table>

          <SectionHdr code="GRI 305-3" title="Other Indirect (Scope 3) GHG Emissions" req="Required · GHG Protocol Categories"/>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:11,marginBottom:12}}>
            <thead><tr style={{background:"var(--color-background-secondary,#f8f8f8)"}}>{["Category","Source","tCO₂e","% of S3","Method"].map(h=><th key={h} style={{fontSize:10,fontWeight:500,color:"var(--color-text-secondary,#888)",padding:"6px 8px",textAlign:"left",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)"}}>{h}</th>)}</tr></thead>
            <tbody>{[["Cat.1","Upstream purchased goods & services","12,400","21.6%","Spend-based + supplier data"],["Cat.4","Upstream transport & distribution","4,200","7.3%","DEFRA 23 · 0.11 kg CO₂e/t-km"],["Cat.5","Waste generated in operations","3,100","5.4%","IPCC 2006 / DEFRA 23"],["Cat.9","Downstream transportation","5,400","9.4%","DEFRA 23"],["Agri.","Outgrower paddy CH₄ + fertiliser N₂O","15,400","26.9%","IPCC 2006 Vol.4 Chs.5,11"],["Cat.11","Use of sold products (gas combustion)","16,800","29.3%","IPCC AR6 / customer data"],["S3 Total","7 of 15 GHG Protocol categories","57,300","100%",""]].map((r,i)=>(
              <tr key={i} style={{background:i===6?"var(--color-background-secondary,#f8f8f8)":"transparent"}}>{r.map((c,j)=><td key={j} style={{padding:"6px 8px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",fontWeight:i===6?500:400,color:j===2?N:"var(--color-text-primary,#111)",fontFamily:j===2?"monospace":"inherit"}}>{c}</td>)}</tr>
            ))}</tbody>
          </table>

          <SectionHdr code="GRI 305-4" title="GHG Emissions Intensity"/>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:8,marginBottom:12}}>
            {[["Production intensity","0.31 tCO₂e / BOE","Scopes 1+2 · OML 17"],["Revenue intensity","0.021 tCO₂e / ₦M revenue","All scopes"],["Flaring intensity","2.1% of gross production","NUPRC target <1% by 2026"]].map(([l,v,n])=>(
              <div key={l} style={{background:"var(--color-background-secondary,#f8f8f8)",borderRadius:8,padding:"10px 12px"}}>
                <div style={{fontSize:10,color:"var(--color-text-secondary,#888)",marginBottom:3}}>{l}</div>
                <div style={{fontSize:16,fontWeight:600,color:N,fontFamily:"monospace"}}>{v}</div>
                <div style={{fontSize:9,color:"var(--color-text-secondary,#888)",marginTop:2}}>{n}</div>
              </div>
            ))}
          </div>

          <SectionHdr code="GRI 306 / NUPRC" title="Waste & Spills"/>
          {[["Oil spills — incidents","3","All <5 bbls; NUPRC notified"],["Oil spills — total volume","2.4 bbls","Contained & remediated"],["Drill cuttings disposed (licensed)","4,820 tonnes","NESREA-licensed facilities"],["Hazardous waste","118 tonnes","Licensed contractors"],["Solid waste recycled","62%","Partner recyclers — Lagos, Rivers"]].map(([l,v,n],i)=>(
            <div key={i} style={{padding:"6px 0",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",display:"flex",justifyContent:"space-between",fontSize:11}}>
              <span style={{color:"var(--color-text-secondary,#888)"}}>{l}</span><span style={{fontWeight:500,color:N}}>{v} <span style={{fontSize:10,color:"#888",fontWeight:400}}>({n})</span></span>
            </div>
          ))}
        </>)}

        {tab==="social" && (<>
          <SectionHdr code="GRI 401–403" title="Employment & Safety" req="NUPRC HSSE / API RP 754"/>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
            <div>
              <div style={{fontSize:11,fontWeight:500,color:N,marginBottom:8}}>Workforce (GRI 2-7)</div>
              {[["Total permanent employees","2,100"],["Total contractors","4,240"],["Nigerian nationals","100%"],["Niger Delta indigenes","42%"],["New hires FY 2025","305"],["Voluntary attrition","5.2%"]].map(([l,v],i)=><Row key={i} label={l} val={v}/>)}
            </div>
            <div>
              <div style={{fontSize:11,fontWeight:500,color:N,marginBottom:8}}>HSSE (GRI 403 / API RP 754)</div>
              {[["TRIR","0.9 per 200k hrs"],["LTIF","0.3 per 200k hrs"],["Employee fatalities","0"],["Contractor fatalities","0"],["Process safety T1 events","1"],["Man-hours worked","12.4M"]].map(([l,v],i)=><Row key={i} label={l} val={v}/>)}
            </div>
          </div>

          <SectionHdr code="GRI 405" title="Diversity, Equity & Inclusion"/>
          {[["Women in total workforce","23%","Target: 30% by 2028"],["Women in senior management","32%","Above Nigerian O&G industry avg"],["Pay equity ratio","0.94","Target: 1.00 by 2027"],["Niger Delta indigenes","42%","Host community commitment"],["Employees with disabilities","1.2% (26 staff)","Target: 2% by 2027"]].map(([l,v,n],i)=>(
            <div key={i} style={{padding:"6px 0",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",display:"flex",justifyContent:"space-between",fontSize:11}}>
              <span style={{color:"var(--color-text-secondary,#888)"}}>{l}</span><span style={{fontWeight:500,color:N}}>{v} <span style={{fontSize:10,color:"#888",fontWeight:400}}>({n})</span></span>
            </div>
          ))}

          <SectionHdr code="GRI 413 / PIA 2021 Ss.235–261" title="Host Community Development Trust (HCDT)" req="PIA 2021 mandatory"/>
          <div style={{background:LN,borderRadius:8,padding:"10px 12px",marginBottom:10,fontSize:11,color:N}}>
            <strong>Total HCDT & community investment: ₦1,258.5 million · 58,000+ direct beneficiaries · 12 host communities</strong>
          </div>
          {[["HCDT annual contribution (Sec.235–258)","₦840.0M","12 communities"],["Decommissioning escrow (Sec.261)","₦180.0M","Funded"],["University scholarships","₦62.0M","280 recipients"],["Youth skills training centres","₦88.0M","310 youths"],["Medical outreach","₦34.0M","20,400 beneficiaries"]].map(([l,v,n],i)=>(
            <div key={i} style={{padding:"6px 0",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",display:"flex",justifyContent:"space-between",fontSize:11}}>
              <span style={{color:"var(--color-text-secondary,#888)"}}>{l}</span><span style={{fontWeight:500,color:N}}>{v} <span style={{fontSize:10,color:"#888",fontWeight:400}}>({n})</span></span>
            </div>
          ))}
        </>)}

        {tab==="gov" && (<>
          <SectionHdr code="GRI 2-9 / FRCN Code 2018" title="Board Structure & Independence"/>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
            <div>{[["Board size","10 members"],["NEDs","7 (majority — FRCN ✓)"],["INEDs","4 (40%)"],["Female directors","4 (40%)"],["Board independence","70% (FRCN: >50% ✓)"],["CEO/Chair separation","Yes (FRCN mandatory ✓)"]].map(([l,v],i)=><Row key={i} label={l} val={v}/>)}</div>
            <div>{[["Board meetings FY 2025","7 (min 4 ✓)"],["Average attendance","94%"],["Annual board evaluation","Yes — external facilitator"],["ESG committee","Active (4 meetings)"],["Risk/HSSE committee","Active (5 meetings)"],["Audit committee","Active (6 meetings)"]].map(([l,v],i)=><Row key={i} label={l} val={v}/>)}</div>
          </div>

          <SectionHdr code="GRI 205 / ISO 37001" title="Anti-Corruption & Ethics"/>
          {[["Anti-corruption training coverage","100% (2,100 employees)","ISO 37001 certified"],["Confirmed corruption incidents","0","FY 2025"],["Whistleblower reports","24 received, 24 resolved","100% resolution"],["ICPC/EFCC investigations","0","—"],["Political contributions","₦0","Policy: zero"]].map(([l,v,n],i)=>(
            <div key={i} style={{padding:"6px 0",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",display:"flex",justifyContent:"space-between",fontSize:11}}>
              <span style={{color:"var(--color-text-secondary,#888)"}}>{l}</span><span style={{fontWeight:500,color:N}}>{v} <span style={{fontSize:10,color:"#888",fontWeight:400}}>({n})</span></span>
            </div>
          ))}

          <SectionHdr code="NCA 2010 / NCDMB" title="Nigerian Content" req="Mandatory — quarterly reporting"/>
          {[["Contracts to Nigerian companies","95%","NCDMB target ≥70% ✓"],["Value to Nigerian firms","₦28.4 billion","FY 2025"],["Nigerian management","100%","Company policy ✓"],["FNQ positions created","9","Annual target: 8 ✓"],["NCDMB reporting","4/4 quarterly","All on time ✓"]].map(([l,v,n],i)=>(
            <div key={i} style={{padding:"6px 0",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",display:"flex",justifyContent:"space-between",fontSize:11}}>
              <span style={{color:"var(--color-text-secondary,#888)"}}>{l}</span><span style={{fontWeight:500,color:N}}>{v} <span style={{fontSize:10,color:"#888",fontWeight:400}}>({n})</span></span>
            </div>
          ))}

          <SectionHdr code="GRI 2-21" title="Executive Remuneration"/>
          {[["CEO pay ratio","34.4:1 (CEO vs median)","GRI 2-21"],["Executives with ESG KPIs","100%","All ExCo members"],["HSSE KPI weighting in STI","25%","TRIR, LTIF, Tier-1 PSE"],["LTIP vesting FY 2025","78%","3-year performance"],["Malus/clawback policy","Yes","Triggered on safety event or fraud"]].map(([l,v,n],i)=>(
            <div key={i} style={{padding:"6px 0",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",display:"flex",justifyContent:"space-between",fontSize:11}}>
              <span style={{color:"var(--color-text-secondary,#888)"}}>{l}</span><span style={{fontWeight:500,color:N}}>{v} <span style={{fontSize:10,color:"#888",fontWeight:400}}>({n})</span></span>
            </div>
          ))}
        </>)}

        {tab==="audit" && (<>
          <SectionHdr code="Audit Trail" title="Data Provenance & Verification Log" req="Third-party verifiable"/>
          <div style={{border:"0.5px solid var(--color-border-tertiary,#e5e5e5)",borderRadius:8,overflow:"hidden"}}>
            {[
              {who:"A. Yusuf (Site Manager)",action:"Diesel consumption submitted — Agbada generators: 480,000 L",ef:"EF-0041 applied: 2.68 kg CO₂e/L → 1,286 tCO₂e",time:"2025-03-14 09:22",v:"✓"},
              {who:"System (TOTALESG360™)",action:"GRI 305-1 auto-calculation: Group Scope 1 = 16,220 tCO₂e",ef:"All Scope 1 factors applied and reconciled",time:"2025-03-14 09:23",v:"✓"},
              {who:"F. Ibrahim (HSSE Lead)",action:"LTIF Q4 2025 submitted: 0.3 per 200,000 hrs — 12.4M total hrs",ef:"GRI 403-9 classification applied",time:"2025-03-18 11:05",v:"✓"},
              {who:"M. Okeke (Governance)",action:"Board composition updated: 10 members, 40% female, 70% independent",ef:"FRCN Code benchmarks auto-checked",time:"2025-03-20 14:18",v:"✓"},
              {who:"System (TOTALESG360™)",action:"Nigerian grid EF applied: 0.431 kg CO₂e/kWh (ECREEE 2022) · EF-0088",ef:"Scope 2 = 5,340 tCO₂e (location-based)",time:"2025-03-20 14:19",v:"✓"},
              {who:"S. Eze (External Auditor)",action:"Limited assurance review initiated — Environmental module",ef:"Deloitte internal reference: HEL-ESG-2025-LR",time:"2025-04-10 09:00",v:"⏳"},
              {who:"System (TOTALESG360™)",action:"Integrated ESG Report auto-generated — GRI + PIA 2021 + NUPRC + FRCN + NCA",ef:"All 8 active frameworks mapped",time:"2025-04-01 08:00",v:"✓"},
            ].map((row,i)=>(
              <div key={i} style={{display:"flex",alignItems:"flex-start",gap:10,padding:"10px 12px",borderBottom:"0.5px solid var(--color-border-tertiary,#e5e5e5)",background:i%2===0?"var(--color-background-primary,#fff)":"var(--color-background-secondary,#f8f8f8)"}}>
                <span style={{fontSize:14,flexShrink:0,marginTop:2}}>{row.v==="✓"?"✅":"⏳"}</span>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:11,fontWeight:500,color:"var(--color-text-primary,#111)",marginBottom:2}}>{row.who}</div>
                  <div style={{fontSize:11,color:"var(--color-text-primary,#111)",marginBottom:2}}>{row.action}</div>
                  <div style={{fontSize:10,color:"var(--color-text-secondary,#888)",fontFamily:"monospace"}}>{row.ef}</div>
                </div>
                <div style={{fontSize:10,color:"var(--color-text-tertiary,#aaa)",fontFamily:"monospace",flexShrink:0,textAlign:"right"}}>{row.time}</div>
              </div>
            ))}
          </div>
          <div style={{...card,marginTop:12,background:LN,border:`0.5px solid ${B}`}}>
            <div style={{fontSize:11,color:N,lineHeight:1.6}}>
              <strong>Assurance statement:</strong> This report has been prepared in accordance with GRI Standards 2021 (Core option), ISSB S1/S2 (draft), PIA 2021 Sections 235–261, NUPRC HSSE Regulations, FRCN Code of Corporate Governance 2018, Nigerian Content Act 2010, and the GHG Protocol Corporate Accounting Standard. All emission factor citations are embedded in the platform audit trail. Limited assurance is being sought from an independent third-party verifier. Generated by TOTALESG360™ — Mortin Consult Ltd · info@mortinconsult.com.
            </div>
          </div>
        </>)}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ROOT APP
// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [page,setPage]=useState("landing");
  const go=(p)=>setPage(p);

  if(page==="landing") return <LandingPage go={go}/>;
  if(page==="login")   return <LoginPage go={go}/>;

  const inner = {
    dashboard:    <Dashboard go={go}/>,
    environmental:<Environmental go={go}/>,
    social:       <Social/>,
    governance:   <Governance/>,
    "data-entry": <DataEntry/>,
    settings:     <Settings/>,
    reports:      <Reports go={go}/>,
    "report-view":<ReportView go={go}/>,
  }[page] || <Dashboard go={go}/>;

  return <Shell page={page} go={go}>{inner}</Shell>;
}
