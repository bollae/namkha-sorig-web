import React from "react";

const BASE = "https://skyagent-artifacts.skywork.ai/router/agent/2026-06-21/prod_agent_bb8df1bf-fc50-4a51-b68a-67357fb287cb/";
const IMG = {
  icon:      BASE + "logo_icon_2_51c24a9adb5b4512a79bb4eb61357564.png",
  horiz:     BASE + "logo_horizontal_2_ce64deb015874d5d9d84f44a86f7dd71.png",
  cream:     BASE + "logo_icon_cream_2_dcb17c9f49544dddb7231a0db1bf4a19.png",
  fbProfile: BASE + "social_facebook_profile_2_5cdba5050bda4038ba6b21b0f1faa180.png",
  fbCover:   BASE + "social_facebook_cover_2_f2a7ee1373664ff3be2e7e79fa868af8.png",
  igProfile: BASE + "social_instagram_profile_2_95e3546d6b9b487ca04cfe4bfcced800.png",
  liProfile: BASE + "social_linkedin_profile_2_5ef116be93d94a08a61020eda1576dce.png",
  liCover:   BASE + "social_linkedin_cover_2_8d1bf23dcd9644169697e2c84fced923.png",
};

const T = {
  bg:    "#0F1830", card:  "#1A2756", card2: "#1e2e60",
  bord:  "rgba(168,176,210,0.15)",
  gold:  "#C8A84B", silv:  "#E8EAF0", grey:  "#A0A8C0",
  serif: "'Cormorant Garamond', Georgia, serif",
  sans:  "'Inter', sans-serif",
};

const COLORS = [
  { name:"Deep Indigo",  hex:"#1A2756", use:"Elsődleges háttér" },
  { name:"Silver White", hex:"#E8EAF0", use:"Elsődleges szöveg" },
  { name:"Gold",         hex:"#C8A84B", use:"Tibeti ཨ · Accent" },
  { name:"Cream",        hex:"#F5F0E8", use:"Nyomtatás / alt háttér" },
  { name:"Silver Grey",  hex:"#A0A8C0", use:"Másodlagos szöveg" },
  { name:"Namkha Fehér", hex:"#FFFFFF", use:"1. gyűrű (külső)" },
  { name:"Namkha Sárga", hex:"#F5C518", use:"2. gyűrű" },
  { name:"Namkha Piros", hex:"#D42B2B", use:"3. gyűrű" },
  { name:"Namkha Zöld",  hex:"#2B8A3E", use:"4. gyűrű (belső)" },
];

const DOS   = ["Használd az előírt védett területtel (szimbólum szél./2 minden irányban)","Sötét felületen kék+ezüst vagy elsődleges változatot alkalmazz","Világos felületen krém+arany vagy monokróm változatot","Mindig egyenletesen skálázz, arányokat tartsd meg","Min. 32 px ikon, 120 px vízszintes wordmark","A gyűrűszínek sorrendje rögzített: fehér→sárga→piros→zöld"];
const DONTS = ["Ne nyújtsd, forgasd el vagy torzítsd","Ne változtasd a gyűrűszínek sorrendjét","Ne helyezd zsúfolt mintás háttérre","Ne cseréld le a tibeti ཨ betűt","Ne adj árnyékot, ragyogást, 3D-effektet","Ne alkalmazd alacsony kontrasztú felületen"];

const COMBOS = [
  { bg:"#1A2756", fg:"#E8EAF0", acc:"#C8A84B", label:"Elsődleges sötét" },
  { bg:"#1A2756", fg:"#E8EAF0", acc:"#A0A8C0", label:"Ezüst variáns" },
  { bg:"#F5F0E8", fg:"#1A2756", acc:"#C8A84B", label:"Krém / nyomtatás" },
  { bg:"#000000", fg:"#E8EAF0", acc:"#C8A84B", label:"Fekete alap" },
];

const PLATFORM_TABLE = [
  ["Facebook","Profilkép","170×170 px","Elsődleges ikon","Körbe vágva"],
  ["Facebook","Borítókép","820×312 px","Vízszintes wordmark","Bal logó + jobb szöveg"],
  ["Instagram","Profilkép","110×110 px","Elsődleges ikon","Körbe vágva"],
  ["Instagram","Post","1080×1080 px","Elsődleges ikon","#namkhasorig"],
  ["LinkedIn","Cég logó","300×300 px","Elsődleges ikon","Négyzetes"],
  ["LinkedIn","Borítókép","1128×191 px","Vízszintes wordmark","Ultra-széles banner"],
  ["Weboldal","Favicon","32×32 px","Ikon","Szöveg nélkül"],
  ["Weboldal","Header","120 px min.","Vízszintes wordmark","Sötét alapon ezüst"],
];

