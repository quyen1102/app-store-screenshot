# Phase 06 — Toolbar, Export & Final QA

## Overview
- **Status**: ⬜ todo
- **Effort**: ~40 min
- **Goal**: Wire device tabs, export logic, offscreen render, bulk download — then QA all slides

## Context Links
- [plan.md](../plan.md)
- SKILL.md § Toolbar Layout, § Export Implementation

---

## State

```typescript
type Device = "android" | "fg-a" | "fg-b";

const [device, setDevice] = useState<Device>("android");
const [sizeIdx, setSizeIdx] = useState(0);
const [exporting, setExporting] = useState<string | null>(null);
const [ready, setReady] = useState(false);

// Derived
const { cW, cH, currentSizes, slides } = (() => {
  if (device === "fg-a") return { cW: FGW, cH: FGH, currentSizes: FG_SIZES, slides: [FG_SLIDE_A] };
  if (device === "fg-b") return { cW: FGW, cH: FGH, currentSizes: FG_SIZES, slides: [FG_SLIDE_B] };
  return { cW: AW, cH: AH, currentSizes: ANDROID_SIZES, slides: ANDROID_SLIDES };
})();
```

## Export Sizes

```typescript
const ANDROID_SIZES = [{ label: "Phone", w: 1080, h: 1920 }] as const;
const FG_SIZES      = [{ label: "Feature Graphic", w: 1024, h: 500 }] as const;
```

---

## Toolbar Layout

```tsx
{/* Sticky toolbar — scrollable controls left, fixed export right */}
<div style={{ position:"sticky", top:0, zIndex:50,
  background:"#111120", borderBottom:"1px solid rgba(139,92,246,0.2)",
  display:"flex", alignItems:"center" }}>

  {/* Scrollable left */}
  <div style={{ flex:1, display:"flex", alignItems:"center", gap:10,
    padding:"10px 16px", overflowX:"auto", minWidth:0 }}>

    <span style={{ fontWeight:700, fontSize:14, color:"#F8F4FF", whiteSpace:"nowrap" }}>
      File Recovery 2026 · Screenshots
    </span>

    {/* Device tabs */}
    <div style={{ display:"flex", gap:4, background:"rgba(255,255,255,0.07)",
      borderRadius:8, padding:4, flexShrink:0 }}>
      {([
        { id:"android",  label:"Android Phone" },
        { id:"fg-a",     label:"FG — Power" },
        { id:"fg-b",     label:"FG — Trust" },
      ] as { id: Device; label: string }[]).map(d => (
        <button key={d.id} onClick={() => { setDevice(d.id); setSizeIdx(0); }}
          style={{ padding:"4px 14px", borderRadius:6, border:"none", cursor:"pointer",
            fontSize:12, fontWeight:600, whiteSpace:"nowrap",
            background: device === d.id ? "rgba(139,92,246,0.3)" : "transparent",
            color: device === d.id ? "#C4B5FD" : "#9B8EC4" }}>
          {d.label}
        </button>
      ))}
    </div>
  </div>

  {/* Fixed export button */}
  <div style={{ flexShrink:0, padding:"10px 16px",
    borderLeft:"1px solid rgba(139,92,246,0.2)" }}>
    <button onClick={exportAll} disabled={!!exporting}
      style={{ padding:"7px 20px",
        background: exporting ? "#6D28D9" : "#8B5CF6",
        color:"white", border:"none", borderRadius:8,
        fontSize:12, fontWeight:600,
        cursor: exporting ? "default" : "pointer", whiteSpace:"nowrap" }}>
      {exporting ? `Exporting… ${exporting}` : "Export All"}
    </button>
  </div>
</div>
```

---

## Offscreen Export Refs

