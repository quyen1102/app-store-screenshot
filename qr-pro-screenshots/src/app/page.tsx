"use client";
import { useEffect, useRef, useState } from "react";
import { toPng } from "html-to-image";
import { IPHONE_SIZES, IPAD_SIZES, DeviceMode, SlideDef, preload } from "./lib/constants";
import { makeSlides } from "./slides/iphone";
import { makeIPadSlides } from "./slides/ipad";

// ── Preview card with ResizeObserver scaling ───────────────────────────────────
function ScreenshotPreview({
  slide, cW, cH, exportRef, index,
}: {
  slide: SlideDef; cW: number; cH: number;
  exportRef: (el: HTMLDivElement | null) => void; index: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current; if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      setScale(Math.min(width / cW, height / cH));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [cW, cH]);

  const aspect = `${cW}/${cH}`;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div ref={containerRef} style={{ position: "relative", aspectRatio: aspect, width: "100%", overflow: "hidden", borderRadius: 12, boxShadow: "0 4px 24px rgba(0,0,0,0.18)" }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: cW, height: cH, transform: `scale(${scale})`, transformOrigin: "top left", position: "absolute", top: 0, left: 0 }}>
            {slide.component({ cW, cH })}
          </div>
        </div>
      </div>
      <div style={{ fontSize: 11, color: "#6b7280", textAlign: "center", fontWeight: 500 }}>
        #{String(index + 1).padStart(2, "0")} · {slide.id}
      </div>
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function ScreenshotsPage() {
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState<DeviceMode>("iphone");
  const [sizeIdx, setSizeIdx] = useState(0);
  const [exporting, setExporting] = useState<string | null>(null);
  const exportRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => { preload().then(() => setReady(true)); }, []);

  // When mode changes, reset sizeIdx so we don't go out of bounds
  useEffect(() => {
    setSizeIdx(0);
  }, [mode]);

  const slides = mode === "iphone" ? makeSlides() : makeIPadSlides();
  const SIZES = mode === "iphone" ? IPHONE_SIZES : IPAD_SIZES;
  const size = SIZES[sizeIdx];
  const { w: W, h: H } = size;

  async function captureSlide(el: HTMLElement, w: number, h: number): Promise<string> {
    el.style.left = "0px"; el.style.opacity = "1"; el.style.zIndex = "-1";
    const opts = { width: w, height: h, pixelRatio: 1, cacheBust: true };
    await toPng(el, opts);
    const dataUrl = await toPng(el, opts);
    el.style.left = "-9999px"; el.style.opacity = ""; el.style.zIndex = "";
    return dataUrl;
  }

  async function exportAll() {
    for (let i = 0; i < slides.length; i++) {
      setExporting(`${i + 1}/${slides.length}`);
      const el = exportRefs.current[i]; if (!el) continue;
      const dataUrl = await captureSlide(el, size.w, size.h);
      const a = document.createElement("a"); a.href = dataUrl;
      a.download = `${String(i + 1).padStart(2, "0")}-${slides[i].id}-${size.w}x${size.h}-${mode}.png`;
      a.click();
      await new Promise(r => setTimeout(r, 300));
    }
    setExporting(null);
  }

  if (!ready) return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0f", color: "#fff", fontSize: 18, fontFamily: "system-ui, sans-serif" }}>
      ⚡ Loading images…
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#0f0f14", position: "relative", overflowX: "hidden" }}>
      {/* Toolbar */}
      <div style={{ position: "sticky", top: 0, zIndex: 50, background: "#1a1a24", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center" }}>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 16, padding: "12px 20px", overflowX: "auto", minWidth: 0 }}>
          <span style={{ fontWeight: 700, fontSize: 14, whiteSpace: "nowrap", color: "#fff" }}>⚡ QR Pro · Screenshots</span>
          
          <div style={{ display: "flex", background: "#262636", borderRadius: 6, padding: 2 }}>
            <button
              onClick={() => setMode("iphone")}
              style={{
                padding: "4px 12px",
                borderRadius: 4,
                border: "none",
                fontSize: 12,
                fontWeight: 600,
                background: mode === "iphone" ? "linear-gradient(135deg,#4f4fff,#7c3aed)" : "transparent",
                color: mode === "iphone" ? "#fff" : "rgba(255,255,255,0.5)",
                cursor: "pointer",
                transition: "all 0.2s"
              }}
            >
              iPhone
            </button>
            <button
              onClick={() => setMode("ipad")}
              style={{
                padding: "4px 12px",
                borderRadius: 4,
                border: "none",
                fontSize: 12,
                fontWeight: 600,
                background: mode === "ipad" ? "linear-gradient(135deg,#4f4fff,#7c3aed)" : "transparent",
                color: mode === "ipad" ? "#fff" : "rgba(255,255,255,0.5)",
                cursor: "pointer",
                transition: "all 0.2s"
              }}
            >
              iPad
            </button>
          </div>

          <select
            value={sizeIdx}
            onChange={e => setSizeIdx(Number(e.target.value))}
            style={{ fontSize: 12, border: "1px solid rgba(255,255,255,0.15)", borderRadius: 6, padding: "5px 10px", background: "#262636", color: "#fff" }}
          >
            {SIZES.map((s, i) => (
              <option key={i} value={i}>{s.label} — {s.w}×{s.h}</option>
            ))}
          </select>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", whiteSpace: "nowrap" }}>
            {slides.length} slides
          </span>
        </div>
        <div style={{ flexShrink: 0, padding: "12px 20px", borderLeft: "1px solid rgba(255,255,255,0.08)" }}>
          <button
            onClick={exportAll}
            disabled={!!exporting}
            style={{ padding: "8px 22px", background: exporting ? "#374151" : "linear-gradient(135deg,#4f4fff,#7c3aed)", color: "white", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: exporting ? "default" : "pointer", whiteSpace: "nowrap", letterSpacing: "0.02em" }}
          >
            {exporting ? `Exporting… ${exporting}` : "⬇ Export All"}
          </button>
        </div>
      </div>

      {/* Grid */}
      <div style={{ padding: "24px 20px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 24 }}>
          {slides.map((slide, i) => (
            <ScreenshotPreview
              key={`${mode}-${slide.id}`}
              slide={slide}
              cW={W} cH={H}
              index={i}
              exportRef={el => { exportRefs.current[i] = el; }}
            />
          ))}
        </div>
      </div>

      {/* Offscreen export canvases */}
      {slides.map((slide, i) => (
        <div
          key={`export-${mode}-${slide.id}`}
          ref={el => { exportRefs.current[i] = el; }}
          style={{
            position: "absolute", left: "-9999px", top: 0,
            width: W, height: H,
          }}
        >
          {slide.component({ cW: W, cH: H })}
        </div>
      ))}
    </div>
  );
}

