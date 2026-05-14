"use client";

import { toPng } from "html-to-image";
import type { CSSProperties, JSX, ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";

// ─── Canvas sizes ──────────────────────────────────────────────────────────────
const ANDROID_W = 1080;
const ANDROID_H = 1920;
const FEATURE_W = 1024;
const FEATURE_H = 500;

type Device = "android" | "feature-graphic";
type ThemeId = "royal-blue" | "deep-navy";

type Theme = {
  id: ThemeId;
  name: string;
  bg: string;
  bg2: string;
  fg: string;
  muted: string;
  accent: string;
  accentDark: string;
  yellow: string;
  orange: string;
};

const THEMES: Record<ThemeId, Theme> = {
  "royal-blue": {
    id: "royal-blue",
    name: "Royal Blue",
    bg: "#1a3fd8",
    bg2: "#0f2eb8",
    fg: "#FFFFFF",
    muted: "#c5d5ff",
    accent: "#00d68f",
    accentDark: "#00a86b",
    yellow: "#fbbf24",
    orange: "#f97316",
  },
  "deep-navy": {
    id: "deep-navy",
    name: "Deep Navy",
    bg: "#060e2e",
    bg2: "#0a1558",
    fg: "#FFFFFF",
    muted: "#a8c4e8",
    accent: "#10e88c",
    accentDark: "#00c07a",
    yellow: "#fcd34d",
    orange: "#fb923c",
  },
};

// ─── Assets ────────────────────────────────────────────────────────────────────
const SS = {
  home: "/screenshots/android/phone/home.png",
  deepScan: "/screenshots/android/phone/deep-scan-dark.png",
  scanComplete: "/screenshots/android/phone/scan-complete.png",
  photos: "/screenshots/android/phone/photos.png",
  junk: "/screenshots/android/phone/junk.png",
  contacts: "/screenshots/android/phone/contacts.png",
} as const;

const ART = {
  rocket: "/art/art-rocket.png",
  deepScan: "/art/art-deep-scan.png",
  fileTypes: "/art/art-file-types-v2.png",
  previewT: "/art/art-preview-t.png",          // tilted phone art – great
  junkV2: "/art/art-junk-v2.png",              // clean white BG
  junkT: "/art/art-junk-t.png",               // clean white BG
  contacts: "/art/art-contacts.png",
  contactRestore: "/art/art-contact-restore.png",
  recoveryBin: "/art/art-recovery-bin.png",
  feature: "/art/art-feature-recovery.png",    // dark BG – only for feature graphic
} as const;

const ALL_IMAGES = ["/app-icon.png", ...Object.values(SS), ...Object.values(ART)];

// ─── Image preloading ──────────────────────────────────────────────────────────
const cache: Record<string, string> = {};

async function preload() {
  await Promise.all(
    ALL_IMAGES.map(async (p) => {
      if (cache[p]) return;
      try {
        const r = await fetch(p);
        if (!r.ok) return;
        const blob = await r.blob();
        cache[p] = await new Promise<string>((res) => {
          const reader = new FileReader();
          reader.onloadend = () => res(reader.result as string);
          reader.readAsDataURL(blob);
        });
      } catch { /* skip */ }
    }),
  );
}

function img(p: string) { return cache[p] || p; }

// ─── Shared types ──────────────────────────────────────────────────────────────
type SlideProps = { cW: number; cH: number; theme: Theme };
type SlideDef = { id: string; component: (p: SlideProps) => JSX.Element };

// ─── Background helper ─────────────────────────────────────────────────────────
function slideBg(theme: Theme): CSSProperties {
  return {
    background: `
      radial-gradient(ellipse 90% 70% at 110% 110%, rgba(255,255,255,0.07), transparent 55%),
      radial-gradient(circle at 10% 10%, rgba(255,255,255,0.06), transparent 40%),
      linear-gradient(160deg, ${theme.bg2} 0%, ${theme.bg} 60%, #040d1e 100%)
    `,
  };
}

// ─── Phone mockup ──────────────────────────────────────────────────────────────
function Phone({ src, alt, style }: { src: string; alt: string; style?: CSSProperties }) {
  return (
    <div style={{ position: "relative", aspectRatio: "9 / 19.5", ...style }}>
      {/* Body */}
      <div style={{
        width: "100%", height: "100%",
        borderRadius: "7.5% / 3.8%",
        background: "linear-gradient(160deg, #2c2c30 0%, #101015 100%)",
        boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,0.1), 0 60px 120px rgba(0,0,0,0.7), 0 20px 50px rgba(0,0,0,0.5)",
        position: "relative", overflow: "hidden",
      }}>
        {/* Glass edge shine */}
        <div style={{ position: "absolute", inset: 0, borderRadius: "7.5% / 3.8%", border: "2px solid rgba(255,255,255,0.08)", zIndex: 18, pointerEvents: "none" }} />
        {/* Camera pill */}
        <div style={{ position: "absolute", top: "1.3%", left: "50%", transform: "translateX(-50%)", width: "3.2%", height: "1.4%", borderRadius: 999, background: "#07080f", border: "1px solid rgba(255,255,255,0.07)", zIndex: 30 }} />
        {/* Screen */}
        <div style={{ position: "absolute", left: "3%", top: "1.8%", width: "94%", height: "96.4%", borderRadius: "5.5% / 2.8%", overflow: "hidden", background: "#000", zIndex: 10 }}>
          <img src={img(src)} alt={alt} draggable={false} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
        </div>
      </div>
    </div>
  );
}

