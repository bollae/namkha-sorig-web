import { useState, useEffect } from "react";

const LOGO_ICON  = "https://skyagent-artifacts.skywork.ai/router/agent/2026-06-21/prod_agent_bb8df1bf-fc50-4a51-b68a-67357fb287cb/logo_icon_2_8cb0a38220f946a1a0c81b73cb3e2f39.png";
const LOGO_HORIZ = "https://skyagent-artifacts.skywork.ai/router/agent/2026-06-21/prod_agent_bb8df1bf-fc50-4a51-b68a-67357fb287cb/logo_horizontal_2_14b895ed1f464cd99dd69cc3192a2b9c.png";

/* ── Design tokens ─────────────────────────────────────────────── */
const C = {
  bg:     "#0F1830",
  navy:   "#1A2756",
  navy2:  "#1e2e60",
  bord:   "rgba(168,176,210,0.13)",
  gold:   "#C8A84B",
  silv:   "#E8EAF0",
  grey:   "#A0A8C0",
  cream:  "#F5F0E8",
  serif:  "'Cormorant Garamond', Georgia, serif",
  sans:   "'Inter', sans-serif",
};

/* ── Namkha SVG icon ────────────────────────────────────────────── */
function Namkha({ s = 72, dark = false }: { s?: number; dark?: boolean }) {
  const c = s / 2;
  const rings = dark
    ? [{ d:4, col:"#1A2756" },{ d:13, col:"#243a80" },{ d:22, col:"#1B5EC7" },{ d:31, col:"#2B8A3E" }]
    : [{ d:4, col:"#FFFFFF" },{ d:13, col:"#F5C518" },{ d:22, col:"#D42B2B" },{ d:31, col:"#2B8A3E" }];
  return (
    <svg viewBox={`0 0 ${s} ${s}`} width={s} height={s} style={{ display:"block", flexShrink:0 }}>
      {rings.map((r, i) => {
        const h = c - r.d;
        return <rect key={i} x={c-h} y={c-h} width={h*2} height={h*2} fill="none" stroke={r.col} strokeWidth="2" transform={`rotate(45,${c},${c})`} />;
      })}
      <text x={c} y={c+4} textAnchor="middle" fontSize={s*0.16} fill={C.gold} fontWeight="bold">ཨ</text>
    </svg>
  );
}

