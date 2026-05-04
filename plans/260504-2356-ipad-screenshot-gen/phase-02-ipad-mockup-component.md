# Phase 2 — iPad Mockup Component

## Context Links
- Phone component: `page.tsx` lines 49–62
- iPad mockup: `public/ipad-mockup.png` (to be copied)

## Overview
- **Status**: ⬜ planned
- **Priority**: high
- **Goal**: Create an `IPad` component analogous to the `Phone` component

## Architecture

New `IPad` component mirrors the `Phone` component:

```tsx
// iPad-specific constants (from Phase 1 measurements)
const IPAD_MK_W = 930;   // actual PNG width
const IPAD_MK_H = 1240;  // actual PNG height
const IPAD_SC_L  = (XX / IPAD_MK_W) * 100;
const IPAD_SC_T  = (XX / IPAD_MK_H) * 100;
const IPAD_SC_W  = (XX / IPAD_MK_W) * 100;
const IPAD_SC_H  = (XX / IPAD_MK_H) * 100;
const IPAD_SC_RX = (XX / actualScreenW) * 100;
const IPAD_SC_RY = (XX / actualScreenH) * 100;
const IPAD_MK_RATIO = IPAD_MK_W / IPAD_MK_H;

function IPad({ src, alt, style }: { src: string; alt: string; style?: React.CSSProperties }) {
  return (
    <div style={{ position: "relative", aspectRatio: `${IPAD_MK_W}/${IPAD_MK_H}`, ...style }}>
      <img src={img("/ipad-mockup.png")} alt="" style={{ display: "block", width: "100%", height: "100%" }} draggable={false} />
      <div style={{
        position: "absolute", zIndex: 10, overflow: "hidden",
        left: `${IPAD_SC_L}%`, top: `${IPAD_SC_T}%`,
        width: `${IPAD_SC_W}%`, height: `${IPAD_SC_H}%`,
        borderRadius: `${IPAD_SC_RX}% / ${IPAD_SC_RY}%`,
      }}>
        <img src={src} alt={alt} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} draggable={false} />
      </div>
    </div>
  );
}
```

## Width Helper for iPad

```tsx
// iPad has wider aspect ratio — adjust sizing helper
function ipadW(cW: number, cH: number, clamp = 0.78) {
  return Math.min(clamp, 0.65 * (cH / cW) * IPAD_MK_RATIO);
}
```

## Modularization Plan

`page.tsx` is 448 lines — adding iPad will push it over 600. Plan to split:
```
src/app/
├── page.tsx              (main page, ~120 lines)
├── components/
│   ├── Phone.tsx         (Phone component + constants)
│   ├── IPad.tsx          (IPad component + constants)
│   ├── Caption.tsx
│   ├── Bolt.tsx
│   └── ScreenshotPreview.tsx
├── slides/
│   ├── iphone-slides.tsx
│   └── ipad-slides.tsx
└── lib/
    └── constants.ts      (shared bg colors, glow, sizes)
```

## Todo

- [ ] Measure iPad mockup and fill in constants
- [ ] Create `src/app/components/IPad.tsx`
- [ ] Add `/ipad-mockup.png` to PATHS preloader
- [ ] Verify screen alignment visually in browser
