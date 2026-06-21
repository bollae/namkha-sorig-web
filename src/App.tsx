const LOGO_PROFILE    = "https://skyagent-artifacts.skywork.ai/router/agent/2026-06-21/prod_agent_bb8df1bf-fc50-4a51-b68a-67357fb287cb/namkha_sorig_clean_profile_2_2c3c17871e164e3f9b777a28c58ade9a.png";
const LOGO_HORIZ_GOLD = "https://skyagent-artifacts.skywork.ai/router/agent/2026-06-21/prod_agent_bb8df1bf-fc50-4a51-b68a-67357fb287cb/namkha_sorig_horizontal_gold_A_2_7fe548845541452eac22366a9dd90c8f.png";
const LOGO_HORIZ_BLUE = "https://skyagent-artifacts.skywork.ai/router/agent/2026-06-21/prod_agent_bb8df1bf-fc50-4a51-b68a-67357fb287cb/namkha_sorig_mono_blue_silver_2_38368dae494e4693a460ddcf7214c823.png";
const LOGO_FB         = "https://skyagent-artifacts.skywork.ai/router/agent/2026-06-21/prod_agent_bb8df1bf-fc50-4a51-b68a-67357fb287cb/namkha_sorig_clean_facebook_2_256958677ea8449ebce997782b7c788d.png";
const LOGO_BANNER     = "https://skyagent-artifacts.skywork.ai/router/agent/2026-06-21/prod_agent_bb8df1bf-fc50-4a51-b68a-67357fb287cb/namkha_sorig_clean_banner_2_ee8d449272a54042ac1d1275e0ab094f.png";
const LOGO_PROFILE_BW = "https://skyagent-artifacts.skywork.ai/router/agent/2026-06-21/prod_agent_bb8df1bf-fc50-4a51-b68a-67357fb287cb/namkha_sorig_profile_2_d8579de7cda94bfda1b9b349209feba6.png";

const BG   = "#0F1830";
const CARD  = "#1A2756";
const CARD2 = "#1e2e60";
const BORD  = "rgba(168,176,210,0.15)";
const GOLD  = "#C8A84B";
const SILV  = "#E8EAF0";
const GREY  = "#A0A8C0";
const SERIF = "'Cormorant Garamond', Georgia, serif";
const SANS  = "'Inter', sans-serif";

const colors = [
  { name: "Deep Indigo",   hex: "#1A2756", usage: "Elsődleges háttér"          },
  { name: "Silver White",  hex: "#E8EAF0", usage: "Elsődleges szöveg"          },
  { name: "Gold",          hex: "#C8A84B", usage: "Tibeti ཨ · Accent"          },
  { name: "Cream",         hex: "#F5F0E8", usage: "Alternatív / nyomtatott alap"},
  { name: "Silver Grey",   hex: "#A0A8C0", usage: "Másodlagos szöveg"          },
  { name: "Namkha Fehér",  hex: "#FFFFFF", usage: "1. gyűrű (külső)"           },
  { name: "Namkha Sárga",  hex: "#F5C518", usage: "2. gyűrű"                   },
  { name: "Namkha Piros",  hex: "#D42B2B", usage: "3. gyűrű"                   },
  { name: "Namkha Zöld",   hex: "#2B8A3E", usage: "4. gyűrű"                   },
  { name: "Namkha Kék",    hex: "#1B5EC7", usage: "5. gyűrű (belső)"           },
];

const dos = [
  "Használd a logót az előírt védett területtel (szimbólum szélességének fele minden oldalon)",
  "Sötét felületen kék+ezüst vagy elsődleges színes változatot alkalmazz",
  "Világos felületen krém+arany vagy fekete monokróm változatot használj",
  "Tartsd meg az arányokat – mindig egyenletesen skálázz",
  "Minimum 32 px az ikonhoz, 120 px a vízszintes wordmarkhoz",
  "A Namkha gyűrűszínek sorrendje rögzített: fehér→sárga→piros→zöld→kék",
];

const donts = [
  "Ne nyújtsd, forgasd el vagy torzítsd a logót",
  "Ne változtasd meg a gyűrűszínek sorrendjét",
  "Ne helyezd busy vagy erős mintás háttérre",
  "Ne cseréld le a tibeti ཨ betűt más karakterre",
  "Ne adj hozzá árnyékot, ragyogást vagy 3D-effekteket",
  "Ne használd alacsony kontrasztú felületen",
];

