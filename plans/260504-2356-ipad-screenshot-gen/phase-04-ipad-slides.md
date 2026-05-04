# Phase 4 — iPad Slides Composition

## Context Links
- iPhone slides: `page.tsx` `makeSlides()` lines 96–309
- `SlideProps` type: `{ cW: number; cH: number }`

## Overview
- **Status**: ⬜ planned
- **Priority**: high
- **Goal**: Create `makeIPadSlides()` with iPad mockup component and iPad-specific screenshot paths

## Approach

iPad slides reuse the **same 10 slide compositions** (same text, same backgrounds, same Bolt decorations) but:
- Replace `<Phone>` with `<IPad>` component
- Point screenshot `src` to `/screenshots/en/ipad/*.png` (tablet layout screenshots)
- Adjust `ipadW()` helper for wider tablet aspect ratio
- Caption font sizes scale with `cW` — will auto-adapt

## Slide Differences for iPad

| Aspect | iPhone | iPad |
|--------|--------|------|
| Mockup component | `<Phone>` | `<IPad>` |
| Width helper | `phoneW(cW, cH)` | `ipadW(cW, cH)` |
| Screenshot path | `/screenshots/en/home.png` | `/screenshots/en/ipad/home.png` |
| Screen ratio | ~9:19.5 | ~3:4 |
| Caption position | top 7% | top 7% (same) |
| Phone position | bottom center | bottom center (same) |

## iPad Screenshot Paths

```typescript
const IPAD_PATHS = [
  "/ipad-mockup.png", "/app-icon.png",
  "/screenshots/en/ipad/home.png",
  "/screenshots/en/ipad/scanner.png",
  "/screenshots/en/ipad/history.png",
  "/screenshots/en/ipad/qr-create.png",
  "/screenshots/en/ipad/wifi.png",
  "/screenshots/en/ipad/barcode.png",
  "/screenshots/en/ipad/web.png",
  "/screenshots/en/ipad/scan-result.png",
];
```

## makeIPadSlides() Implementation Pattern

```tsx
function makeIPadSlides(): SlideDef[] {
  return [
    {
      id: "hero",
      component: ({ cW, cH }) => {
        const fw = ipadW(cW, cH) * 100;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_DARK, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.22) }} />
            <Bolt size={cW * 0.45} style={{ position: "absolute", top: "4%", right: "-8%", opacity: 0.9 }} />
            <Caption cW={cW} label="QR Pro · Scanner" headline={<>Scan<br />Anything.<br />Instantly.</>} />
            <IPad src={img("/screenshots/en/ipad/scanner.png")} alt="Scanner" style={{
              position: "absolute", bottom: 0, left: "50%",
              width: `${fw}%`, transform: "translateX(-50%)",
            }} />
          </div>
        );
      },
    },
    // ... same pattern for remaining 9 slides
  ];
}
```

## Slide Generation Logic in Page

```tsx
const slides = deviceMode === "iphone" ? makeSlides() : makeIPadSlides();
const [W, H] = deviceMode === "iphone" 
  ? [size.w, size.h] 
  : [size.w, size.h];  // iPad sizes from IPAD_SIZES
```

## Fallback: Missing iPad Screenshots

If iPad screenshots not yet available, fall back to iPhone screenshots with a visible warning badge on preview cards.

## Todo

- [ ] Create `makeIPadSlides()` with all 10 slides
- [ ] Use `<IPad>` component and `ipadW()` helper
- [ ] Point to `/screenshots/en/ipad/` paths
- [ ] Add fallback to iPhone screenshots if ipad/ folder missing
- [ ] Test preview rendering at iPad canvas dimensions
