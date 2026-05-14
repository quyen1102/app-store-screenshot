# Phase 02 — Core Engine: Constants, Components & Image Preload

## Overview
- **Status**: ⬜ todo
- **Effort**: ~45 min
- **Goal**: Build the engine layer inside `page.tsx` — canvas constants, device frame components, Caption component, image preload system

## Context Links
- [plan.md](../plan.md)
- [SKILL.md](../../skills/app-store-screenshots/SKILL.md) — Step 5 Architecture section

## Requirements

### Canvas Constants (top of file)

```typescript
// Android Phone
const AW = 1080; const AH = 1920;
// Feature Graphic
const FGW = 1024; const FGH = 500;
// Frame ratios
const MK_RATIO = 9 / 19.5; // AndroidPhone aspect
```

### Design Tokens

```typescript
const THEME = {
  bg:      "#0D0E1A",
  bgEnd:   "#1C0F35",
  accent:  "#8B5CF6",
  glow:    "rgba(139,92,246,0.18)",
  fg:      "#F8F4FF",
  muted:   "#9B8EC4",
  green:   "#22C55E",
  contrastBg: "#F0EDF9",  // for contrast slide
};
```

### Device Frame Components

1. **`AndroidPhone`** — CSS-only, aspect `9/19.5`
   - Dark gradient body `#2a2a2e → #18181b`
   - Punch-hole camera circle (top center, 3% wide)
   - Screen area: left 3.5%, top 2%, width 93%, height 96%
   - Border-radius `8% / 4%`
   - Box shadow: `inset 0 0 0 1px rgba(255,255,255,0.08), 0 8px 40px rgba(0,0,0,0.55)`

2. **`Caption`** component — label + headline, scales from `cW`
   ```tsx
   function Caption({ cW, label, headline }: { cW: number; label: string; headline: React.ReactNode }) {
     return (
       <div>
         <div style={{ fontSize: cW * 0.028, fontWeight: 600, letterSpacing: "0.15em",
           textTransform: "uppercase", color: THEME.muted, marginBottom: cW * 0.012 }}>
           {label}
         </div>
         <div style={{ fontSize: cW * 0.095, fontWeight: 700, color: THEME.fg,
           lineHeight: 1.02 }}>
           {headline}
         </div>
       </div>
     );
   }
   ```

### Image Preload System

```typescript
const IMAGE_PATHS = [
  "/app-icon.png",
  "/screenshots/android/phone/home.png",
  "/screenshots/android/phone/deep-scan.png",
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
  "/art/art-junk-cleanup.png",
  "/art/art-file-types-v2.png",
  "/art/art-contacts.png",
  "/art/art-contact-restore.png",
  "/art/art-recovery-bin.png",
  "/art/art-feature-recovery.png",
];

const imageCache: Record<string, string> = {};

async function preloadAllImages() {
  await Promise.all(IMAGE_PATHS.map(async (path) => {
    const resp = await fetch(path);
    const blob = await resp.blob();
    const dataUrl = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.readAsDataURL(blob);
    });
    imageCache[path] = dataUrl;
  }));
}

function img(path: string): string {
  return imageCache[path] || path;
}
```

### ScreenshotPreview Component (ResizeObserver scaling)

```tsx
function ScreenshotPreview({ cW, cH, children, exportRef }: {
  cW: number; cH: number; children: React.ReactNode;
  exportRef: React.RefObject<HTMLDivElement>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const obs = new ResizeObserver(([entry]) => {
      const { width } = entry.contentRect;
      setScale(width / cW);
    });
    if (containerRef.current) obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, [cW]);

  return (
    <div ref={containerRef} style={{ width: "100%", aspectRatio: `${cW}/${cH}`, position: "relative", overflow: "hidden" }}>
      <div ref={exportRef} style={{
        width: cW, height: cH, transformOrigin: "top left",
        transform: `scale(${scale})`,
      }}>
        {children}
      </div>
    </div>
  );
}
```

## Related Code Files

| File | Action |
|------|--------|
| `src/app/page.tsx` | **EDIT** — add all engine code above component |
| `public/screenshots/android/phone/photos-enhanced.png` | **COPY** from generated artifact |
| `public/screenshots/android/phone/contacts-enhanced.png` | **COPY** from generated artifact |

## Asset Copy Steps

```bash
# Copy generated enhanced screenshots
cp ~/.gemini/antigravity/brain/4ef7b845-e57c-4267-a69a-5e5be01e15cd/photos_recovery_enhanced_*.png \
   public/screenshots/android/phone/photos-enhanced.png
cp ~/.gemini/antigravity/brain/4ef7b845-e57c-4267-a69a-5e5be01e15cd/contacts_recovery_enhanced_*.png \
   public/screenshots/android/phone/contacts-enhanced.png
```

## Success Criteria
- [ ] `AndroidPhone` renders a black phone frame with visible screen area
- [ ] `Caption` renders label + headline at correct proportional sizes
- [ ] `preloadAllImages()` resolves without 404 errors
- [ ] `ScreenshotPreview` scales correctly in grid (fills card width)