function NamkhaSVG({ size = 80 }: { size?: number }) {
  const s = size;
  const cx = s / 2, cy = s / 2;
  const rings = [
    { inset: 4,  stroke: "#FFFFFF" },
    { inset: 13, stroke: "#F5C518" },
    { inset: 22, stroke: "#D42B2B" },
    { inset: 31, stroke: "#2B8A3E" },
    { inset: 40, stroke: "#1B5EC7" },
  ];
  return (
    <svg viewBox={`0 0 ${s} ${s}`} width={s} height={s} style={{ display: "block" }}>
      {rings.map((r, i) => {
        const half = s / 2 - r.inset;
        return (
          <rect
            key={i}
            x={cx - half} y={cy - half}
            width={half * 2} height={half * 2}
            fill="none" stroke={r.stroke} strokeWidth="2.2"
            transform={`rotate(45,${cx},${cy})`}
          />
        );
      })}
      <text x={cx} y={cy + 5} textAnchor="middle" fontSize={s * 0.15} fill={GOLD} fontWeight="bold">ཨ</text>
    </svg>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div style={{ textAlign: "center", marginBottom: "2rem" }}>
      <h2 style={{ fontFamily: SERIF, fontSize: "1.9rem", fontWeight: 600, letterSpacing: "0.1em", color: SILV, marginBottom: "0.6rem" }}>
        {title}
      </h2>
      <div style={{ width: 52, height: 2, background: GOLD, margin: "0 auto" }} />
    </div>
  );
}