/* ── Content ────────────────────────────────────────────────────── */
const CONTENT = {
  en: {
    nav: ["About","Services","Contact"],
    heroSub: "Traditional Tibetian Medicine & Life Coaching",
    heroLoc: "Vienna, Austria",
    heroCta: "Book a Session",
    heroCtaSub: "Scroll to discover",
    aboutLabel: "About",
    aboutTitle: "Where Ancient Wisdom\nMeets Modern Life",
    aboutText: "Namkha Sorig is rooted in Sowa Rigpa \u2014 the Tibetan science of healing, one of the world's oldest holistic medical traditions. Practised in Vienna by Zolt\u00e1n Susk\u00f3, each session integrates traditional Tibetan bodywork, elemental diagnosis, and transformative life coaching to restore balance in body, mind and spirit.\n\nThe name Namkha Sorig (\u0f53\u0f58\u0f0b\u0f58\u0f41\u0f0b\u0f56\u0f66\u0f7c\u0f0b\u0f62\u0f72\u0f42) means 'the healing knowledge of the sky' \u2014 reflecting an approach that is as boundless as the space within us.",
    aboutName: "Zoltán Suskó",
    aboutRole: "Tibetan Medicine Practitioner & Life Coach",
    servicesLabel: "Services",
    servicesTitle: "Offerings",
    services: [
      {
        icon: "◈",
        title: "Ku Nye Tibetan Massage",
        desc: "A traditional Tibetan bodywork therapy combining acupressure, warm oil application and gentle movement. Ku Nye works with the body's energy channels (tsa) to dissolve blockages, relieve tension and restore the flow of vital energy.",
        items: ["Full body Ku Nye session (90 min)","Focused therapeutic massage (60 min)","Warm medicinal oil treatments"],
      },
      {
        icon: "◇",
        title: "Tibetan Life Coaching",
        desc: "Drawing on the wisdom of Tibetan medicine and Buddhist psychology, coaching sessions explore the root causes of imbalance — physical, emotional and spiritual. Together we create a personal path toward clarity, resilience and wellbeing.",
        items: ["Individual coaching sessions (60 min)","Elemental constitution assessment","Lifestyle & nutrition guidance based on Tibetan medicine"],
      },
      {
        icon: "◉",
        title: "Combined Programme",
        desc: "A deeply integrative experience combining Ku Nye bodywork and coaching in a single extended session. Ideal for those seeking a holistic reset or beginning a longer transformative journey.",
        items: ["Integrated session (120 min)","Monthly wellness package","Personalised home practice plan"],
      },
    ],
    contactLabel: "Contact",
    contactTitle: "Get in Touch",
    contactText: "Sessions are held in Vienna. Bookings by phone or message.",
    phone: "+43 664 255 3431",
    location: "Wien, Austria",
    formName: "Your name",
    formMsg: "Your message",
    formSend: "Send Message",
    footerRights: "All rights reserved.",
  },
  hu: {
    nav: ["Rólam","Szolgáltatások","Kapcsolat"],
    heroSub: "Hagyományos Tibeti Orvoslás & Life Coaching",
    heroLoc: "Bécs, Ausztria",
    heroCta: "Időpontfoglalás",
    heroCtaSub: "Görgess tovább",
    aboutLabel: "Rólam",
    aboutTitle: "Ahol az ősi bölcsesség\ntalálkozik a modern élettel",
    aboutText: "A Namkha Sorig a Sowa Rigp\u00e1n alapul \u2014 a tibeti gy\u00f3gy\u00edt\u00e1s tudom\u00e1ny\u00e1n, a vil\u00e1g egyik legr\u00e9gibb holisztikus orvosi hagyom\u00e1ny\u00e1n. A b\u00e9csi praxis alap\u00edt\u00f3ja Susk\u00f3 Zolt\u00e1n, akinek \u00fcl\u00e9sei hagyom\u00e1nyos tibeti testmunk\u00e1t, elemi diagn\u00f3zist \u00e9s transzformat\u00edv life coachinget \u00f6tv\u00f6znek \u2014 vissza\u00e1ll\u00edtva a test, az elme \u00e9s a l\u00e9lek egyens\u00faly\u00e1t.\n\nA Namkha Sorig (\u0f53\u0f58\u0f0b\u0f58\u0f41\u0f0b\u0f56\u0f66\u0f7c\u0f0b\u0f62\u0f72\u0f42) neve azt jelenti: 'az \u00e9g gy\u00f3gy\u00edt\u00f3 tud\u00e1sa' \u2014 t\u00fckr\u00f6zve egy olyan megk\u00f6zel\u00edt\u00e9st, amely olyan hat\u00e1rtalan, mint a benn\u00fcnk l\u00e9v\u0151 t\u00e9r.",
    aboutName: "Suskó Zoltán",
    aboutRole: "Tibeti Gyógyító & Life Coach",
    servicesLabel: "Szolgáltatások",
    servicesTitle: "Kínálat",
    services: [
      {
        icon: "◈",
        title: "Ku Nye Tibeti Masszázs",
        desc: "Hagyományos tibeti testmunka-terápia, amely akupresszúrát, meleg olajkezelést és finom mozgást ötvöz. A Ku Nye a test energiacsatornáival (tsa) dolgozik — feloldja a blokkokat, enyhíti a feszültséget és helyreállítja a vitális energia áramlását.",
        items: ["Teljes testű Ku Nye kezelés (90 perc)","Célzott terápiás masszázs (60 perc)","Meleg gyógynövényes olajkezelések"],
      },
      {
        icon: "◇",
        title: "Tibeti Life Coaching",
        desc: "A tibeti orvoslás és a buddhista pszichológia bölcsességére támaszkodva a coaching ülések feltárják az egyensúlyhiány gyökereit — testileg, érzelmileg és lelkileg. Együtt személyes utat alkotunk a tisztaság, a reziliencia és a jóllét felé.",
        items: ["Egyéni coaching ülés (60 perc)","Elemi alkatfelmérés","Életmód- és táplálkozási tanácsadás tibeti szemlélettel"],
      },
      {
        icon: "◉",
        title: "Kombinált Program",
        desc: "Mélyen integratív élmény, amely a Ku Nye testmunkát és a coachinget egyetlen kiterjesztett ülésben ötvözi. Ideális azoknak, akik holisztikus megújulást keresnek, vagy egy hosszabb transzformatív út elején állnak.",
        items: ["Integrált ülés (120 perc)","Havi wellness csomag","Személyre szabott otthoni gyakorlati terv"],
      },
    ],
    contactLabel: "Kapcsolat",
    contactTitle: "Lépj kapcsolatba",
    contactText: "Az üléseket Bécsben tartom. Foglalás telefonon vagy üzenetben.",
    phone: "+43 664 255 3431",
    location: "Bécs, Ausztria",
    formName: "Neved",
    formMsg: "Üzeneted",
    formSend: "Üzenet küldése",
    footerRights: "Minden jog fenntartva.",
  },
};

