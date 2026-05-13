#!/usr/bin/env python3
"""
Rewrite page.tsx with Expert-style layout:
- Royal Blue background (#1B3FD8 based)
- Horizontal: Text LEFT + Phone RIGHT
- Large left-aligned headline
- Art on left side, NOT covering phone screen
- Single accent badge instead of multiple pills
"""

FILE = "/Users/devj666/Documents/WorkPlace/Personal/app-store-screenshot/src/app/page.tsx"

NEW_CONTENT = '''"use client";

import { toPng } from "html-to-image";
import type { CSSProperties, JSX, ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";

const ANDROID_W = 1080;
const ANDROID_H = 1920;
const FEATURE_W = 1024;
const FEATURE_H = 500;

const ANDROID_SIZE = { label: "Android Phone", w: ANDROID_W, h: ANDROID_H };
const FEATURE_SIZE = { label: "Feature Graphic", w: FEATURE_W, h: FEATURE_H };

type Device = "android" | "feature-graphic";
type ThemeId = "royal-blue" | "expert-navy";

type Theme = {
  id: ThemeId;
  name: string;
  bg: string;       // main bg color
  bg2: string;      // secondary bg for gradient
  fg: string;
  muted: string;
  accent: string;   // emerald green
  yellow: string;
  orange: string;
};

const THEMES: Record<ThemeId, Theme> = {
  "royal-blue": {
    id: "royal-blue",
    name: "Royal Blue (Expert)",
    bg: "#1740D4",
    bg2: "#1B3FD8",
    fg: "#FFFFFF",
    muted: "#C8D9FF",
    accent: "#00C878",
    yellow: "#F5A623",
    orange: "#FF7A1A",
  },
  "expert-navy": {
    id: "expert-navy",
    name: "Deep Navy",
    bg: "#07111F",
    bg2: "#0826C8",
    fg: "#FFFFFF",
    muted: "#CFE4F5",
    accent: "#15C784",
    yellow: "#FFC533",
    orange: "#FF7A1A",
  },
};

const PHONE_SCREENSHOTS = {
  home: "/screenshots/android/phone/home.png",
  deepScan: "/screenshots/android/phone/deep-scan-dark.png",
  scanComplete: "/screenshots/android/phone/scan-complete.png",
  photosGrid: "/screenshots/android/phone/photos.png",
  junk: "/screenshots/android/phone/junk.png",
  contacts: "/screenshots/android/phone/contacts.png",
} as const;

const ART = {
  rocket:   "/art/art-rocket-v2.png",
  deepScan: "/art/art-deep-scan-v2.png",
  fileTypes:"/art/art-file-types-v2.png",
  preview:  "/art/art-preview-v2.png",
  junk:     "/art/art-junk-v2.png",
  contacts: "/art/art-contacts-v2.png",
  feature:  "/art/art-feature-recovery.png",
} as const;

const IMAGE_PATHS = [
  "/app-icon.png",
  ...Object.values(PHONE_SCREENSHOTS),
  ...Object.values(ART),
];

const imageCache: Record<string, string> = {};

async function preloadAllImages() {
  await Promise.all(
    IMAGE_PATHS.map(async (path) => {
      if (imageCache[path]) return;
      try {
        const response = await fetch(path);
        if (!response.ok) return;
        const blob = await response.blob();
        const dataUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(blob);
        });
        imageCache[path] = dataUrl;
      } catch {
        /* skip missing assets */
      }
    }),
  );
}

function img(path: string) {
  return imageCache[path] || path;
}

type SlideProps = { cW: number; cH: number; theme: Theme };
type SlideDef = { id: string; component: (p: SlideProps) => JSX.Element };

/** Royal Blue expert background — vibrant gradient with subtle radial light */
function expertBg(theme: Theme): CSSProperties {
  return {
    background: `
      radial-gradient(ellipse 70% 60% at 80% 50%, rgba(255,255,255,0.10), transparent),
      radial-gradient(circle at 15% 80%, rgba(0,200,120,0.18), transparent 35%),
      linear-gradient(145deg, ${theme.bg2} 0%, ${theme.bg} 100%)
    `,
  };
}

function AndroidPhone({ src, alt, style }: { src: string; alt: string; style?: CSSProperties }) {
  return (
    <div style={{ position: "relative", aspectRatio: "9 / 19.5", ...style }}>
      <div style={{ width: "100%", height: "100%", borderRadius: "8% / 4%", background: "linear-gradient(160deg, #2a2a2e 0%, #111115 100%)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.1), 0 48px 96px rgba(0,0,0,0.65), 0 16px 40px rgba(0,0,0,0.45)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "8% / 4%", border: "2px solid rgba(255,255,255,0.07)", zIndex: 18, pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "1.25%", left: "50%", transform: "translateX(-50%)", width: "3.4%", height: "1.55%", borderRadius: "999px", background: "#05070d", border: "1px solid rgba(255,255,255,0.08)", zIndex: 30 }} />
        <div style={{ position: "absolute", left: "3.25%", top: "1.9%", width: "93.5%", height: "96.2%", borderRadius: "5.8% / 2.8%", overflow: "hidden", background: "#000", zIndex: 10 }}>
          <img src={img(src)} alt={alt} draggable={false} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
        </div>
      </div>
    </div>
  );
}

/** Single accent badge — expert style circle or pill */
function Badge({ cW, children, color, textColor = "#FFFFFF", shape = "pill" }: {
  cW: number; children: ReactNode; color: string; textColor?: string; shape?: "circle" | "pill";
}) {
  const size = cW * 0.13;
  if (shape === "circle") {
    return (
      <div style={{
        width: size, height: size, borderRadius: "50%",
        background: color, color: textColor,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: cW * 0.022, fontWeight: 950, textAlign: "center",
        boxShadow: `0 16px 48px rgba(0,0,0,0.35), 0 0 0 4px rgba(255,255,255,0.15)`,
        lineHeight: 1.1,
        padding: cW * 0.01,
      }}>
        {children}
      </div>
    );
  }
  return (
    <div style={{
      borderRadius: cW * 0.04,
      background: color, color: textColor,
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      fontSize: cW * 0.026, fontWeight: 950,
      padding: `${cW * 0.016}px ${cW * 0.036}px`,
      boxShadow: `0 16px 48px rgba(0,0,0,0.35)`,
      whiteSpace: "nowrap",
    }}>
      {children}
    </div>
  );
}

/**
 * PhoneSlide — Expert horizontal layout:
 * LEFT ZONE (45%): App label + big headline + subtitle + art
 * RIGHT ZONE (55%): Phone mockup anchored bottom-right
 * Badge overlaps phone top-right corner
 */
function PhoneSlide({ cW, cH, theme, headline, body, screenshot, art, badge, badgeColor, badgeShape = "pill" }: SlideProps & {
  headline: ReactNode;
  body: string;
  screenshot: string;
  art: string;
  badge: ReactNode;
  badgeColor: string;
  badgeShape?: "circle" | "pill";
}) {
  // Layout constants
  const leftW = cW * 0.46;    // left text zone width
  const rightW = cW * 0.54;   // right phone zone width
  const phoneW = cW * 0.56;   // phone width (slightly wider than right zone for dramatic effect)
  const phoneH = phoneW * (19.5 / 9);

  // Phone: anchored right edge of slide, bottom
  const phoneRight = -cW * 0.04; // slight overflow right
  const phoneBottom = -cH * 0.02; // slight overflow bottom

  // Art: floats in left zone, centered vertically in bottom half
  const artW = cW * 0.40;
  // Art position: left zone, below headline, before bottom
  const artLeft = cW * 0.02;

  // Transparent art src
  const artSrc = art.replace("-v2.png", "-t.png");

  // Badge: overlaps phone top-left area, at the junction of left/right zones
  const badgeX = leftW - cW * 0.06; // slightly into right zone
  const badgeY = cH * 0.52;

  return (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", ...expertBg(theme) }}>

      {/* Subtle cloud/radial shape behind phone — adds depth */}
      <div style={{
        position: "absolute", zIndex: 1,
        right: -cW * 0.05, bottom: -cH * 0.08,
        width: cW * 0.75, height: cW * 0.75,
        borderRadius: "50%",
        background: "rgba(255,255,255,0.06)",
        filter: "blur(40px)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", zIndex: 1,
        left: cW * 0.05, top: cH * 0.55,
        width: cW * 0.35, height: cW * 0.35,
        borderRadius: "50%",
        background: `rgba(0,200,120,0.14)`,
        filter: "blur(32px)",
        pointerEvents: "none",
      }} />

      {/* App icon + label — top left */}
      <div style={{
        position: "absolute", zIndex: 20,
        top: cH * 0.055, left: cW * 0.07,
        display: "flex", alignItems: "center", gap: cW * 0.022,
      }}>
        <img
          src={img("/app-icon.png")} alt="Files Recovery"
          draggable={false}
          style={{ width: cW * 0.072, height: cW * 0.072, borderRadius: cW * 0.016, boxShadow: "0 8px 24px rgba(0,0,0,0.28)" }}
        />
        <div style={{ color: "rgba(255,255,255,0.85)", fontSize: cW * 0.026, fontWeight: 800, letterSpacing: "0.01em" }}>
          Files Recovery
        </div>
      </div>

      {/* Headline — left zone, large, left-aligned */}
      <div style={{
        position: "absolute", zIndex: 20,
        top: cH * 0.19,
        left: cW * 0.07,
        width: leftW,
        color: theme.fg,
        textAlign: "left",
      }}>
        <div style={{
          fontSize: cW * 0.115,
          fontWeight: 950,
          lineHeight: 0.96,
          textShadow: "0 4px 24px rgba(0,0,0,0.22)",
          letterSpacing: "-0.02em",
        }}>
          {headline}
        </div>
        <div style={{
          marginTop: cH * 0.025,
          color: "rgba(255,255,255,0.80)",
          fontSize: cW * 0.034,
          fontWeight: 700,
          lineHeight: 1.3,
          maxWidth: cW * 0.38,
        }}>
          {body}
        </div>
      </div>

      {/* Art — left zone, lower half, floating */}
      <img
        src={img(artSrc)} alt="" draggable={false}
        style={{
          position: "absolute", zIndex: 15,
          width: artW, height: artW,
          left: artLeft,
          bottom: cH * 0.06,
          objectFit: "contain",
          pointerEvents: "none",
          userSelect: "none",
          filter: "drop-shadow(0px 20px 40px rgba(0,0,0,0.50)) drop-shadow(0px 4px 12px rgba(0,0,0,0.30))",
        }}
      />

      {/* Phone mockup — right zone, z10 */}
      <AndroidPhone src={screenshot} alt="screenshot"
        style={{
          position: "absolute", zIndex: 10,
          width: phoneW,
          right: phoneRight,
          bottom: phoneBottom,
        }}
      />

      {/* Single accent badge — overlaps phone top-left, at left/right zone junction */}
      <div style={{ position: "absolute", zIndex: 35, left: badgeX, top: badgeY }}>
        <Badge cW={cW} color={badgeColor} shape={badgeShape}>
          {badge}
        </Badge>
      </div>

    </div>
  );
}


function FeatureGraphicSlide({ cW, cH, theme }: SlideProps) {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", ...expertBg(theme) }}>
      <img src={img(ART.feature)} alt="" draggable={false} style={{ position: "absolute", right: -cW * 0.05, top: -cH * 0.1, width: cW * 0.72, height: cH * 1.2, objectFit: "contain", pointerEvents: "none" }} />
      <div style={{ position: "absolute", left: cW * 0.065, top: "50%", transform: "translateY(-50%)", display: "flex", alignItems: "center", gap: cW * 0.032, color: theme.fg, zIndex: 5 }}>
        <img src={img("/app-icon.png")} alt="Files Recovery" draggable={false} style={{ width: cW * 0.15, height: cW * 0.15, borderRadius: cW * 0.034, boxShadow: "0 26px 50px rgba(0,0,0,0.38)" }} />
        <div>
          <div style={{ color: theme.accent, fontSize: cW * 0.026, fontWeight: 950, textTransform: "uppercase", marginBottom: cH * 0.018 }}>Files Recovery</div>
          <div style={{ fontSize: cW * 0.058, fontWeight: 950, lineHeight: 1.02, textShadow: "0 12px 26px rgba(0,0,0,0.32)" }}>Recover Files Fast</div>
          <div style={{ marginTop: cH * 0.035, color: theme.muted, fontSize: cW * 0.024, fontWeight: 800, lineHeight: 1.34, maxWidth: cW * 0.39 }}>Photos, videos, audio, documents, and contacts.</div>
        </div>
      </div>
    </div>
  );
}

const ANDROID_SLIDES: SlideDef[] = [
  {
    id: "01-hero-recover",
    component: (props) => (
      <PhoneSlide {...props}
        headline={<>Recover<br />Lost Files</>}
        body="Bring deleted files back instantly"
        screenshot={PHONE_SCREENSHOTS.home}
        art={ART.rocket}
        badge="Recover Now"
        badgeColor={props.theme.accent}
        badgeShape="pill"
      />
    ),
  },
  {
    id: "02-deep-scan",
    component: (props) => (
      <PhoneSlide {...props}
        headline={<>Lightning<br />Fast Scan</>}
        body="Finds hidden recoverable items in seconds"
        screenshot={PHONE_SCREENSHOTS.scanComplete}
        art={ART.deepScan}
        badge={<>14 files<br />found</>}
        badgeColor={props.theme.accent}
        badgeShape="circle"
      />
    ),
  },
  {
    id: "03-file-types",
    component: (props) => (
      <PhoneSlide {...props}
        headline={<>Every File<br />Type Found</>}
        body="Photos · Videos · Audio · Documents"
        screenshot={PHONE_SCREENSHOTS.photosGrid}
        art={ART.fileTypes}
        badge="All Formats"
        badgeColor={props.theme.yellow}
        badgeShape="pill"
      />
    ),
  },
  {
    id: "04-preview",
    component: (props) => (
      <PhoneSlide {...props}
        headline={<>Preview<br />Before Restore</>}
        body="See files before you recover them"
        screenshot={PHONE_SCREENSHOTS.photosGrid}
        art={ART.preview}
        badge={<>Select &<br />Restore</>}
        badgeColor={props.theme.yellow}
        badgeShape="circle"
      />
    ),
  },
  {
    id: "05-clean-junk",
    component: (props) => (
      <PhoneSlide {...props}
        headline={<>Clean Junk<br />Free Space</>}
        body="Remove duplicates & large files fast"
        screenshot={PHONE_SCREENSHOTS.junk}
        art={ART.junk}
        badge="Free Space!"
        badgeColor={props.theme.orange}
        badgeShape="pill"
      />
    ),
  },
  {
    id: "06-contacts",
    component: (props) => (
      <PhoneSlide {...props}
        headline={<>Contacts<br />Backup &<br />Recovery</>}
        body="Restore people you need most"
        screenshot={PHONE_SCREENSHOTS.contacts}
        art={ART.contacts}
        badge={<>Back Up<br />& Restore</>}
        badgeColor={props.theme.accent}
        badgeShape="circle"
      />
    ),
  },
];

const FEATURE_SLIDE: SlideDef = { id: "feature-graphic", component: FeatureGraphicSlide };

function ScreenshotPreview({ slide, cW, cH, theme }: { slide: SlideDef; cW: number; cH: number; theme: Theme }) {
  const shellRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.25);

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;
    const update = () => setScale(Math.min(shell.clientWidth / cW, 0.42));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(shell);
    return () => observer.disconnect();
  }, [cW]);

  return (
    <section style={{ background: "#ffffff", border: "1px solid #dbe3ef", borderRadius: 14, overflow: "hidden", boxShadow: "0 18px 44px rgba(15,23,42,0.08)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "12px 14px", borderBottom: "1px solid #edf1f7" }}>
        <div style={{ fontSize: 13, fontWeight: 900, color: "#0f172a" }}>{slide.id}</div>
        <div style={{ fontSize: 12, fontWeight: 800, color: "#64748b" }}>{cW}x{cH}</div>
      </div>
      <div ref={shellRef} style={{ padding: 14, background: "#f8fafc" }}>
        <div style={{ height: cH * scale, width: "100%", position: "relative" }}>
          <div style={{ width: cW, height: cH, transform: `scale(${scale})`, transformOrigin: "top left", overflow: "hidden", borderRadius: 8 / scale, boxShadow: "0 16px 32px rgba(2,6,23,0.16)" }}>
            {slide.component({ cW, cH, theme })}
          </div>
        </div>
      </div>
    </section>
  );
}

async function captureSlide(el: HTMLElement, w: number, h: number) {
  const prev = { position: el.style.position, left: el.style.left, top: el.style.top, opacity: el.style.opacity, zIndex: el.style.zIndex };
  el.style.position = "fixed";
  el.style.left = "0px";
  el.style.top = "0px";
  el.style.opacity = "1";
  el.style.zIndex = "-1";
  const options = { width: w, height: h, pixelRatio: 1, cacheBust: true, backgroundColor: "#1740D4" };
  await toPng(el, options);
  const dataUrl = await toPng(el, options);
  el.style.position = prev.position;
  el.style.left = prev.left;
  el.style.top = prev.top;
  el.style.opacity = prev.opacity;
  el.style.zIndex = prev.zIndex;
  return dataUrl;
}

function downloadDataUrl(dataUrl: string, filename: string) {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  link.click();
}

export default function ScreenshotsPage() {
  const [device, setDevice] = useState<Device>("android");
  const [themeId, setThemeId] = useState<ThemeId>("royal-blue");
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [exporting, setExporting] = useState<string | null>(null);
  const exportRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    preloadAllImages().then(() => setReady(true)).catch((error: unknown) => {
      setLoadError(error instanceof Error ? error.message : "Unable to preload images.");
    });
  }, []);

  const theme = THEMES[themeId];
  const active = useMemo(() => {
    if (device === "feature-graphic") return { cW: FEATURE_W, cH: FEATURE_H, size: FEATURE_SIZE, slides: [FEATURE_SLIDE] };
    return { cW: ANDROID_W, cH: ANDROID_H, size: ANDROID_SIZE, slides: ANDROID_SLIDES };
  }, [device]);

  async function exportAll() {
    if (exporting) return;
    setExporting("starting");
    for (let i = 0; i < active.slides.length; i += 1) {
      setExporting(`${i + 1}/${active.slides.length}`);
      const el = exportRefs.current[i];
      if (!el) continue;
      const dataUrl = await captureSlide(el, active.size.w, active.size.h);
      downloadDataUrl(dataUrl, `${String(i + 1).padStart(2, "0")}-${active.slides[i].id}-${active.size.w}x${active.size.h}.png`);
      await new Promise((resolve) => window.setTimeout(resolve, 300));
    }
    setExporting(null);
  }

  if (loadError) return <main style={{ minHeight: "100vh", padding: 32, background: "#eef2f7", color: "#991b1b" }}>{loadError}</main>;
  if (!ready) return <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#eef2f7", color: "#0f172a", fontWeight: 900 }}>Loading screenshot assets...</main>;

  return (
    <main style={{ minHeight: "100vh", background: "#eef2f7", overflowX: "hidden", position: "relative" }}>
      <header style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(255,255,255,0.96)", borderBottom: "1px solid #dbe3ef", backdropFilter: "blur(16px)", display: "flex", alignItems: "center" }}>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 12, padding: "12px 18px", overflowX: "auto", minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 900, whiteSpace: "nowrap", color: "#0f172a" }}>Files Recovery · Store Screenshots</div>
          <div style={{ display: "flex", gap: 4, background: "#eef2f7", borderRadius: 10, padding: 4 }}>
            {(["android", "feature-graphic"] as Device[]).map((item) => (
              <button key={item} onClick={() => setDevice(item)} style={{ border: 0, cursor: "pointer", borderRadius: 8, padding: "7px 13px", fontSize: 12, fontWeight: 900, whiteSpace: "nowrap", background: device === item ? "#ffffff" : "transparent", color: device === item ? "#0f766e" : "#64748b", boxShadow: device === item ? "0 1px 4px rgba(15,23,42,0.1)" : "none" }}>
                {item === "android" ? "Android Phone" : "Feature Graphic"}
              </button>
            ))}
          </div>
          <select value={themeId} onChange={(e) => setThemeId(e.target.value as ThemeId)} style={{ border: "1px solid #cbd5e1", borderRadius: 8, padding: "7px 10px", background: "#ffffff", color: "#0f172a", fontSize: 12, fontWeight: 900 }}>
            {Object.values(THEMES).map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
          <div style={{ fontSize: 12, fontWeight: 900, color: "#64748b", whiteSpace: "nowrap" }}>Export: {active.size.label} — {active.size.w}×{active.size.h}</div>
        </div>
        <div style={{ flexShrink: 0, padding: "12px 18px", borderLeft: "1px solid #dbe3ef" }}>
          <button onClick={exportAll} disabled={Boolean(exporting)} style={{ border: 0, borderRadius: 10, padding: "9px 20px", background: exporting ? "#86efac" : "#15c784", color: "#052014", cursor: exporting ? "default" : "pointer", fontSize: 12, fontWeight: 950, whiteSpace: "nowrap", boxShadow: "0 10px 22px rgba(21,199,132,0.25)" }}>
            {exporting ? `Exporting ${exporting}` : "Export All"}
          </button>
        </div>
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 22, padding: 24, maxWidth: 1540, margin: "0 auto" }}>
        {active.slides.map((slide) => <ScreenshotPreview key={slide.id} slide={slide} cW={active.cW} cH={active.cH} theme={theme} />)}
      </div>

      <div aria-hidden style={{ position: "absolute", left: -9999, top: 0, width: active.cW, overflow: "hidden", pointerEvents: "none" }}>
        {active.slides.map((slide, index) => (
          <div key={slide.id} ref={(node) => { exportRefs.current[index] = node; }} style={{ width: active.cW, height: active.cH, overflow: "hidden" }}>
            {slide.component({ cW: active.cW, cH: active.cH, theme })}
          </div>
        ))}
      </div>
    </main>
  );
}
'''

with open(FILE, "w") as f:
    f.write(NEW_CONTENT)

print(f"✅ page.tsx rewritten — Expert horizontal layout")
print(f"   Total chars: {len(NEW_CONTENT)}")