```tsx
const exportRefs = useRef<(HTMLDivElement | null)[]>([]);

// In render — for each slide, twin offscreen copy:
{slides.map((slide, i) => (
  <div key={`export-${slide.id}`}
    ref={el => { exportRefs.current[i] = el; }}
    style={{
      position:"absolute", left:"-9999px", top:0,
      width: cW, height: cH, opacity:0,
    }}>
    <slide.component cW={cW} cH={cH} />
  </div>
))}
```

---

## Export Functions

```typescript
import { toPng } from "html-to-image";

async function captureSlide(el: HTMLElement, w: number, h: number): Promise<string> {
  el.style.left = "0px";
  el.style.opacity = "1";
  el.style.zIndex = "-1";
  const opts = { width: w, height: h, pixelRatio: 1, cacheBust: true };
  await toPng(el, opts);              // warm-up call
  const dataUrl = await toPng(el, opts); // real call
  el.style.left = "-9999px";
  el.style.opacity = "";
  el.style.zIndex = "";
  return dataUrl;
}

async function exportAll() {
  const size = currentSizes[sizeIdx];
  for (let i = 0; i < slides.length; i++) {
    setExporting(`${i + 1}/${slides.length}`);
    const el = exportRefs.current[i];
    if (!el) continue;
    const dataUrl = await captureSlide(el, size.w, size.h);
    const a = document.createElement("a");
    a.href = dataUrl;
    // Filename: "01-hero-1080x1920.png" or "fg-power-1024x500.png"
    const prefix = device.startsWith("fg") ? "" : `${String(i+1).padStart(2,"0")}-`;
    a.download = `${prefix}${slides[i].id}-${size.w}x${size.h}.png`;
    a.click();
    await new Promise(r => setTimeout(r, 300));
  }
  setExporting(null);
}
```

---

## Preview Grid

```tsx
{/* Grid — 2 columns for phone, 1 column for FG */}
<div style={{
  display:"grid",
  gridTemplateColumns: device === "android" ? "repeat(2, 1fr)" : "1fr",
  gap:24, padding:24,
  maxWidth: device === "android" ? 800 : 700,
  margin:"0 auto",
}}>
  {slides.map((slide, i) => (
    <div key={slide.id} style={{ borderRadius:12, overflow:"hidden",
      boxShadow:"0 4px 24px rgba(0,0,0,0.35)",
      border:"1px solid rgba(139,92,246,0.15)" }}>
      <ScreenshotPreview cW={cW} cH={cH} exportRef={{ current: null }}>
        <slide.component cW={cW} cH={cH} />
      </ScreenshotPreview>
      <div style={{ padding:"8px 12px", background:"#111120",
        fontSize:11, color:"#9B8EC4", fontWeight:500 }}>
        {String(i+1).padStart(2,"0")} — {slide.id}
      </div>
    </div>
  ))}
</div>
```

---

## QA Checklist (Final)

### Visual
- [ ] No two adjacent slides have same background tone
- [ ] Slide 4 (Junk) has light background — contrast slide visible
- [ ] Slide 7 (Recovery Bin) has no phone frame — art fills center
- [ ] Slide 8 pills fit without overflow at 1080px canvas
- [ ] FG-A: rocket art has visible violet glow
- [ ] FG-B: 3 pills render centered, icon visible left/right

### Export
- [ ] Click "Export All" for Android Phone → downloads 8 PNGs, numbered 01–08
- [ ] Click "Export All" for FG Power → downloads `fg-power-1024x500.png`
- [ ] Click "Export All" for FG Trust → downloads `fg-trust-1024x500.png`
- [ ] No black/transparent boxes in exports (image preload working)
- [ ] Filenames sort correctly in Finder

### Technical
- [ ] `pnpm typecheck` — zero errors
- [ ] `overflowX: "hidden"` on outermost wrapper (no horizontal scroll)
- [ ] Export button never scrolls off toolbar
- [ ] Page hydrates without flicker (images preloaded before `ready=true`)

## Related Code Files

| File | Action |
|------|--------|
| `src/app/page.tsx` | **EDIT** — add toolbar, state, exportAll, grid render, offscreen twins |