export default function App() {
  return (
    <div style={{ background: BG, minHeight: "100vh", color: SILV, fontFamily: SANS }}>

      {/* ── HERO ── */}
      {/* @section: hero */}
      <header style={{ background: `linear-gradient(160deg,#080f22 0%,#1A2756 55%,#0f1830 100%)`, padding: "72px 24px 56px", textAlign: "center", borderBottom: `1px solid ${BORD}` }}>
        <NamkhaSVG size={96} />
        <h1 style={{ fontFamily: SERIF, fontSize: "clamp(2rem,5vw,3.6rem)", fontWeight: 600, letterSpacing: "0.18em", color: SILV, margin: "1.2rem 0 0.4rem" }}>
          NAMKHA SORIG
        </h1>
        <p style={{ fontSize: "1rem", letterSpacing: "0.2em", color: GOLD, fontWeight: 300, marginBottom: "0.4rem" }}>
          ནམ་མཁའི་གསོ་རིག
        </p>
        <p style={{ fontSize: "0.8rem", letterSpacing: "0.16em", color: GREY }}>
          Traditional Tibetian Medicine &amp; Coaching · Wien
        </p>
        <div style={{ marginTop: "2.2rem", display: "inline-block", padding: "0.45rem 1.6rem", border: `1px solid ${GOLD}`, borderRadius: 2, fontSize: "0.65rem", letterSpacing: "0.22em", color: GOLD }}>
          BRAND IDENTITY GUIDE · 2025
        </div>
      </header>

      <main style={{ maxWidth: 1080, margin: "0 auto", padding: "0 20px 80px" }}>

        {/* ── LOGO VERSIONS ── */}
        {/* @section: logo-versions */}
        <section style={{ marginTop: 72 }}>
          <SectionHeader title="Logóváltozatok" />
          <p style={{ textAlign: "center", color: GREY, fontSize: "0.88rem", maxWidth: 580, margin: "0 auto 2.4rem", lineHeight: 1.75 }}>
            Négy fő változat — elsődleges, ezüst monokróm, vízszintes kék és vízszintes krém. Minden felhasználási helyen a megfelelő változatot kell alkalmazni.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 18 }}>
            {[
              { img: LOGO_PROFILE,    bg: "#1A2756", label: "Elsődleges ikon",             desc: "Profilkép, app ikon, nyomtatott pecsét" },
              { img: LOGO_PROFILE_BW, bg: "#1A2756", label: "Ezüst monokróm ikon",         desc: "Alternatív sötét felületekre"            },
              { img: LOGO_HORIZ_BLUE, bg: "#1A2756", label: "Vízszintes – Kék / Ezüst",    desc: "Fejléc, banner, e-mail aláírás"          },
              { img: LOGO_HORIZ_GOLD, bg: "#F5F0E8", label: "Vízszintes – Krém / Arany",   desc: "Nyomtatás, fejléces papír, névjegy"      },
            ].map(v => (
              <div key={v.label} style={{ background: CARD, border: `1px solid ${BORD}`, borderRadius: 10, overflow: "hidden" }}>
                <div style={{ background: v.bg, padding: "22px 14px", display: "flex", alignItems: "center", justifyContent: "center", minHeight: 150 }}>
                  <img src={v.img} alt={v.label} style={{ maxWidth: "100%", maxHeight: 130, objectFit: "contain" }} />
                </div>
                <div style={{ padding: "14px 18px" }}>
                  <p style={{ fontWeight: 600, fontSize: "0.82rem", color: SILV }}>{v.label}</p>
                  <p style={{ fontSize: "0.75rem", color: GREY, marginTop: 4 }}>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── COLOR PALETTE ── */}
        {/* @section: color-palette */}
        <section style={{ marginTop: 80 }}>
          <SectionHeader title="Színpaletta" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(170px,1fr))", gap: 14 }}>
            {colors.map(c => (
              <div key={c.hex} style={{ background: CARD, border: `1px solid ${BORD}`, borderRadius: 10, overflow: "hidden" }}>
                <div style={{ background: c.hex, height: 72, border: c.hex === "#FFFFFF" ? `1px solid ${BORD}` : "none" }} />
                <div style={{ padding: "11px 14px" }}>
                  <p style={{ fontWeight: 600, fontSize: "0.8rem", color: SILV }}>{c.name}</p>
                  <p style={{ fontFamily: "monospace", fontSize: "0.76rem", color: GOLD, margin: "3px 0" }}>{c.hex}</p>
                  <p style={{ fontSize: "0.7rem", color: GREY, lineHeight: 1.4 }}>{c.usage}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Ring sequence */}
          <div style={{ marginTop: 24, background: CARD2, border: `1px solid ${BORD}`, borderRadius: 10, padding: "22px 26px" }}>
            <p style={{ fontSize: "0.68rem", letterSpacing: "0.15em", color: GOLD, textTransform: "uppercase", marginBottom: 14 }}>
              Namkha Gyűrűszínek – Sorrendje (kívülről befelé)
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              {[["#FFFFFF","Fehér"],["#F5C518","Sárga"],["#D42B2B","Piros"],["#2B8A3E","Zöld"],["#1B5EC7","Kék"]].map(([col, name], i) => (
                <div key={col} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: col, border: col === "#FFFFFF" ? `1px solid ${BORD}` : "none", flexShrink: 0 }} />
                  <span style={{ fontSize: "0.78rem", color: SILV }}>{name}</span>
                  {i < 4 && <span style={{ color: GREY, fontSize: "0.8rem", marginLeft: 4 }}>→</span>}
                </div>
              ))}
              <div style={{ display: "flex", alignItems: "center", gap: 7, marginLeft: 12, borderLeft: `1px solid ${BORD}`, paddingLeft: 12 }}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", background: GOLD, flexShrink: 0 }} />
                <span style={{ fontSize: "0.74rem", color: GREY }}>Közép: arany ཨ</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── TYPOGRAPHY ── */}
        {/* @section: typography */}
        <section style={{ marginTop: 80 }}>
          <SectionHeader title="Tipográfia" />
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {[
              {
                role: "Display / Brand Name", family: "Cormorant Garamond",
                weights: ["Light 300","Regular 400","SemiBold 600","Bold 700"],
                sample: "NAMKHA SORIG",
                sStyle: { fontFamily: SERIF, fontSize: "clamp(1.5rem,3.5vw,2.2rem)", fontWeight: 600, letterSpacing: "0.14em" },
                desc: "Brandnév, fejezetcímek, elegáns szedés minden kommunikációs felületen.",
              },
              {
                role: "Body / Tagline / UI", family: "Inter",
                weights: ["Light 300","Regular 400","Medium 500","SemiBold 600"],
                sample: "Traditional Tibetian Medicine & Coaching",
                sStyle: { fontFamily: SANS, fontSize: "0.95rem", fontWeight: 400, letterSpacing: "0.06em" },
                desc: "Tagline, futószöveg, navigáció, gombok és minden UI szöveg.",
              },
              {
                role: "Tibeti írás (Unicode)", family: "Rendszer Tibeti font",
                weights: ["Regular 400"],
                sample: "ནམ་མཁའི་གསོ་རིག",
                sStyle: { fontSize: "1.5rem", fontWeight: 400, letterSpacing: "0.02em" },
                desc: "Logóban és kommunikációs anyagokon, kísérő jellegű elemként.",
              },
            ].map(t => (
              <div key={t.family} style={{ background: CARD, border: `1px solid ${BORD}`, borderRadius: 10, padding: "24px 28px", display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center" }}>
                <div style={{ flex: "1 1 240px" }}>
                  <p style={{ fontSize: "0.68rem", letterSpacing: "0.16em", color: GOLD, textTransform: "uppercase", marginBottom: 6 }}>{t.role}</p>
                  <p style={{ fontSize: "1.05rem", fontWeight: 600, color: SILV, marginBottom: 4 }}>{t.family}</p>
                  <p style={{ fontSize: "0.76rem", color: GREY, marginBottom: 12, lineHeight: 1.6 }}>{t.desc}</p>
                  <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                    {t.weights.map(w => (
                      <span key={w} style={{ padding: "2px 9px", border: `1px solid ${BORD}`, borderRadius: 20, fontSize: "0.68rem", color: GREY }}>{w}</span>
                    ))}
                  </div>
                </div>
                <div style={{ flex: "1 1 200px", background: BG, borderRadius: 8, padding: "18px 20px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <p style={{ ...t.sStyle, color: SILV, margin: 0, textAlign: "center" }}>{t.sample}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Type scale */}
          <div style={{ marginTop: 20, background: CARD2, border: `1px solid ${BORD}`, borderRadius: 10, padding: "22px 26px" }}>
            <p style={{ fontSize: "0.68rem", letterSpacing: "0.14em", color: GOLD, textTransform: "uppercase", marginBottom: 14 }}>Szedési Hierarchia</p>
            {[
              { label:"H1 – Brand",   spec:"3.6rem / 600", sample:"NAMKHA SORIG",                                    style:{ fontFamily:SERIF, fontSize:"clamp(1.4rem,3vw,2rem)", fontWeight:600, letterSpacing:"0.14em" } },
              { label:"H2 – Cím",     spec:"2rem / 600",   sample:"Tibeti gyógyítás hagyománya",                     style:{ fontFamily:SERIF, fontSize:"clamp(1.1rem,2.5vw,1.5rem)", fontWeight:600 } },
              { label:"Tagline",      spec:"0.8rem / 300", sample:"Traditional Tibetian Medicine & Coaching",        style:{ fontFamily:SANS,  fontSize:"0.78rem", fontWeight:300, letterSpacing:"0.18em" } },
              { label:"Body",         spec:"1rem / 400",   sample:"A Namkha Sorig a test, a lélek és a szellem harmóniájára épül.", style:{ fontFamily:SANS, fontSize:"0.85rem", fontWeight:400, lineHeight:1.7 } },
              { label:"Tibeti",       spec:"1.1rem / 400", sample:"ནམ་མཁའི་གསོ་རིག",                               style:{ fontSize:"1rem", fontWeight:400 } },
            ].map(r => (
              <div key={r.label} style={{ display:"flex", alignItems:"center", gap:14, padding:"9px 0", borderBottom:`1px solid ${BORD}`, flexWrap:"wrap" }}>
                <span style={{ minWidth:100, fontSize:"0.68rem", color:GREY, flexShrink:0 }}>{r.label}</span>
                <span style={{ minWidth:88, fontSize:"0.65rem", color:GOLD, fontFamily:"monospace", flexShrink:0 }}>{r.spec}</span>
                <span style={{ ...r.style, color:SILV }}>{r.sample}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── USAGE GUIDE ── */}
        {/* @section: usage-guide */}
        <section style={{ marginTop: 80 }}>
          <SectionHeader title="Logóhasználati Útmutató" />

          {/* Clear space */}
          <div style={{ background: CARD, border: `1px solid ${BORD}`, borderRadius: 10, padding: "26px 28px", marginBottom: 20, display: "flex", flexWrap: "wrap", gap: 28, alignItems: "center" }}>
            <div style={{ flex: "1 1 260px" }}>
              <p style={{ fontSize: "0.68rem", letterSpacing: "0.14em", color: GOLD, textTransform: "uppercase", marginBottom: 10 }}>Védett Tér (Clear Space)</p>
              <p style={{ fontSize: "0.83rem", color: GREY, lineHeight: 1.75 }}>
                A logó körül minden irányban legalább a szimbólum <strong style={{ color: SILV }}>szélességének felével (x/2)</strong> egyenlő szabad területet kell fenntartani. Ezen a területen belül semmilyen más szöveg, kép vagy grafikai elem nem jelenhet meg.
              </p>
            </div>
            <div style={{ flex: "1 1 180px", display: "flex", justifyContent: "center" }}>
              <div style={{ position: "relative", padding: 28, border: `1.5px dashed ${GOLD}`, borderRadius: 6, display: "inline-flex", flexDirection: "column", alignItems: "center" }}>
                <span style={{ position: "absolute", top: 4, left: 6, fontSize: "0.58rem", color: GOLD }}>x/2</span>
                <span style={{ position: "absolute", bottom: 28, right: -22, fontSize: "0.58rem", color: GOLD }}>x/2 →</span>
                <NamkhaSVG size={72} />
                <p style={{ fontFamily: SERIF, fontSize: "0.75rem", letterSpacing: "0.1em", color: SILV, marginTop: 6, whiteSpace: "nowrap" }}>NAMKHA SORIG</p>
              </div>
            </div>
          </div>

          {/* Min size */}
          <div style={{ background: CARD, border: `1px solid ${BORD}`, borderRadius: 10, padding: "20px 26px", marginBottom: 20 }}>
            <p style={{ fontSize: "0.68rem", letterSpacing: "0.14em", color: GOLD, textTransform: "uppercase", marginBottom: 14 }}>Minimum Méret</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
              {[
                { label:"Ikon önállóan",       min:"32 × 32 px",  use:"Favicon, app ikon"    },
                { label:"Ikon + szöveg",        min:"48 × 48 px",  use:"Social avatár"        },
                { label:"Vízszintes wordmark",  min:"120 px széles",use:"Fejléc, e-mail"      },
                { label:"Nyomtatás (ikon)",     min:"15 mm",        use:"Névjegykártya"        },
              ].map(m => (
                <div key={m.label} style={{ flex: "1 1 150px" }}>
                  <p style={{ fontSize: "0.8rem", fontWeight: 600, color: SILV }}>{m.label}</p>
                  <p style={{ fontFamily: "monospace", fontSize: "0.9rem", color: GOLD, margin: "3px 0" }}>{m.min}</p>
                  <p style={{ fontSize: "0.7rem", color: GREY }}>{m.use}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Do / Don't */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 18 }}>
            <div style={{ background: CARD, borderLeft: "4px solid #2B8A3E", borderRadius: 10, padding: "22px 22px" }}>
              <p style={{ fontSize: "0.68rem", letterSpacing: "0.14em", color: "#2B8A3E", textTransform: "uppercase", marginBottom: 14 }}>✓ Helyes Használat</p>
              {dos.map((d, i) => (
                <div key={i} style={{ display: "flex", gap: 9, marginBottom: 9, alignItems: "flex-start" }}>
                  <span style={{ color: "#2B8A3E", fontWeight: 700, lineHeight: 1.6, flexShrink: 0 }}>✓</span>
                  <p style={{ fontSize: "0.8rem", color: GREY, lineHeight: 1.6, margin: 0 }}>{d}</p>
                </div>
              ))}
            </div>
            <div style={{ background: CARD, borderLeft: "4px solid #D42B2B", borderRadius: 10, padding: "22px 22px" }}>
              <p style={{ fontSize: "0.68rem", letterSpacing: "0.14em", color: "#D42B2B", textTransform: "uppercase", marginBottom: 14 }}>✗ Kerülendő</p>
              {donts.map((d, i) => (
                <div key={i} style={{ display: "flex", gap: 9, marginBottom: 9, alignItems: "flex-start" }}>
                  <span style={{ color: "#D42B2B", fontWeight: 700, lineHeight: 1.6, flexShrink: 0 }}>✗</span>
                  <p style={{ fontSize: "0.8rem", color: GREY, lineHeight: 1.6, margin: 0 }}>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── APPLICATIONS ── */}
        {/* @section: applications */}
        <section style={{ marginTop: 80 }}>
          <SectionHeader title="Alkalmazási Példák" />
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <p style={{ fontSize: "0.68rem", letterSpacing: "0.14em", color: GOLD, textTransform: "uppercase", marginBottom: 10 }}>Facebook Borítókép · 16:9</p>
              <img src={LOGO_FB} alt="Facebook borítókép" style={{ width: "100%", borderRadius: 8, border: `1px solid ${BORD}`, display: "block" }} />
            </div>
            <div>
              <p style={{ fontSize: "0.68rem", letterSpacing: "0.14em", color: GOLD, textTransform: "uppercase", marginBottom: 10 }}>Weboldal Banner · 21:9</p>
              <img src={LOGO_BANNER} alt="Weboldal banner" style={{ width: "100%", borderRadius: 8, border: `1px solid ${BORD}`, display: "block" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
              <div>
                <p style={{ fontSize: "0.68rem", letterSpacing: "0.14em", color: GOLD, textTransform: "uppercase", marginBottom: 10 }}>Profilkép – Elsődleges</p>
                <img src={LOGO_PROFILE} alt="Profilkép elsődleges" style={{ width: "100%", borderRadius: 8, border: `1px solid ${BORD}`, display: "block" }} />
              </div>
              <div>
                <p style={{ fontSize: "0.68rem", letterSpacing: "0.14em", color: GOLD, textTransform: "uppercase", marginBottom: 10 }}>Profilkép – Ezüst</p>
                <img src={LOGO_PROFILE_BW} alt="Profilkép ezüst" style={{ width: "100%", borderRadius: 8, border: `1px solid ${BORD}`, display: "block" }} />
              </div>
            </div>
          </div>
        </section>

        {/* ── COLOR COMBOS ── */}
        {/* @section: color-combos */}
        <section style={{ marginTop: 80 }}>
          <SectionHeader title="Engedélyezett Kombinációk" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16 }}>
            {[
              { bg:"#1A2756", fg:SILV,    acc:GOLD,    label:"Elsődleges" },
              { bg:"#1A2756", fg:SILV,    acc:"#A0A8C0",label:"Elsődleges ezüst" },
              { bg:"#F5F0E8", fg:"#1A2756",acc:"#C8A84B",label:"Krém / nyomtatás" },
              { bg:"#000000", fg:SILV,    acc:GOLD,    label:"Fekete alap" },
            ].map(c => (
              <div key={c.label} style={{ background: c.bg, border: `1px solid ${BORD}`, borderRadius: 10, padding: "22px 18px" }}>
                <p style={{ fontSize: "0.65rem", letterSpacing: "0.18em", color: c.acc, textTransform: "uppercase", marginBottom: 8 }}>{c.label}</p>
                <p style={{ fontFamily: SERIF, fontSize: "1.25rem", fontWeight: 600, letterSpacing: "0.1em", color: c.fg, marginBottom: 3 }}>NAMKHA SORIG</p>
                <p style={{ fontSize: "0.65rem", letterSpacing: "0.1em", color: c.acc, marginBottom: 8 }}>ནམ་མཁའི་གསོ་རིག</p>
                <p style={{ fontSize: "0.68rem", fontFamily: "monospace", color: c.acc, opacity: 0.65 }}>{c.bg} + {c.acc}</p>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* ── FOOTER ── */}
      {/* @section: footer */}
      <footer style={{ borderTop: `1px solid ${BORD}`, padding: "28px 24px", textAlign: "center" }}>
        <NamkhaSVG size={40} />
        <p style={{ fontFamily: SERIF, fontSize: "1rem", letterSpacing: "0.12em", color: SILV, margin: "10px 0 3px" }}>NAMKHA SORIG</p>
        <p style={{ fontSize: "0.7rem", letterSpacing: "0.14em", color: GREY }}>Traditional Tibetian Medicine &amp; Coaching · Wien</p>
        <p style={{ fontSize: "0.62rem", color: GREY, opacity: 0.45, marginTop: 14 }}>Brand Identity Guide · © 2025 Namkha Sorig</p>
      </footer>

    </div>
  );
}