// ─── Decorative glow blobs ─────────────────────────────────────────────────────
function GlowBlobs({ cW, cH, theme }: { cW: number; cH: number; theme: Theme }) {
  return (
    <>
      <div style={{ position: "absolute", zIndex: 1, right: -cW * 0.1, bottom: -cH * 0.05, width: cW * 0.85, height: cW * 0.85, borderRadius: "50%", background: "rgba(255,255,255,0.05)", filter: "blur(50px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", zIndex: 1, left: -cW * 0.05, top: cH * 0.5, width: cW * 0.4, height: cW * 0.4, borderRadius: "50%", background: `${theme.accent}20`, filter: "blur(40px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", zIndex: 1, left: cW * 0.2, top: -cH * 0.05, width: cW * 0.5, height: cW * 0.3, borderRadius: "50%", background: "rgba(255,255,255,0.04)", filter: "blur(35px)", pointerEvents: "none" }} />
    </>
  );
}

// ─── Pill chip ─────────────────────────────────────────────────────────────────
function Chip({ cW, label, color, textColor = "#fff" }: { cW: number; label: ReactNode; color: string; textColor?: string }) {
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: cW * 0.012,
      background: color, color: textColor,
      borderRadius: cW * 0.05,
      padding: `${cW * 0.018}px ${cW * 0.038}px`,
      fontSize: cW * 0.028, fontWeight: 900,
      boxShadow: `0 12px 32px rgba(0,0,0,0.30)`,
      letterSpacing: "-0.01em",
      whiteSpace: "nowrap",
    }}>
      {label}
    </div>
  );
}

// ─── Accent word ───────────────────────────────────────────────────────────────
function A({ color, children }: { color: string; children: ReactNode }) {
  return <span style={{ color }}>{children}</span>;
}

// ─── PhoneSlide — main layout ──────────────────────────────────────────────────
// Layout: text top-left, art bottom-left, phone center-right anchored to bottom
function PhoneSlide({ cW, cH, theme, headline, sub, screenshot, art, artScale = 1, chip, chipColor }: SlideProps & {
  headline: ReactNode;
  sub: string;
  screenshot: string;
  art: string;
  artScale?: number;
  chip: ReactNode;
  chipColor: string;
}) {
  const phoneW = cW * 0.52;
  const phoneRight = cW * 0.025;
  const phoneBottom = -cH * 0.008;

  const artW = cW * 0.42 * artScale;
  const artLeft = cW * 0.02;
  const artBottom = cH * 0.09;

  const textLeft = cW * 0.07;
  const textTop = cH * 0.18;
  const textMaxW = cW * 0.44;

  return (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", ...slideBg(theme) }}>
      <GlowBlobs cW={cW} cH={cH} theme={theme} />

      {/* App label row */}
      <div style={{ position: "absolute", zIndex: 20, top: cH * 0.052, left: textLeft, display: "flex", alignItems: "center", gap: cW * 0.022 }}>
        <img src={img("/app-icon.png")} alt="icon" draggable={false} style={{ width: cW * 0.074, height: cW * 0.074, borderRadius: cW * 0.018, boxShadow: "0 8px 20px rgba(0,0,0,0.35)" }} />
        <span style={{ color: "rgba(255,255,255,0.82)", fontSize: cW * 0.027, fontWeight: 800, letterSpacing: "0.01em" }}>Files Recovery</span>
      </div>

      {/* Headline */}
      <div style={{ position: "absolute", zIndex: 20, top: textTop, left: textLeft, width: textMaxW }}>
        <div style={{ fontSize: cW * 0.108, fontWeight: 950, lineHeight: 0.93, letterSpacing: "-0.03em", color: theme.fg, textShadow: "0 4px 24px rgba(0,0,0,0.25)" }}>
          {headline}
        </div>
        <div style={{ marginTop: cH * 0.024, color: theme.muted, fontSize: cW * 0.034, fontWeight: 700, lineHeight: 1.35, maxWidth: cW * 0.4 }}>
          {sub}
        </div>
        <div style={{ marginTop: cH * 0.032 }}>
          <Chip cW={cW} label={chip} color={chipColor} />
        </div>
      </div>

      {/* Art — lower left */}
      <img src={img(art)} alt="" draggable={false} style={{
        position: "absolute", zIndex: 15,
        width: artW, height: artW,
        left: artLeft, bottom: artBottom,
        objectFit: "contain", pointerEvents: "none", userSelect: "none",
        filter: "drop-shadow(0 24px 48px rgba(0,0,0,0.55)) drop-shadow(0 6px 16px rgba(0,0,0,0.35))",
      }} />

      {/* Phone */}
      <Phone src={screenshot} alt="screenshot" style={{
        position: "absolute", zIndex: 10,
        width: phoneW, right: phoneRight, bottom: phoneBottom,
      }} />
    </div>
  );
}