function NamkhaSVG({ s = 80 }: { s?: number }) {
  const c = s / 2;
  const rings = [{ d:4, col:"#FFFFFF" },{ d:13, col:"#F5C518" },{ d:22, col:"#D42B2B" },{ d:31, col:"#2B8A3E" }];
  return (
    <svg viewBox={`0 0 ${s} ${s}`} width={s} height={s} style={{ display:"block" }}>
      {rings.map((r,i) => { const h=c-r.d; return <rect key={i} x={c-h} y={c-h} width={h*2} height={h*2} fill="none" stroke={r.col} strokeWidth="2.2" transform={`rotate(45,${c},${c})`} />; })}
      <text x={c} y={c+4} textAnchor="middle" fontSize={s*0.15} fill={T.gold} fontWeight="bold">ཨ</text>
    </svg>
  );
}

function H({ title }: { title: string }) {
  return (
    <div style={{ textAlign:"center", marginBottom:"1.8rem" }}>
      <h2 style={{ fontFamily:T.serif, fontSize:"1.85rem", fontWeight:600, letterSpacing:"0.1em", color:T.silv, marginBottom:"0.5rem" }}>{title}</h2>
      <div style={{ width:50, height:2, background:T.gold, margin:"0 auto" }} />
    </div>
  );
}