/* ── Helpers ────────────────────────────────────────────────────── */
function scrollTo(id: string) {
  if (typeof document === "undefined") return;
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function GoldLine() {
  return <div style={{ width:48, height:2, background:C.gold, margin:"0 auto" }} />;
}

function SectionLabel({ text }: { text: string }) {
  return (
    <p style={{ fontSize:"0.65rem", letterSpacing:"0.25em", color:C.gold, textTransform:"uppercase", textAlign:"center", marginBottom:"0.8rem" }}>
      {text}
    </p>
  );
}

/* ── Main App ───────────────────────────────────────────────────── */
export default function App() {
  const [lang, setLang] = useState<"en"|"hu">("en");
  const [scrolled, setScrolled] = useState(false);
  const t = CONTENT[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navIds = ["about","services","contact"];

  return (
    <div style={{ background:C.bg, minHeight:"100vh", color:C.silv, fontFamily:C.sans }}>

      {/* ── NAV ── */}
      {/* @section: nav */}
      <nav style={{
        position:"fixed", top:0, left:0, right:0, zIndex:100,
        background: scrolled ? "rgba(10,16,40,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? `1px solid ${C.bord}` : "none",
        transition:"all 0.35s ease",
        padding:"0 clamp(20px,5vw,60px)",
        display:"flex", alignItems:"center", justifyContent:"space-between", height:68,
      }}>
        <button onClick={() => scrollTo("hero")} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:12, padding:0 }}>
          <Namkha s={34} />
          <span style={{ fontFamily:C.serif, fontSize:"1.05rem", fontWeight:600, letterSpacing:"0.14em", color:C.silv }}>NAMKHA SORIG</span>
        </button>
        <div style={{ display:"flex", alignItems:"center", gap:"clamp(14px,3vw,32px)" }}>
          {t.nav.map((label, i) => (
            <button key={label} onClick={() => scrollTo(navIds[i])} style={{ background:"none", border:"none", cursor:"pointer", fontSize:"0.78rem", letterSpacing:"0.1em", color:C.grey, padding:"4px 0", transition:"color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = C.gold)}
              onMouseLeave={e => (e.currentTarget.style.color = C.grey)}>
              {label}
            </button>
          ))}
          {/* Lang toggle */}
          <button onClick={() => setLang(lang === "en" ? "hu" : "en")} style={{
            background:"none", border:`1px solid ${C.gold}`, cursor:"pointer",
            padding:"3px 10px", borderRadius:2, fontSize:"0.65rem", letterSpacing:"0.14em",
            color:C.gold, transition:"all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = C.gold; e.currentTarget.style.color = C.navy; }}
            onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = C.gold; }}>
            {lang === "en" ? "HU" : "EN"}
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      {/* @section: hero */}
      <section id="hero" style={{
        minHeight:"100vh", display:"flex", flexDirection:"column",
        alignItems:"center", justifyContent:"center", textAlign:"center",
        padding:"100px 24px 80px",
        background:`linear-gradient(160deg, #07101e 0%, #1A2756 50%, #0f1830 100%)`,
        position:"relative", overflow:"hidden",
      }}>
        {/* Ghost Namkha background */}
        <div style={{ position:"absolute", opacity:0.04, top:"50%", left:"50%", transform:"translate(-50%,-50%)" }}>
          <Namkha s={600} />
        </div>
        <div style={{ position:"relative", zIndex:1 }}>
          <Namkha s={100} />
          <h1 style={{ fontFamily:C.serif, fontSize:"clamp(2.4rem,7vw,5rem)", fontWeight:600, letterSpacing:"0.16em", color:C.silv, margin:"1.4rem 0 0.5rem", lineHeight:1.1 }}>
            NAMKHA SORIG
          </h1>
          <p style={{ fontSize:"clamp(0.75rem,2vw,0.95rem)", letterSpacing:"0.2em", color:C.gold, fontWeight:300, marginBottom:"0.4rem" }}>
            ནམ་མཁའི་གསོ་རིག
          </p>
          <p style={{ fontSize:"clamp(0.85rem,2vw,1.05rem)", color:C.silv, opacity:0.85, marginBottom:"0.3rem", letterSpacing:"0.04em" }}>
            {t.heroSub}
          </p>
          <p style={{ fontSize:"0.78rem", color:C.grey, letterSpacing:"0.12em", marginBottom:"2.5rem" }}>
            {t.heroLoc}
          </p>
          <button onClick={() => scrollTo("contact")} style={{
            background:C.gold, border:"none", cursor:"pointer",
            padding:"14px 36px", fontFamily:C.sans, fontSize:"0.8rem",
            letterSpacing:"0.18em", color:C.navy, fontWeight:600,
            textTransform:"uppercase", borderRadius:2, transition:"all 0.25s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "#d4b55e"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = C.gold; e.currentTarget.style.transform = "translateY(0)"; }}>
            {t.heroCta}
          </button>
          <p style={{ marginTop:"3.5rem", fontSize:"0.65rem", letterSpacing:"0.2em", color:C.grey, opacity:0.6 }}>↓ {t.heroCtaSub}</p>
        </div>
      </section>

      {/* ── ABOUT ── */}
      {/* @section: about */}
      <section id="about" style={{ padding:"100px clamp(20px,8vw,120px)", maxWidth:1100, margin:"0 auto" }}>
        <SectionLabel text={t.aboutLabel} />
        <h2 style={{ fontFamily:C.serif, fontSize:"clamp(1.8rem,4vw,3rem)", fontWeight:600, letterSpacing:"0.06em", color:C.silv, textAlign:"center", marginBottom:"1rem", lineHeight:1.25, whiteSpace:"pre-line" }}>
          {t.aboutTitle}
        </h2>
        <div style={{ textAlign:"center", marginBottom:"3.5rem" }}><GoldLine /></div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:52, alignItems:"center" }}>
          {/* Namkha symbol left */}
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:20 }}>
            <div style={{ padding:32, background:C.navy, borderRadius:"50%", border:`1px solid ${C.bord}` }}>
              <Namkha s={120} />
            </div>
            <div style={{ textAlign:"center" }}>
              <p style={{ fontFamily:C.serif, fontSize:"1.3rem", fontWeight:600, color:C.silv }}>{t.aboutName}</p>
              <p style={{ fontSize:"0.76rem", color:C.gold, letterSpacing:"0.1em", marginTop:4 }}>{t.aboutRole}</p>
            </div>
          </div>
          {/* Text right */}
          <div>
            {t.aboutText.split("\n\n").map((para, i) => (
              <p key={i} style={{ fontSize:"clamp(0.9rem,1.5vw,1rem)", color:C.grey, lineHeight:1.85, marginBottom:"1.2rem" }}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Thin gold divider */}
      <div style={{ height:1, background:`linear-gradient(90deg,transparent,${C.gold},transparent)`, maxWidth:800, margin:"0 auto", opacity:0.35 }} />

      {/* ── SERVICES ── */}
      {/* @section: services */}
      <section id="services" style={{ padding:"100px clamp(20px,8vw,80px)", maxWidth:1100, margin:"0 auto" }}>
        <SectionLabel text={t.servicesLabel} />
        <h2 style={{ fontFamily:C.serif, fontSize:"clamp(1.8rem,4vw,3rem)", fontWeight:600, letterSpacing:"0.06em", color:C.silv, textAlign:"center", marginBottom:"1rem" }}>
          {t.servicesTitle}
        </h2>
        <div style={{ textAlign:"center", marginBottom:"3.5rem" }}><GoldLine /></div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))", gap:24 }}>
          {t.services.map((s, i) => (
            <div key={i} style={{
              background:C.navy, border:`1px solid ${C.bord}`, borderRadius:12,
              padding:"36px 28px", transition:"transform 0.25s, border-color 0.25s",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLDivElement).style.borderColor = C.gold; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLDivElement).style.borderColor = C.bord; }}>
              <div style={{ fontSize:"2rem", color:C.gold, marginBottom:"1rem" }}>{s.icon}</div>
              <h3 style={{ fontFamily:C.serif, fontSize:"1.35rem", fontWeight:600, color:C.silv, marginBottom:"0.8rem", lineHeight:1.3 }}>{s.title}</h3>
              <p style={{ fontSize:"0.85rem", color:C.grey, lineHeight:1.8, marginBottom:"1.4rem" }}>{s.desc}</p>
              <div style={{ borderTop:`1px solid ${C.bord}`, paddingTop:"1.2rem" }}>
                {s.items.map((item, j) => (
                  <div key={j} style={{ display:"flex", gap:10, alignItems:"flex-start", marginBottom:8 }}>
                    <span style={{ color:C.gold, fontSize:"0.65rem", marginTop:4, flexShrink:0 }}>◆</span>
                    <p style={{ fontSize:"0.8rem", color:C.grey, margin:0, lineHeight:1.6 }}>{item}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Thin gold divider */}
      <div style={{ height:1, background:`linear-gradient(90deg,transparent,${C.gold},transparent)`, maxWidth:800, margin:"0 auto", opacity:0.35 }} />

      {/* ── CONTACT ── */}
      {/* @section: contact */}
      <section id="contact" style={{ padding:"100px clamp(20px,8vw,80px)", maxWidth:1100, margin:"0 auto" }}>
        <SectionLabel text={t.contactLabel} />
        <h2 style={{ fontFamily:C.serif, fontSize:"clamp(1.8rem,4vw,3rem)", fontWeight:600, letterSpacing:"0.06em", color:C.silv, textAlign:"center", marginBottom:"1rem" }}>
          {t.contactTitle}
        </h2>
        <div style={{ textAlign:"center", marginBottom:"1.2rem" }}><GoldLine /></div>
        <p style={{ textAlign:"center", fontSize:"0.9rem", color:C.grey, marginBottom:"3.5rem" }}>{t.contactText}</p>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:32 }}>
          {/* Info */}
          <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
            {[
              { icon:"✆", label:"Phone", val:t.phone, href:`tel:${t.phone.replace(/\s/g,"")}` },
              { icon:"◎", label:"Location", val:t.location, href:null },
              { icon:"✉", label:"E-mail", val:"info@namkhasorig.at", href:"mailto:info@namkhasorig.at" },
            ].map(item => (
              <div key={item.label} style={{ display:"flex", gap:16, alignItems:"center" }}>
                <div style={{ width:44, height:44, borderRadius:"50%", background:C.navy, border:`1px solid ${C.bord}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1rem", color:C.gold, flexShrink:0 }}>
                  {item.icon}
                </div>
                <div>
                  <p style={{ fontSize:"0.65rem", letterSpacing:"0.14em", color:C.gold, textTransform:"uppercase", marginBottom:2 }}>{item.label}</p>
                  {item.href
                    ? <a href={item.href} style={{ fontSize:"0.95rem", color:C.silv, textDecoration:"none" }}>{item.val}</a>
                    : <p style={{ fontSize:"0.95rem", color:C.silv, margin:0 }}>{item.val}</p>
                  }
                </div>
              </div>
            ))}
          </div>

          {/* Contact form */}
          <form onSubmit={e => e.preventDefault()} style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {[
              { ph:t.formName, type:"text" },
              { ph:"E-mail", type:"email" },
            ].map(f => (
              <input key={f.ph} type={f.type} placeholder={f.ph} style={{
                background:C.navy, border:`1px solid ${C.bord}`, borderRadius:6,
                padding:"12px 16px", color:C.silv, fontFamily:C.sans, fontSize:"0.88rem",
                outline:"none",
              }}
                onFocus={e => (e.target.style.borderColor = C.gold)}
                onBlur={e => (e.target.style.borderColor = C.bord)} />
            ))}
            <textarea placeholder={t.formMsg} rows={4} style={{
              background:C.navy, border:`1px solid ${C.bord}`, borderRadius:6,
              padding:"12px 16px", color:C.silv, fontFamily:C.sans, fontSize:"0.88rem",
              outline:"none", resize:"vertical",
            }}
              onFocus={e => (e.target.style.borderColor = C.gold)}
              onBlur={e => (e.target.style.borderColor = C.bord)} />
            <button type="submit" style={{
              background:C.gold, border:"none", cursor:"pointer", borderRadius:6,
              padding:"13px", fontFamily:C.sans, fontSize:"0.8rem", fontWeight:600,
              letterSpacing:"0.14em", color:C.navy, textTransform:"uppercase", transition:"all 0.2s",
            }}
              onMouseEnter={e => (e.currentTarget.style.background = "#d4b55e")}
              onMouseLeave={e => (e.currentTarget.style.background = C.gold)}>
              {t.formSend}
            </button>
          </form>
        </div>
      </section>

      {/* ── FOOTER ── */}
      {/* @section: footer */}
      <footer style={{ borderTop:`1px solid ${C.bord}`, padding:"40px 24px 32px", textAlign:"center" }}>
        <img src={LOGO_HORIZ} alt="Namkha Sorig" style={{ height:50, objectFit:"contain", marginBottom:16 }} />
        <p style={{ fontSize:"0.72rem", letterSpacing:"0.12em", color:C.grey, marginBottom:6 }}>
          Traditional Tibetian Medicine &amp; Coaching · Wien, Austria
        </p>
        <p style={{ fontSize:"0.62rem", color:C.grey, opacity:0.4, marginTop:16 }}>
          © 2025 Namkha Sorig · Zoltán Suskó · {t.footerRights}
        </p>
      </footer>

    </div>
  );
}