// ─── Feature Graphic ───────────────────────────────────────────────────────────
function FeatureGraphicSlide({ cW, cH, theme }: SlideProps) {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", ...slideBg(theme) }}>
      {/* bg art — full bleed behind everything */}
      <img src={img(ART.feature)} alt="" draggable={false} style={{
        position: "absolute", right: 0, top: 0,
        width: cW * 0.55, height: "100%",
        objectFit: "cover", objectPosition: "center",
        opacity: 0.55, pointerEvents: "none",
        zIndex: 1,
      }} />
      {/* subtle left dark gradient so text is readable */}
      <div style={{ position: "absolute", zIndex: 2, left: 0, top: 0, width: cW * 0.6, height: "100%", background: `linear-gradient(90deg, ${theme.bg2}f0 45%, transparent)`, pointerEvents: "none" }} />

      {/* Content */}
      <div style={{ position: "absolute", zIndex: 5, left: cW * 0.065, top: "50%", transform: "translateY(-50%)", display: "flex", alignItems: "center", gap: cW * 0.032 }}>
        <img src={img("/app-icon.png")} alt="Files Recovery" draggable={false} style={{ width: cW * 0.14, height: cW * 0.14, borderRadius: cW * 0.03, boxShadow: "0 24px 48px rgba(0,0,0,0.5)", flexShrink: 0 }} />
        <div>
          <div style={{ color: theme.accent, fontSize: cW * 0.023, fontWeight: 950, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: cH * 0.016 }}>Files Recovery</div>
          <div style={{ color: theme.fg, fontSize: cW * 0.062, fontWeight: 950, lineHeight: 1.02, letterSpacing: "-0.025em", textShadow: "0 8px 24px rgba(0,0,0,0.4)" }}>
            Recover Files<br /><A color={theme.accent}>Fast & Easy</A>
          </div>
          <div style={{ marginTop: cH * 0.04, color: theme.muted, fontSize: cW * 0.023, fontWeight: 700, lineHeight: 1.4, maxWidth: cW * 0.38 }}>
            Photos · Videos · Audio · Docs · Contacts
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Slides definition ─────────────────────────────────────────────────────────
const ANDROID_SLIDES: SlideDef[] = [
  {
    id: "01-relive-memories",
    component: (p) => (
      <PhoneSlide {...p}
        headline={<>Relive Your<br /><A color={p.theme.accent}>Old Memories</A></>}
        sub="Recover deleted photos, videos & documents"
        screenshot={SS.home}
        art={ART.rocket}
        chip="Recover Now →"
        chipColor={p.theme.accent}
      />
    ),
  },
  {
    id: "02-deep-scan",
    component: (p) => (
      <PhoneSlide {...p}
        headline={<>Lightning<br /><A color={p.theme.yellow}>Deep Scan</A></>}
        sub="Finds hidden files in seconds across all storage"
        screenshot={SS.deepScan}
        art={ART.deepScan}
        chip="⚡ Deep Scan"
        chipColor={p.theme.yellow}
      />
    ),
  },
  {
    id: "03-all-file-types",
    component: (p) => (
      <PhoneSlide {...p}
        headline={<>Recover<br /><A color={p.theme.accent}>All File</A><br />Types</>}
        sub="Photos · Videos · Audio · Documents"
        screenshot={SS.home}
        art={ART.fileTypes}
        chip="All Formats ✓"
        chipColor={p.theme.accent}
      />
    ),
  },
  {
    id: "04-preview-selection",
    component: (p) => (
      <PhoneSlide {...p}
        headline={<>Preview<br /><A color={p.theme.orange}>Before</A><br />Restore</>}
        sub="Browse all recoverable items before restoring"
        screenshot={SS.photos}
        art={ART.previewT}
        artScale={1.15}
        chip="Smart Preview"
        chipColor={p.theme.orange}
      />
    ),
  },
  {
    id: "05-junk-cleanup",
    component: (p) => (
      <PhoneSlide {...p}
        headline={<>Clean Up<br /><A color={p.theme.accent}>Junk &</A><br />Duplicates</>}
        sub="Free up space by removing junk files instantly"
        screenshot={SS.junk}
        art={ART.junkT}
        chip="Free Up Space"
        chipColor={p.theme.accent}
      />
    ),
  },
  {
    id: "06-efficient-restore",
    component: (p) => (
      <PhoneSlide {...p}
        headline={<>Select &<br /><A color={p.theme.yellow}>Restore</A><br />Easily</>}
        sub="Pick exactly what you need and restore in one tap"
        screenshot={SS.scanComplete}
        art={ART.recoveryBin}
        chip="One-Tap Restore"
        chipColor={p.theme.yellow}
      />
    ),
  },
  {
    id: "07-contacts-backup",
    component: (p) => (
      <PhoneSlide {...p}
        headline={<>Contacts<br /><A color={p.theme.accent}>Backup &</A><br />Recovery</>}
        sub="Restore important contacts you thought were gone"
        screenshot={SS.contacts}
        art={ART.contactRestore}
        chip="Back Up & Restore"
        chipColor={p.theme.accent}
      />
    ),
  },
];

const FEATURE_SLIDE: SlideDef = { id: "feature-graphic", component: FeatureGraphicSlide };

// ─── Preview card ──────────────────────────────────────────────────────────────
function PreviewCard({ slide, cW, cH, theme }: { slide: SlideDef; cW: number; cH: number; theme: Theme }) {
  const shellRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.25);

  useEffect(() => {
    const el = shellRef.current;
    if (!el) return;
    const update = () => setScale(Math.min(el.clientWidth / cW, 0.42));
    update();
    const obs = new ResizeObserver(update);
    obs.observe(el);
    return () => obs.disconnect();
  }, [cW]);

  return (
    <section style={{ background: "#fff", border: "1px solid #dbe3ef", borderRadius: 14, overflow: "hidden", boxShadow: "0 18px 44px rgba(15,23,42,0.08)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", borderBottom: "1px solid #edf1f7" }}>
        <div style={{ fontSize: 12, fontWeight: 900, color: "#0f172a" }}>{slide.id}</div>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#64748b" }}>{cW}×{cH}</div>
      </div>
      <div ref={shellRef} style={{ padding: 14, background: "#f8fafc" }}>
        <div style={{ height: cH * scale, width: "100%", position: "relative" }}>
          <div style={{ width: cW, height: cH, transform: `scale(${scale})`, transformOrigin: "top left", overflow: "hidden", borderRadius: 8 / scale, boxShadow: "0 16px 32px rgba(2,6,23,0.18)" }}>
            {slide.component({ cW, cH, theme })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Capture helpers ───────────────────────────────────────────────────────────
async function captureSlide(el: HTMLElement, w: number, h: number, bgColor: string) {
  const prev = { position: el.style.position, left: el.style.left, top: el.style.top, zIndex: el.style.zIndex };
  Object.assign(el.style, { position: "fixed", left: "0px", top: "0px", zIndex: "-1" });
  const opts = { width: w, height: h, pixelRatio: 1, cacheBust: true, backgroundColor: bgColor };
  await toPng(el, opts); // warm up
  const dataUrl = await toPng(el, opts);
  Object.assign(el.style, prev);
  return dataUrl;
}

function download(dataUrl: string, name: string) {
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = name;
  a.click();
}

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function ScreenshotsPage() {
  const [device, setDevice] = useState<Device>("android");
  const [themeId, setThemeId] = useState<ThemeId>("royal-blue");
  const [ready, setReady] = useState(false);
  const [loadErr, setLoadErr] = useState<string | null>(null);
  const [exporting, setExporting] = useState<string | null>(null);
  const exportRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    preload()
      .then(() => setReady(true))
      .catch((e: unknown) => setLoadErr(e instanceof Error ? e.message : "Failed to load assets"));
  }, []);

  const theme = THEMES[themeId];
  const active = useMemo(() => {
    if (device === "feature-graphic") return { cW: FEATURE_W, cH: FEATURE_H, label: "Feature Graphic", slides: [FEATURE_SLIDE] };
    return { cW: ANDROID_W, cH: ANDROID_H, label: "Android Phone", slides: ANDROID_SLIDES };
  }, [device]);

  async function exportAll() {
    if (exporting) return;
    setExporting("starting");
    for (let i = 0; i < active.slides.length; i++) {
      setExporting(`${i + 1}/${active.slides.length}`);
      const el = exportRefs.current[i];
      if (!el) continue;
      const dataUrl = await captureSlide(el, active.cW, active.cH, theme.bg);
      download(dataUrl, `${String(i + 1).padStart(2, "0")}-${active.slides[i].id}-${active.cW}x${active.cH}.png`);
      await new Promise((r) => setTimeout(r, 300));
    }
    setExporting(null);
  }

  if (loadErr) return <main style={{ minHeight: "100vh", padding: 32, background: "#fef2f2", color: "#991b1b" }}>{loadErr}</main>;
  if (!ready) return <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#eef2f7", fontWeight: 900, color: "#0f172a" }}>Loading assets…</main>;

  return (
    <main style={{ minHeight: "100vh", background: "#eef2f7", overflowX: "hidden" }}>
      {/* Header */}
      <header style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(255,255,255,0.96)", borderBottom: "1px solid #dbe3ef", backdropFilter: "blur(16px)", display: "flex", alignItems: "center" }}>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 12, padding: "12px 18px", overflowX: "auto", minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 900, whiteSpace: "nowrap", color: "#0f172a" }}>Files Recovery · Screenshots</div>

          {/* Device toggle */}
          <div style={{ display: "flex", gap: 4, background: "#eef2f7", borderRadius: 10, padding: 4, flexShrink: 0 }}>
            {(["android", "feature-graphic"] as Device[]).map((d) => (
              <button key={d} onClick={() => setDevice(d)} style={{ border: 0, cursor: "pointer", borderRadius: 8, padding: "6px 12px", fontSize: 12, fontWeight: 900, whiteSpace: "nowrap", background: device === d ? "#fff" : "transparent", color: device === d ? "#0f766e" : "#64748b", boxShadow: device === d ? "0 1px 4px rgba(15,23,42,0.1)" : "none" }}>
                {d === "android" ? "Android Phone" : "Feature Graphic"}
              </button>
            ))}
          </div>

          {/* Theme select */}
          <select value={themeId} onChange={(e) => setThemeId(e.target.value as ThemeId)} style={{ border: "1px solid #cbd5e1", borderRadius: 8, padding: "6px 10px", background: "#fff", color: "#0f172a", fontSize: 12, fontWeight: 900 }}>
            {Object.values(THEMES).map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>

          <div style={{ fontSize: 12, color: "#64748b", fontWeight: 700, whiteSpace: "nowrap" }}>{active.label} — {active.cW}×{active.cH}</div>
        </div>

        <div style={{ flexShrink: 0, padding: "12px 18px", borderLeft: "1px solid #dbe3ef" }}>
          <button onClick={exportAll} disabled={Boolean(exporting)} style={{ border: 0, borderRadius: 10, padding: "9px 22px", background: exporting ? "#86efac" : "#15c784", color: "#052014", cursor: exporting ? "default" : "pointer", fontSize: 12, fontWeight: 950, whiteSpace: "nowrap", boxShadow: "0 8px 20px rgba(21,199,132,0.28)" }}>
            {exporting ? `Exporting ${exporting}` : "⬇ Export All"}
          </button>
        </div>
      </header>

      {/* Grid preview */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 22, padding: 24, maxWidth: 1540, margin: "0 auto" }}>
        {active.slides.map((s) => (
          <PreviewCard key={s.id} slide={s} cW={active.cW} cH={active.cH} theme={theme} />
        ))}
      </div>

      {/* Off-screen export targets */}
      <div aria-hidden style={{ position: "absolute", left: -9999, top: 0, width: active.cW, overflow: "hidden", pointerEvents: "none" }}>
        {active.slides.map((s, i) => (
          <div key={s.id} ref={(n) => { exportRefs.current[i] = n; }} style={{ width: active.cW, height: active.cH, overflow: "hidden" }}>
            {s.component({ cW: active.cW, cH: active.cH, theme })}
          </div>
        ))}
      </div>
    </main>
  );
}