function Card({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return <div style={{ background:T.card, border:`1px solid ${T.bord}`, borderRadius:10, ...style }}>{children}</div>;
}

function PlatformBadge({ color, letter }: { color: string; letter: string }) {
  return <div style={{ width:36, height:36, background:color, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.9rem", fontWeight:700, color:"#fff", flexShrink:0 }}>{letter}</div>;
}

export default function App() {
  return (
    <div style={{ background:T.bg, minHeight:"100vh", color:T.silv, fontFamily:T.sans }}>

      {/* @section: hero */}
      <header style={{ background:"linear-gradient(155deg,#07101e 0%,#1A2756 55%,#0f1830 100%)", padding:"72px 24px 52px", textAlign:"center", borderBottom:`1px solid ${T.bord}` }}>
        <NamkhaSVG s={96} />
        <h1 style={{ fontFamily:T.serif, fontSize:"clamp(2rem,5vw,3.5rem)", fontWeight:600, letterSpacing:"0.18em", color:T.silv, margin:"1.2rem 0 0.4rem" }}>NAMKHA SORIG</h1>
        <p style={{ fontSize:"1rem", letterSpacing:"0.2em", color:T.gold, fontWeight:300, marginBottom:"0.4rem" }}>ནམ་མཁའི་གསོ་རིག</p>
        <p style={{ fontSize:"0.78rem", letterSpacing:"0.15em", color:T.grey }}>Traditional Tibetian Medicine &amp; Coaching · Wien</p>
        <div style={{ marginTop:"2rem", display:"inline-block", padding:"0.4rem 1.5rem", border:`1px solid ${T.gold}`, borderRadius:2, fontSize:"0.62rem", letterSpacing:"0.22em", color:T.gold }}>BRAND IDENTITY GUIDE · 2025</div>
      </header>

      <main style={{ maxWidth:1080, margin:"0 auto", padding:"0 20px 80px" }}>

        {/* @section: logo-versions */}
        <section style={{ marginTop:72 }}>
          <H title="Logóváltozatok" />
          <p style={{ textAlign:"center", color:T.grey, fontSize:"0.87rem", maxWidth:560, margin:"0 auto 2rem", lineHeight:1.75 }}>
            A szimbólum 4 koncentrikus négyzet (fehér→sárga→piros→zöld), középen arany ཨ tibeti betűvel. Három fő változat.
          </p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:16 }}>
            {[
              { img:IMG.icon,  bg:"#1A2756", label:"Elsődleges ikon",     desc:"Profilkép, pecsét, app ikon" },
              { img:IMG.horiz, bg:"#1A2756", label:"Vízszintes wordmark", desc:"Fejléc, banner, e-mail aláírás" },
              { img:IMG.cream, bg:"#F5F0E8", label:"Krém – nyomtatáshoz", desc:"Névjegy, levélpapír, sajtóanyag" },
            ].map(v => (
              <Card key={v.label} style={{ overflow:"hidden" }}>
                <div style={{ background:v.bg, padding:"20px 14px", display:"flex", alignItems:"center", justifyContent:"center", minHeight:145 }}>
                  <img src={v.img} alt={v.label} style={{ maxWidth:"100%", maxHeight:125, objectFit:"contain" }} />
                </div>
                <div style={{ padding:"12px 16px" }}>
                  <p style={{ fontWeight:600, fontSize:"0.82rem", color:T.silv }}>{v.label}</p>
                  <p style={{ fontSize:"0.73rem", color:T.grey, marginTop:3 }}>{v.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* @section: color-palette */}
        <section style={{ marginTop:72 }}>
          <H title="Színpaletta" />
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(155px,1fr))", gap:12 }}>
            {COLORS.map(c => (
              <Card key={c.hex} style={{ overflow:"hidden" }}>
                <div style={{ background:c.hex, height:64, border:c.hex==="#FFFFFF"?`1px solid ${T.bord}`:"none" }} />
                <div style={{ padding:"10px 13px" }}>
                  <p style={{ fontWeight:600, fontSize:"0.78rem", color:T.silv }}>{c.name}</p>
                  <p style={{ fontFamily:"monospace", fontSize:"0.74rem", color:T.gold, margin:"3px 0" }}>{c.hex}</p>
                  <p style={{ fontSize:"0.68rem", color:T.grey, lineHeight:1.4 }}>{c.use}</p>
                </div>
              </Card>
            ))}
          </div>
          <div style={{ marginTop:18, background:T.card2, border:`1px solid ${T.bord}`, borderRadius:10, padding:"18px 22px" }}>
            <p style={{ fontSize:"0.65rem", letterSpacing:"0.15em", color:T.gold, textTransform:"uppercase", marginBottom:12 }}>Gyűrűszínek – Sorrendje (kívülről befelé)</p>
            <div style={{ display:"flex", alignItems:"center", gap:10, flexWrap:"wrap" }}>
              {[["#FFFFFF","Fehér"],["#F5C518","Sárga"],["#D42B2B","Piros"],["#2B8A3E","Zöld"]].map(([col,name],i) => (
                <div key={col} style={{ display:"flex", alignItems:"center", gap:7 }}>
                  <div style={{ width:26, height:26, borderRadius:"50%", background:col, border:col==="#FFFFFF"?`1px solid ${T.bord}`:"none", flexShrink:0 }} />
                  <span style={{ fontSize:"0.77rem", color:T.silv }}>{name}</span>
                  {i < 3 && <span style={{ color:T.grey, fontSize:"0.8rem", marginLeft:4 }}>→</span>}
                </div>
              ))}
              <div style={{ display:"flex", alignItems:"center", gap:7, marginLeft:10, borderLeft:`1px solid ${T.bord}`, paddingLeft:10 }}>
                <div style={{ width:20, height:20, borderRadius:"50%", background:T.gold, flexShrink:0 }} />
                <span style={{ fontSize:"0.71rem", color:T.grey }}>Közép: arany ཨ</span>
              </div>
            </div>
          </div>
        </section>

        {/* @section: typography */}
        <section style={{ marginTop:72 }}>
          <H title="Tipográfia" />
          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {[
              { role:"Display / Brand Name", fam:"Cormorant Garamond", weights:["Light 300","Regular 400","SemiBold 600","Bold 700"], sample:"NAMKHA SORIG", ss:{ fontFamily:T.serif, fontSize:"clamp(1.4rem,3vw,2rem)", fontWeight:600, letterSpacing:"0.14em" } as React.CSSProperties, desc:"Brandnév, fejezetcímek, elegáns szedés minden felületen." },
              { role:"Body / Tagline / UI", fam:"Inter", weights:["Light 300","Regular 400","Medium 500"], sample:"Traditional Tibetian Medicine & Coaching", ss:{ fontFamily:T.sans, fontSize:"0.9rem", letterSpacing:"0.06em" } as React.CSSProperties, desc:"Tagline, futószöveg, navigáció, gombok, UI elemek." },
              { role:"Tibeti írás (Unicode)", fam:"Rendszer Tibeti font", weights:["Regular 400"], sample:"ནམ་མཁའི་གསོ་རིག", ss:{ fontSize:"1.4rem" } as React.CSSProperties, desc:"Logóban és kommunikációs anyagokon kísérő jelleggel." },
            ].map(t => (
              <Card key={t.fam} style={{ padding:"20px 24px", display:"flex", flexWrap:"wrap", gap:16, alignItems:"center" }}>
                <div style={{ flex:"1 1 210px" }}>
                  <p style={{ fontSize:"0.65rem", letterSpacing:"0.16em", color:T.gold, textTransform:"uppercase", marginBottom:5 }}>{t.role}</p>
                  <p style={{ fontSize:"1rem", fontWeight:600, color:T.silv, marginBottom:3 }}>{t.fam}</p>
                  <p style={{ fontSize:"0.73rem", color:T.grey, marginBottom:9, lineHeight:1.6 }}>{t.desc}</p>
                  <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
                    {t.weights.map(w => <span key={w} style={{ padding:"2px 8px", border:`1px solid ${T.bord}`, borderRadius:20, fontSize:"0.67rem", color:T.grey }}>{w}</span>)}
                  </div>
                </div>
                <div style={{ flex:"1 1 180px", background:T.bg, borderRadius:8, padding:"14px 16px", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <p style={{ ...t.ss, color:T.silv, margin:0, textAlign:"center" }}>{t.sample}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* @section: usage-guide */}
        <section style={{ marginTop:72 }}>
          <H title="Logóhasználati Útmutató" />
          <Card style={{ padding:"22px 24px", marginBottom:14, display:"flex", flexWrap:"wrap", gap:22, alignItems:"center" }}>
            <div style={{ flex:"1 1 240px" }}>
              <p style={{ fontSize:"0.65rem", letterSpacing:"0.14em", color:T.gold, textTransform:"uppercase", marginBottom:8 }}>Védett Tér (Clear Space)</p>
              <p style={{ fontSize:"0.81rem", color:T.grey, lineHeight:1.75 }}>
                Minden irányban legalább a szimbólum <strong style={{ color:T.silv }}>szélességének fele (x/2)</strong> szabad terület szükséges. Ezen a területen belül más elem nem szerepelhet.
              </p>
            </div>
            <div style={{ flex:"0 0 auto", display:"flex", justifyContent:"center" }}>
              <div style={{ position:"relative", padding:24, border:`1.5px dashed ${T.gold}`, borderRadius:6, display:"inline-flex", flexDirection:"column", alignItems:"center" }}>
                <span style={{ position:"absolute", top:4, left:6, fontSize:"0.54rem", color:T.gold }}>x/2</span>
                <span style={{ position:"absolute", top:"50%", right:-16, fontSize:"0.54rem", color:T.gold }}>x/2</span>
                <NamkhaSVG s={64} />
                <p style={{ fontFamily:T.serif, fontSize:"0.68rem", letterSpacing:"0.1em", color:T.silv, marginTop:5, whiteSpace:"nowrap" }}>NAMKHA SORIG</p>
              </div>
            </div>
          </Card>
          <Card style={{ padding:"16px 22px", marginBottom:14 }}>
            <p style={{ fontSize:"0.65rem", letterSpacing:"0.14em", color:T.gold, textTransform:"uppercase", marginBottom:10 }}>Minimum Méret</p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:16 }}>
              {[["Ikon","32 × 32 px","Favicon, app"],["Ikon + szöveg","48 × 48 px","Avatár"],["Vízszintes","120 px","Fejléc, e-mail"],["Nyomtatás","15 mm","Névjegy"]].map(([l,m,u]) => (
                <div key={l} style={{ flex:"1 1 120px" }}>
                  <p style={{ fontSize:"0.78rem", fontWeight:600, color:T.silv }}>{l}</p>
                  <p style={{ fontFamily:"monospace", fontSize:"0.86rem", color:T.gold, margin:"2px 0" }}>{m}</p>
                  <p style={{ fontSize:"0.68rem", color:T.grey }}>{u}</p>
                </div>
              ))}
            </div>
          </Card>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", gap:14 }}>
            <Card style={{ borderLeft:"4px solid #2B8A3E", padding:"18px 18px" }}>
              <p style={{ fontSize:"0.65rem", letterSpacing:"0.14em", color:"#2B8A3E", textTransform:"uppercase", marginBottom:10 }}>✓ Helyes Használat</p>
              {DOS.map((d,i) => <div key={i} style={{ display:"flex", gap:7, marginBottom:7 }}><span style={{ color:"#2B8A3E", flexShrink:0, lineHeight:1.6 }}>✓</span><p style={{ fontSize:"0.78rem", color:T.grey, lineHeight:1.6, margin:0 }}>{d}</p></div>)}
            </Card>
            <Card style={{ borderLeft:"4px solid #D42B2B", padding:"18px 18px" }}>
              <p style={{ fontSize:"0.65rem", letterSpacing:"0.14em", color:"#D42B2B", textTransform:"uppercase", marginBottom:10 }}>✗ Kerülendő</p>
              {DONTS.map((d,i) => <div key={i} style={{ display:"flex", gap:7, marginBottom:7 }}><span style={{ color:"#D42B2B", flexShrink:0, lineHeight:1.6 }}>✗</span><p style={{ fontSize:"0.78rem", color:T.grey, lineHeight:1.6, margin:0 }}>{d}</p></div>)}
            </Card>
          </div>
        </section>

        {/* @section: color-combos */}
        <section style={{ marginTop:72 }}>
          <H title="Engedélyezett Kombinációk" />
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:13 }}>
            {COMBOS.map(c => (
              <div key={c.label} style={{ background:c.bg, border:`1px solid ${T.bord}`, borderRadius:10, padding:"18px 16px" }}>
                <p style={{ fontSize:"0.62rem", letterSpacing:"0.18em", color:c.acc, textTransform:"uppercase", marginBottom:7 }}>{c.label}</p>
                <p style={{ fontFamily:T.serif, fontSize:"1.2rem", fontWeight:600, letterSpacing:"0.1em", color:c.fg, marginBottom:2 }}>NAMKHA SORIG</p>
                <p style={{ fontSize:"0.62rem", color:c.acc, marginBottom:7 }}>ནམ་མཁའི་གསོ་རིག</p>
                <p style={{ fontSize:"0.63rem", fontFamily:"monospace", color:c.acc, opacity:0.6 }}>{c.bg} · {c.acc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* @section: social-media */}
        <section style={{ marginTop:72 }}>
          <H title="Social Media – Facebook" />
          <div style={{ display:"grid", gridTemplateColumns:"180px 1fr", gap:14, alignItems:"start", marginBottom:48 }}>
            <Card style={{ overflow:"hidden" }}>
              <div style={{ background:"#1A2756", padding:10, display:"flex", justifyContent:"center" }}>
                <img src={IMG.fbProfile} alt="FB profil" style={{ width:"100%", borderRadius:6 }} />
              </div>
              <div style={{ padding:"9px 12px" }}>
                <p style={{ fontSize:"0.71rem", color:T.silv, fontWeight:600 }}>Profilkép</p>
                <p style={{ fontSize:"0.68rem", color:T.grey, marginTop:2 }}>170×170 px · kör</p>
              </div>
            </Card>
            <Card style={{ overflow:"hidden" }}>
              <div style={{ background:"#1A2756", padding:"10px 10px 6px" }}>
                <img src={IMG.fbCover} alt="FB borítókép" style={{ width:"100%", borderRadius:6 }} />
              </div>
              <div style={{ padding:"9px 14px" }}>
                <p style={{ fontSize:"0.71rem", color:T.silv, fontWeight:600 }}>Borítókép</p>
                <p style={{ fontSize:"0.68rem", color:T.grey, marginTop:2 }}>820×312 px (16:9)</p>
              </div>
            </Card>
          </div>

          <H title="Social Media – Instagram" />
          <div style={{ display:"grid", gridTemplateColumns:"180px 1fr", gap:14, alignItems:"start", marginBottom:48 }}>
            <Card style={{ overflow:"hidden" }}>
              <div style={{ background:"#1A2756", padding:10, display:"flex", justifyContent:"center" }}>
                <img src={IMG.igProfile} alt="IG profil" style={{ width:"100%", borderRadius:"50%", border:`2px solid ${T.bord}` }} />
              </div>
              <div style={{ padding:"9px 12px" }}>
                <p style={{ fontSize:"0.71rem", color:T.silv, fontWeight:600 }}>Profilkép</p>
                <p style={{ fontSize:"0.68rem", color:T.grey, marginTop:2 }}>110×110 px · kör</p>
              </div>
            </Card>
            <Card style={{ padding:"18px 20px" }}>
              <p style={{ fontSize:"0.7rem", color:T.gold, marginBottom:10 }}>Instagram irányelvek</p>
              {["Körbe vágás miatt bőséges padding szükséges","Story/Reels borítóhoz 9:16 arányú változat ajánlott","Bio: Traditional Tibetian Medicine & Coaching | Wien","Hashtag: #namkhasorig #tibetanmedicine #wien","Post arány: 1080×1080 px (1:1)"].map((tip,i) => (
                <p key={i} style={{ fontSize:"0.77rem", color:T.grey, lineHeight:1.65, marginBottom:5 }}>· {tip}</p>
              ))}
            </Card>
          </div>

          <H title="Social Media – LinkedIn" />
          <div style={{ display:"grid", gridTemplateColumns:"180px 1fr", gap:14, alignItems:"start", marginBottom:14 }}>
            <Card style={{ overflow:"hidden" }}>
              <div style={{ background:"#1A2756", padding:10, display:"flex", justifyContent:"center" }}>
                <img src={IMG.liProfile} alt="LI profil" style={{ width:"100%", borderRadius:6 }} />
              </div>
              <div style={{ padding:"9px 12px" }}>
                <p style={{ fontSize:"0.71rem", color:T.silv, fontWeight:600 }}>Cég logó / Profil</p>
                <p style={{ fontSize:"0.68rem", color:T.grey, marginTop:2 }}>300×300 px</p>
              </div>
            </Card>
            <Card style={{ padding:"18px 20px" }}>
              <p style={{ fontSize:"0.7rem", color:T.gold, marginBottom:10 }}>LinkedIn irányelvek</p>
              {["Céges oldalnál négyzetes logó (300×300 px)","Borítóképnél ultra-széles 1128×191 px arány","Headline: Traditional Tibetian Medicine & Coaching","Tagline: Wien, Austria · Holisztikus életvezetés","About: tibeti gyógyítás és coaching ötvözése"].map((tip,i) => (
                <p key={i} style={{ fontSize:"0.77rem", color:T.grey, lineHeight:1.65, marginBottom:5 }}>· {tip}</p>
              ))}
            </Card>
          </div>
          <Card style={{ overflow:"hidden" }}>
            <div style={{ background:"#1A2756", padding:"10px 10px 6px" }}>
              <img src={IMG.liCover} alt="LI borítókép" style={{ width:"100%", borderRadius:6 }} />
            </div>
            <div style={{ padding:"9px 14px" }}>
              <p style={{ fontSize:"0.71rem", color:T.silv, fontWeight:600 }}>LinkedIn Borítókép</p>
              <p style={{ fontSize:"0.68rem", color:T.grey, marginTop:2 }}>1128×191 px · 21:9 banner</p>
            </div>
          </Card>
        </section>

        {/* @section: platform-summary */}
        <section style={{ marginTop:72 }}>
          <H title="Platform Összefoglaló" />
          <div style={{ overflowX:"auto", borderRadius:10, border:`1px solid ${T.bord}` }}>
            <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"0.79rem" }}>
              <thead>
                <tr style={{ background:T.card2 }}>
                  {["Platform","Elem","Méret","Logóváltozat","Megjegyzés"].map(h => (
                    <th key={h} style={{ padding:"10px 14px", textAlign:"left", fontSize:"0.66rem", letterSpacing:"0.1em", color:T.gold, textTransform:"uppercase", whiteSpace:"nowrap", borderBottom:`1px solid ${T.bord}` }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PLATFORM_TABLE.map((row,i) => (
                  <tr key={i} style={{ borderBottom:`1px solid ${T.bord}`, background:i%2===0?"transparent":"rgba(30,46,96,0.25)" }}>
                    {row.map((cell,j) => (
                      <td key={j} style={{ padding:"9px 14px", color:j===0?T.silv:j===2?T.gold:T.grey, fontFamily:j===2?"monospace":T.sans, whiteSpace:j<3?"nowrap":"normal" }}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </main>

      {/* @section: footer */}
      <footer style={{ borderTop:`1px solid ${T.bord}`, padding:"28px 24px", textAlign:"center" }}>
        <NamkhaSVG s={38} />
        <p style={{ fontFamily:T.serif, fontSize:"1rem", letterSpacing:"0.12em", color:T.silv, margin:"10px 0 3px" }}>NAMKHA SORIG</p>
        <p style={{ fontSize:"0.68rem", letterSpacing:"0.14em", color:T.grey }}>Traditional Tibetian Medicine &amp; Coaching · Wien</p>
        <p style={{ fontSize:"0.6rem", color:T.grey, opacity:0.4, marginTop:14 }}>Brand Identity Guide · © 2025 Namkha Sorig</p>
      </footer>
    </div>
  );
}
