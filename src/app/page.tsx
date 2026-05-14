"use client";
import { useEffect, useRef, useState } from "react";
import { toPng } from "html-to-image";

// ─── Canvas dimensions ───────────────────────────────────────────────────────
const AW = 1080; const AH = 1920;
const FGW = 1024; const FGH = 500;

// ─── Design tokens ────────────────────────────────────────────────────────────
const T = {
  bg:     "#0D0E1A", bgEnd: "#1C0F35",
  accent: "#8B5CF6", glow:  "rgba(139,92,246,0.20)",
  fg:     "#F8F4FF", muted: "#9B8EC4",
  green:  "#22C55E", card:  "rgba(26,27,46,0.95)",
  contrastBg: "#F0EDF9", contrastFg: "#1A0D3E",
};

// ─── Image preload ────────────────────────────────────────────────────────────
const IMG_PATHS = [
  "/app-icon.png",
  "/screenshots/android/phone/home.png",
  "/screenshots/android/phone/scan-complete.png",
  "/screenshots/android/phone/photos-enhanced.png",
  "/screenshots/android/phone/light-junk.png",
  "/screenshots/android/phone/light-photos.png",
  "/screenshots/android/phone/contacts-enhanced.png",
  "/screenshots/android/phone/junk.png",
  "/art/art-rocket.png",
  "/art/art-deep-scan.png",
  "/art/art-preview-selection.png",
  "/art/art-junk-v2.png",
  "/art/art-file-types-v2.png",
  "/art/art-contacts.png",
  "/art/art-recovery-bin.png",
  "/art/art-feature-recovery.png",
];
const cache: Record<string, string> = {};
async function preload() {
  await Promise.all(IMG_PATHS.map(async (p) => {
    try {
      const r = await fetch(p); const b = await r.blob();
      cache[p] = await new Promise<string>((res) => {
        const rd = new FileReader();
        rd.onloadend = () => res(rd.result as string);
        rd.readAsDataURL(b);
      });
    } catch { /* skip missing */ }
  }));
}
const img = (p: string) => cache[p] || p;

// ─── Types ────────────────────────────────────────────────────────────────────
type SlideProps = { cW: number; cH: number };
type SlideDef   = { id: string; component: (p: SlideProps) => React.JSX.Element };
type Device     = "android" | "fg-a" | "fg-b";

// ─── Glow blob helper ─────────────────────────────────────────────────────────
function Glow({ color = T.glow, style = {} }: { color?: string; style?: React.CSSProperties }) {
  return (
    <div style={{
      position: "absolute", borderRadius: "50%",
      background: `radial-gradient(ellipse, ${color} 0%, transparent 70%)`,
      filter: "blur(40px)", pointerEvents: "none", ...style,
    }} />
  );
}

// ─── AndroidPhone frame ───────────────────────────────────────────────────────
function Phone({ src, alt, style }: { src: string; alt: string; style?: React.CSSProperties }) {
  return (
    <div style={{ position: "relative", aspectRatio: "9/19.5", ...style }}>
      <div style={{
        width: "100%", height: "100%", borderRadius: "8% / 4%",
        background: "linear-gradient(160deg,#2a2a2e 0%,#18181b 100%)",
        boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08),0 8px 40px rgba(0,0,0,0.55)",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: "1.5%", left: "50%", transform: "translateX(-50%)",
          width: "3%", height: "1.4%", borderRadius: "50%", background: "#0d0d0f",
          border: "1px solid rgba(255,255,255,0.06)", zIndex: 20,
        }} />
        <div style={{
          position: "absolute", left: "3.5%", top: "2%", width: "93%", height: "96%",
          borderRadius: "5.5% / 2.6%", overflow: "hidden", background: "#000",
        }}>
          <img src={src} alt={alt} draggable={false}
            style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
        </div>
      </div>
    </div>
  );
}

