# Phase 03 — Android Phone Slides 1–4

## Overview
- **Status**: ⬜ todo
- **Effort**: ~60 min
- **Goal**: Implement the first 4 Android Phone slides using `makeSlideN` factory pattern

## Context Links
- [plan.md](../plan.md)
- [phase-02](./phase-02-core-engine-constants-components.md)

## Slide Specifications

### Slide 1 — Hero (`id: "hero"`)

**Headline**: `Your files` / `come back.`  
**Label**: `FILE RECOVERY 2026`  
**Art**: `art-rocket.png` — top-right, ~55% wide, translateY(-10%)  
**Phone**: `home.png` — centered bottom, 84% wide, translateY(13%)  
**BG**: `linear-gradient(145deg, #0D0E1A 0%, #1C0F35 100%)`  
**Glow**: Radial purple glow behind phone `rgba(139,92,246,0.22)` ellipse  

```tsx
function makeSlide1(): SlideDef {
  return {
    id: "hero",
    component: ({ cW, cH }) => (
      <div style={{ width:"100%", height:"100%", position:"relative",
        background: "linear-gradient(145deg, #0D0E1A 0%, #1C0F35 100%)", overflow:"hidden" }}>
        {/* Purple glow blob behind device */}
        <div style={{ position:"absolute", left:"10%", top:"35%",
          width:"80%", height:"55%",
          background:"radial-gradient(ellipse, rgba(139,92,246,0.2) 0%, transparent 70%)",
          borderRadius:"50%", filter:"blur(40px)" }} />
        {/* Art rocket — top right */}
        <img src={img("/art/art-rocket.png")} alt=""
          style={{ position:"absolute", top:"-3%", right:"-8%", width:"58%",
            objectFit:"contain" }} draggable={false} />
        {/* Caption — top left */}
        <div style={{ position:"absolute", top:"8%", left:"7%" }}>
          <Caption cW={cW} label="File Recovery 2026"
            headline={<>"Your files<br />come back."</>} />
        </div>
        {/* Phone — centered bottom */}
        <AndroidPhone src={img("/screenshots/android/phone/home.png")} alt="Home"
          style={{ position:"absolute", bottom:0, left:"50%",
            width:"84%", transform:"translateX(-50%) translateY(13%)" }} />
      </div>
    ),
  };
}
```

---

### Slide 2 — Deep Scan (`id: "deep-scan"`)

**Headline**: `Every corner.` / `Every file.`  
**Label**: `DEEP SCAN`  
**Art**: `art-deep-scan.png` — top center, 70% wide, translateY(-5%)  
**Phone**: `scan-complete.png` — right offset, 72% wide, translateY(8%)  
**BG**: `linear-gradient(160deg, #0D0E1A 0%, #0F1B35 100%)` (navy tint)  
**Variation**: Phone slightly to right (`right: "-6%"`)  

---

### Slide 3 — Photo Recovery (`id: "photo-recovery"`)

**Headline**: `See it before` / `you recover it.`  
**Label**: `PHOTO RECOVERY`  
**Phone**: `photos-enhanced.png` — centered bottom, 84% wide  
**Art**: `art-preview-selection.png` — top-left floating, 40% wide, opacity 0.9  
**BG**: `linear-gradient(135deg, #0D0E1A 0%, #1A0F30 100%)`  
**Glow**: Green glow hint `rgba(34,197,94,0.12)` at bottom  

> Uses `photos-enhanced.png` — the AI-generated gallery mockup with floating 3D photos

---

### Slide 4 — Junk Cleanup — CONTRAST SLIDE (`id: "junk-cleanup"`)

**Headline**: `Clear the clutter.` / `Keep the space.`  
**Label**: `JUNK CLEANUP`  
**Art**: `art-junk-v2.png` — top center, 65% wide  
**Phone**: `light-junk.png` — centered bottom, 80% wide, translateY(10%)  
**BG**: `linear-gradient(180deg, #F0EDF9 0%, #E8E2F8 100%)` ← **LIGHT BG**  
**Caption color**: `#1A0D3E` (dark text on light bg)  

> Intentional contrast slide — breaks visual monotony, signals "cleaning" with light/fresh feel

## Slide Type Definitions

```typescript
type SlideProps = { cW: number; cH: number };
type SlideDef   = { id: string; component: (p: SlideProps) => JSX.Element };
```

## Related Code Files

| File | Action |
|------|--------|
| `src/app/page.tsx` | **EDIT** — add `makeSlide1()` through `makeSlide4()` functions |

## Implementation Steps

1. Define `type SlideProps` and `type SlideDef` after components
2. Implement `makeSlide1()` (Hero) — full implementation as shown above
3. Implement `makeSlide2()` (Deep Scan) — navy gradient, art top, phone offset-right
4. Implement `makeSlide3()` (Photo Recovery) — uses `photos-enhanced.png`
5. Implement `makeSlide4()` (Junk Cleanup) — light bg contrast slide, dark text
6. Build `ANDROID_SLIDES` array: `[makeSlide1(), makeSlide2(), makeSlide3(), makeSlide4(), ...]`
7. Render first 4 slides in a 2-column preview grid to verify layouts

## Success Criteria
- [ ] Slide 1 Hero: rocket art visible top-right, phone centered bottom, purple glow
- [ ] Slide 2: navy tint BG, phone offset to right
- [ ] Slide 3: `photos-enhanced.png` shows beautiful gallery in phone frame
- [ ] Slide 4: Light background, dark text — visually contrasts with slides 1-3
- [ ] No layout overflow or clipped elements