// ─── Caption ──────────────────────────────────────────────────────────────────
function Caption({ cW, label, headline, dark = false }: {
  cW: number; label: string; headline: React.ReactNode; dark?: boolean;
}) {
  return (
    <div>
      <div style={{
        fontSize: cW * 0.026, fontWeight: 600, letterSpacing: "0.14em",
        textTransform: "uppercase", color: dark ? "#6B5EA8" : T.muted,
        marginBottom: cW * 0.014,
      }}>{label}</div>
      <div style={{
        fontSize: cW * 0.092, fontWeight: 800,
        color: dark ? T.contrastFg : T.fg, lineHeight: 1.02,
      }}>{headline}</div>
    </div>
  );
}

// ─── Preview wrapper (ResizeObserver scale) ───────────────────────────────────
function Preview({ cW, cH, slide }: { cW: number; cH: number; slide: SlideDef }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const obs = new ResizeObserver(([e]) => setScale(e.contentRect.width / cW));
    if (wrapRef.current) obs.observe(wrapRef.current);
    return () => obs.disconnect();
  }, [cW]);
  return (
    <div ref={wrapRef} style={{ width: "100%", aspectRatio: `${cW}/${cH}`, overflow: "hidden" }}>
      <div style={{ width: cW, height: cH, transformOrigin: "top left", transform: `scale(${scale})` }}>
        <slide.component cW={cW} cH={cH} />
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDES 1–4
// ═══════════════════════════════════════════════════════════════════════════════

// Slide 1 — Hero
function Slide1({ cW, cH }: SlideProps) {
  return (
    <div style={{ width:"100%", height:"100%", position:"relative", overflow:"hidden",
      background:`linear-gradient(145deg,${T.bg} 0%,${T.bgEnd} 100%)` }}>
      <Glow style={{ left:"5%", top:"30%", width:"90%", height:"60%" }} />
      <img src={img("/art/art-rocket.png")} alt="" draggable={false}
        style={{ position:"absolute", top:"-2%", right:"-10%", width:"56%", objectFit:"contain", zIndex:1 }} />
      <div style={{ position:"absolute", top: cH*0.065, left: cW*0.07, zIndex:2 }}>
        <Caption cW={cW} label="File Recovery 2026"
          headline={<>Your files<br/>come back.</>} />
      </div>
      <Phone src={img("/screenshots/android/phone/home.png")} alt="Home"
        style={{ position:"absolute", bottom:0, left:"50%", width:"72%",
          transform:"translateX(-50%) translateY(12%)", zIndex:2 }} />
    </div>
  );
}

// Slide 2 — Deep Scan
function Slide2({ cW, cH }: SlideProps) {
  return (
    <div style={{ width:"100%", height:"100%", position:"relative", overflow:"hidden",
      background:"linear-gradient(160deg,#0D0E1A 0%,#0F1B35 100%)" }}>
      <Glow color="rgba(59,130,246,0.18)" style={{ left:"10%", top:"10%", width:"80%", height:"50%" }} />
      <img src={img("/art/art-deep-scan.png")} alt="" draggable={false}
        style={{ position:"absolute", top:"-5%", right:"-6%",
          width:"58%", objectFit:"contain", zIndex:1 }} />
      <div style={{ position:"absolute", top: cH*0.105, left: cW*0.07, zIndex:2 }}>
        <Caption cW={cW} label="Deep Scan"
          headline={<>Every corner.<br/>Every file.</>} />
      </div>
      <Phone src={img("/screenshots/android/phone/scan-complete.png")} alt="Scan"
        style={{ position:"absolute", bottom:0, right:"-10%", width:"68%",
          transform:"translateY(9%)", zIndex:2 }} />
    </div>
  );
}

// Slide 3 — Photo Recovery
function Slide3({ cW, cH }: SlideProps) {
  return (
    <div style={{ width:"100%", height:"100%", position:"relative", overflow:"hidden",
      background:"linear-gradient(135deg,#0D0E1A 0%,#1A0F30 100%)" }}>
      <Glow color="rgba(34,197,94,0.12)" style={{ left:"10%", bottom:"-5%", width:"80%", height:"40%" }} />
      <Glow style={{ left:"15%", top:"20%", width:"70%", height:"50%" }} />
      <img src={img("/art/art-preview-selection.png")} alt="" draggable={false}
        style={{ position:"absolute", top:"2%", left:"-5%", width:"48%", objectFit:"contain",
          opacity:0.9, zIndex:1 }} />
      <div style={{ position:"absolute", top: cH*0.07, right: cW*0.06, zIndex:2, textAlign:"right" }}>
        <Caption cW={cW} label="Photo Recovery"
          headline={<>See it before<br/>you recover it.</>} />
      </div>
      <Phone src={img("/screenshots/android/phone/photos-enhanced.png")} alt="Photos"
        style={{ position:"absolute", bottom:0, left:"50%", width:"72%",
          transform:"translateX(-50%) translateY(11%)", zIndex:2 }} />
    </div>
  );
}

// Slide 4 — Junk Cleanup (CONTRAST — light bg)
function Slide4({ cW, cH }: SlideProps) {
  return (
    <div style={{ width:"100%", height:"100%", position:"relative", overflow:"hidden",
      background:"linear-gradient(180deg,#F0EDF9 0%,#E4DCF5 100%)" }}>
      <img src={img("/art/art-junk-v2.png")} alt="" draggable={false}
        style={{ position:"absolute", top:"18%", right:"-9%",
          width:"58%", objectFit:"contain", zIndex:1 }} />
      <div style={{ position:"absolute", top: cH*0.075, left: cW*0.07, zIndex:2 }}>
        <Caption cW={cW} label="Junk Cleanup" dark
          headline={<>Clear the clutter.<br/>Keep the space.</>} />
      </div>
      <Phone src={img("/screenshots/android/phone/light-junk.png")} alt="Junk"
        style={{ position:"absolute", bottom:0, left:"50%", width:"70%",
          transform:"translateX(-50%) translateY(9%)", zIndex:2 }} />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SLIDES 5–8
// ═══════════════════════════════════════════════════════════════════════════════

// Slide 5 — File Types
function Slide5({ cW, cH }: SlideProps) {
  return (
    <div style={{ width:"100%", height:"100%", position:"relative", overflow:"hidden",
      background:"linear-gradient(160deg,#0D0E1A 0%,#0E1A20 100%)" }}>
      <Glow color="rgba(20,184,166,0.16)" style={{ right:"-10%", top:"15%", width:"70%", height:"55%" }} />
      <img src={img("/art/art-file-types-v2.png")} alt="" draggable={false}
        style={{ position:"absolute", top:"19%", right:"-12%", width:"48%", objectFit:"contain", zIndex:1 }} />
      <div style={{ position:"absolute", top: cH*0.09, right: cW*0.06, zIndex:2, textAlign:"right" }}>
        <Caption cW={cW} label="All File Types"
          headline={<>Photos. Videos.<br/>Docs. All of it.</>} />
      </div>
      <Phone src={img("/screenshots/android/phone/light-photos.png")} alt="Files"
        style={{ position:"absolute", bottom:0, left:"-9%", width:"62%",
          transform:"translateY(9%)", zIndex:2 }} />
    </div>
  );
}

// Slide 6 — Contacts Recovery
function Slide6({ cW, cH }: SlideProps) {
  return (
    <div style={{ width:"100%", height:"100%", position:"relative", overflow:"hidden",
      background:"linear-gradient(145deg,#0D0E1A 0%,#0D1A35 100%)" }}>
      <Glow style={{ left:"10%", top:"25%", width:"80%", height:"55%" }} />
      <img src={img("/art/art-contacts.png")} alt="" draggable={false}
        style={{ position:"absolute", top:"1%", left:"-5%", width:"50%", objectFit:"contain",
          opacity:0.85, zIndex:1 }} />
      <div style={{ position:"absolute", top: cH*0.07, right: cW*0.06, zIndex:2, textAlign:"right" }}>
        <Caption cW={cW} label="Contact Restore"
          headline={<>Lost a contact?<br/>{"It's still there."}</>} />
      </div>
      <Phone src={img("/screenshots/android/phone/contacts-enhanced.png")} alt="Contacts"
        style={{ position:"absolute", bottom:0, left:"50%", width:"72%",
          transform:"translateX(-50%) translateY(11%)", zIndex:2 }} />
    </div>
  );
}

// Slide 7 — Recovery Bin (no device)
function Slide7({ cW, cH }: SlideProps) {
  return (
    <div style={{ width:"100%", height:"100%", position:"relative", overflow:"hidden",
      background:"linear-gradient(180deg,#080910 0%,#12082A 100%)",
      display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
      <Glow style={{ left:"10%", top:"15%", width:"80%", height:"60%" }} />
      <img src={img("/art/art-recovery-bin.png")} alt="" draggable={false}
        style={{ width:"75%", objectFit:"contain", zIndex:1, marginBottom: cH*0.04 }} />
      <div style={{ textAlign:"center", zIndex:2, padding:`0 ${cW*0.1}px` }}>
        <div style={{ fontSize: cW*0.024, fontWeight:600, letterSpacing:"0.14em",
          textTransform:"uppercase", color:T.muted, marginBottom: cW*0.014 }}>
          Recovery Bin
        </div>
        <div style={{ fontSize: cW*0.09, fontWeight:800, color:T.fg, lineHeight:1.02 }}>
          Nothing is<br/>truly deleted.
        </div>
      </div>
    </div>
  );
}

// Slide 8 — More Features (pills)
const PILLS = [
  { icon:"🔍", label:"Deep Scan" },
  { icon:"📷", label:"Photo Recovery" },
  { icon:"🧹", label:"Junk Clean" },
  { icon:"👤", label:"Contact Restore" },
  { icon:"👁", label:"File Preview" },
  { icon:"🗑", label:"Recovery Bin" },
];
function Slide8({ cW, cH }: SlideProps) {
  return (
    <div style={{ width:"100%", height:"100%", position:"relative", overflow:"hidden",
      background:T.bg, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
      <Glow style={{ left:"15%", top:"5%", width:"70%", height:"40%" }} />
      <img src={img("/app-icon.png")} alt="icon" draggable={false}
        style={{ width: cW*0.22, borderRadius: cW*0.04,
          boxShadow:"0 8px 32px rgba(0,0,0,0.5)", marginBottom: cH*0.04, zIndex:1 }} />
      <div style={{ fontSize: cW*0.026, fontWeight:600, letterSpacing:"0.14em",
        textTransform:"uppercase", color:T.muted, marginBottom: cW*0.014, zIndex:1 }}>
        File Recovery 2026
      </div>
      <div style={{ fontSize: cW*0.088, fontWeight:800, color:T.fg, lineHeight:1.02,
        textAlign:"center", marginBottom: cH*0.06, zIndex:1 }}>
        And so much more.
      </div>
      <div style={{ display:"flex", flexWrap:"wrap", gap: cW*0.025, justifyContent:"center",
        padding:`0 ${cW*0.08}px`, zIndex:1 }}>
        {PILLS.map((p) => (
          <div key={p.label} style={{
            display:"flex", alignItems:"center", gap: cW*0.018,
            background:"rgba(139,92,246,0.15)", border:"1px solid rgba(139,92,246,0.3)",
            borderRadius:100, padding:`${cH*0.018}px ${cW*0.04}px`,
            fontSize: cW*0.038, color:T.fg, fontWeight:500,
          }}>
            <span style={{ fontSize: cW*0.042 }}>{p.icon}</span>{p.label}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Android phone slide registry ─────────────────────────────────────────────
const ANDROID_SLIDES: SlideDef[] = [
  { id:"hero",          component: Slide1 },
  { id:"deep-scan",     component: Slide2 },
  { id:"photo-recovery",component: Slide3 },
  { id:"junk-cleanup",  component: Slide4 },
  { id:"file-types",    component: Slide5 },
  { id:"contacts",      component: Slide6 },
  { id:"recovery-bin",  component: Slide7 },
  { id:"more-features", component: Slide8 },
];

// ═══════════════════════════════════════════════════════════════════════════════
// FEATURE GRAPHICS
// ═══════════════════════════════════════════════════════════════════════════════

// FG-A — Power (dark bold + rocket)
function FGA({ cW, cH }: SlideProps) {
  return (
    <div style={{ width:"100%", height:"100%", position:"relative", overflow:"hidden",
      background:"linear-gradient(125deg,#0D0E1A 0%,#1C0B40 45%,#2D1B69 100%)",
      display:"flex", alignItems:"center" }}>
      <div style={{ position:"absolute", right:"15%", top:"50%", transform:"translateY(-50%)",
        width:"55%", height:"200%",
        background:"radial-gradient(ellipse,rgba(139,92,246,0.28) 0%,transparent 70%)",
        filter:"blur(30px)" }} />
      {/* Left: icon + name + tagline + badge */}
      <div style={{ padding:`0 ${cW*0.06}px`, zIndex:1, maxWidth:"52%" }}>
        <div style={{ display:"flex", alignItems:"center", gap: cW*0.025, marginBottom: cH*0.07 }}>
          <img src={img("/app-icon.png")} alt="icon" draggable={false}
            style={{ width: cW*0.1, borderRadius: cW*0.02,
              boxShadow:"0 6px 28px rgba(0,0,0,0.45)", flexShrink:0 }} />
          <div>
            <div style={{ fontSize: cW*0.048, fontWeight:800, color:T.fg, lineHeight:1.1 }}>
              File Recovery 2026
            </div>
            <div style={{ fontSize: cW*0.026, color:"rgba(248,244,255,0.65)", marginTop: cH*0.018 }}>
              Recover Everything.
            </div>
          </div>
        </div>
        <div style={{ display:"inline-flex", alignItems:"center", gap:6,
          background:"rgba(139,92,246,0.2)", border:"1px solid rgba(139,92,246,0.35)",
          borderRadius:100, padding:`${cH*0.035}px ${cW*0.025}px`,
          fontSize: cW*0.022, color:"#C4B5FD", fontWeight:600 }}>
          ★ &nbsp;#1 Data Recovery App
        </div>
      </div>
      {/* Right: rocket art */}
      <img src={img("/art/art-rocket.png")} alt="" draggable={false}
        style={{ position:"absolute", right:"-3%", top:"50%", width:"50%",
          transform:"translateY(-52%)", objectFit:"contain",
          filter:"drop-shadow(0 0 50px rgba(139,92,246,0.55))", zIndex:1 }} />
    </div>
  );
}

// FG-B — Trust (editorial radial + pills)
const FG_PILLS = ["🔍 Deep Scan", "📷 Photo Recovery", "🧹 Junk Clean"];
function FGB({ cW, cH }: SlideProps) {
  return (
    <div style={{ width:"100%", height:"100%", position:"relative", overflow:"hidden",
      background:"radial-gradient(ellipse at 50% 20%,#2D1260 0%,#130825 55%,#0D0E1A 100%)",
      display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
      gap: cH*0.04 }}>
      <div style={{ position:"absolute", left:"-8%", top:"50%", transform:"translateY(-50%)" }}>
        <img src={img("/app-icon.png")} alt="" draggable={false}
          style={{ width: cW*0.12, borderRadius: cW*0.024, opacity:0.35 }} />
      </div>
      <div style={{ position:"absolute", right:"-4%", top:"50%", transform:"translateY(-50%)" }}>
        <img src={img("/art/art-feature-recovery.png")} alt="" draggable={false}
          style={{ width: cW*0.18, objectFit:"contain", opacity:0.4 }} />
      </div>
      <div style={{ fontSize: cW*0.068, fontWeight:800, color:T.fg,
        textAlign:"center", lineHeight:1.1, zIndex:1 }}>
        File Recovery 2026
      </div>
      <div style={{ fontSize: cW*0.032, color:"rgba(248,244,255,0.65)",
        textAlign:"center", zIndex:1 }}>
        Your data. Rescued.
      </div>
      <div style={{ display:"flex", gap: cW*0.018, zIndex:1, flexWrap:"wrap", justifyContent:"center" }}>
        {FG_PILLS.map((p) => (
          <div key={p} style={{
            background:"rgba(139,92,246,0.18)", border:"1px solid rgba(139,92,246,0.32)",
            borderRadius:100, padding:`${cH*0.04}px ${cW*0.022}px`,
            fontSize: cW*0.024, color:T.fg, fontWeight:500,
          }}>{p}</div>
        ))}
      </div>
    </div>
  );
}

const FG_SLIDES_A: SlideDef[] = [{ id:"fg-power", component: FGA }];
const FG_SLIDES_B: SlideDef[] = [{ id:"fg-trust", component: FGB }];

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN PAGE
// ═══════════════════════════════════════════════════════════════════════════════

const ANDROID_SIZES = [{ label:"Phone", w:1080, h:1920 }] as const;
const FG_SIZES      = [{ label:"Feature Graphic", w:1024, h:500 }] as const;

export default function ScreenshotsPage() {
  const [ready, setReady]       = useState(false);
  const [device, setDevice]     = useState<Device>("android");
  const [sizeIdx, setSizeIdx]   = useState(0);
  const [exporting, setExporting] = useState<string | null>(null);
  const exportRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => { preload().then(() => setReady(true)); }, []);

  const { cW, cH, sizes, slides } = (() => {
    if (device === "fg-a") return { cW:FGW, cH:FGH, sizes:FG_SIZES,     slides:FG_SLIDES_A };
    if (device === "fg-b") return { cW:FGW, cH:FGH, sizes:FG_SIZES,     slides:FG_SLIDES_B };
    return                        { cW:AW,  cH:AH,  sizes:ANDROID_SIZES, slides:ANDROID_SLIDES };
  })();

  async function captureSlide(el: HTMLElement, w: number, h: number) {
    el.style.left = "0px"; el.style.opacity = "1"; el.style.zIndex = "-1";
    const opts = { width:w, height:h, pixelRatio:1, cacheBust:true };
    await toPng(el, opts);
    const url = await toPng(el, opts);
    el.style.left = "-9999px"; el.style.opacity = ""; el.style.zIndex = "";
    return url;
  }

  async function exportAll() {
    const size = sizes[sizeIdx];
    for (let i = 0; i < slides.length; i++) {
      setExporting(`${i + 1}/${slides.length}`);
      const el = exportRefs.current[i];
      if (!el) continue;
      const url = await captureSlide(el, size.w, size.h);
      const a = document.createElement("a");
      a.href = url;
      const prefix = device.startsWith("fg") ? "" : `${String(i+1).padStart(2,"0")}-`;
      a.download = `${prefix}${slides[i].id}-${size.w}x${size.h}.png`;
      a.click();
      await new Promise(r => setTimeout(r, 300));
    }
    setExporting(null);
  }

  const TABS: { id: Device; label: string }[] = [
    { id:"android", label:"Android Phone" },
    { id:"fg-a",    label:"FG — Power" },
    { id:"fg-b",    label:"FG — Trust" },
  ];

  const tabStyle = (active: boolean): React.CSSProperties => ({
    padding:"5px 14px", borderRadius:6, border:"none", cursor:"pointer",
    fontSize:12, fontWeight:600, whiteSpace:"nowrap",
    background: active ? "rgba(139,92,246,0.3)" : "transparent",
    color: active ? "#C4B5FD" : T.muted,
  });

  if (!ready) return (
    <div style={{ minHeight:"100vh", background:T.bg, display:"flex",
      alignItems:"center", justifyContent:"center" }}>
      <div style={{ color:T.muted, fontSize:16 }}>Loading images…</div>
    </div>
  );

  return (
    <div className="screenshot-page" style={{ minHeight:"100vh", background:"#0A0B16",
      position:"relative", overflowX:"hidden" }}>

      {/* Offscreen export twins */}
      {slides.map((s, i) => (
        <div key={`exp-${s.id}`}
          ref={el => { exportRefs.current[i] = el; }}
          style={{ position:"absolute", left:"-9999px", top:0,
            width:cW, height:cH, opacity:0 }}>
          <s.component cW={cW} cH={cH} />
        </div>
      ))}

      {/* Toolbar */}
      <div className="screenshot-toolbar" style={{ position:"sticky", top:0, zIndex:50,
        background:"#0D0E1A", borderBottom:"1px solid rgba(139,92,246,0.2)",
        display:"flex", alignItems:"center" }}>
        <div className="screenshot-toolbar-main" style={{ flex:1, display:"flex", alignItems:"center", gap:10,
          padding:"10px 16px", overflowX:"auto", minWidth:0 }}>
          <span style={{ fontWeight:700, fontSize:13, color:T.fg, whiteSpace:"nowrap" }}>
            File Recovery 2026 · Screenshots
          </span>
          <div className="screenshot-tabs" style={{ display:"flex", gap:4, background:"rgba(255,255,255,0.06)",
            borderRadius:8, padding:4, flexShrink:0 }}>
            {TABS.map(t => (
              <button key={t.id} className="screenshot-tab" style={tabStyle(device === t.id)}
                onClick={() => { setDevice(t.id); setSizeIdx(0); }}>
                {t.label}
              </button>
            ))}
          </div>
          <select value={sizeIdx} onChange={e => setSizeIdx(Number(e.target.value))}
            className="screenshot-select"
            style={{ fontSize:12, background:"#1A1B2E", color:T.muted,
              border:"1px solid rgba(139,92,246,0.2)", borderRadius:6, padding:"4px 10px" }}>
            {sizes.map((s, i) => (
              <option key={i} value={i}>{s.label} — {s.w}×{s.h}</option>
            ))}
          </select>
        </div>
        <div className="screenshot-export-wrap" style={{ flexShrink:0, padding:"10px 16px",
          borderLeft:"1px solid rgba(139,92,246,0.2)" }}>
          <button className="screenshot-export" onClick={exportAll} disabled={!!exporting} style={{
            padding:"7px 20px",
            background: exporting ? "#6D28D9" : T.accent,
            color:"white", border:"none", borderRadius:8,
            fontSize:12, fontWeight:600, cursor: exporting ? "default" : "pointer",
            whiteSpace:"nowrap",
          }}>
            {exporting ? `Exporting… ${exporting}` : "Export All"}
          </button>
        </div>
      </div>

      {/* Preview grid */}
      <div className="screenshot-grid" style={{
        display:"grid",
        gridTemplateColumns: device === "android" ? "repeat(2,1fr)" : "1fr",
        gap:24, padding:24,
        maxWidth: device === "android" ? 780 : 680,
        margin:"0 auto",
      }}>
        {slides.map((s, i) => (
          <div key={s.id} style={{
            borderRadius:12, overflow:"hidden",
            boxShadow:"0 4px 24px rgba(0,0,0,0.4)",
            border:"1px solid rgba(139,92,246,0.15)",
          }}>
            <Preview cW={cW} cH={cH} slide={s} />
            <div style={{ padding:"8px 12px", background:"#111120",
              fontSize:11, color:T.muted, fontWeight:500 }}>
              {device === "android" ? `${String(i+1).padStart(2,"0")} — ` : ""}{s.id}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
