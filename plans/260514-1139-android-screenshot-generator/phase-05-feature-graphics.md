# Phase 05 — Feature Graphic A & B (1024×500)

## Overview
- **Status**: ⬜ todo
- **Effort**: ~45 min
- **Goal**: Implement 2 Feature Graphic variants for Google Play Store header

## Context Links
- [plan.md](../plan.md)
- SKILL.md § Feature Graphic Component

## Canvas

```typescript
const FGW = 1024; const FGH = 500;
```

No device frame — pure graphic composition.

---

## Feature Graphic A — "Power" (`id: "fg-power"`)

**Concept**: Dark, bold — communicates power and trustworthiness  
**Tagline**: `"Recover Everything."`  
**Star badge**: `"★ #1 Data Recovery App"`  

### Layout (left → right)

```
[Left 40%]                          [Right 60%]
App Icon (80px rounded)             art-rocket.png
"File Recovery 2026" (bold)         floating with violet glow
"Recover Everything." (tagline)
[★ #1 Data Recovery App] pill
```

### Styles

```typescript
// BG
background: "linear-gradient(125deg, #0D0E1A 0%, #1C0B40 45%, #2D1B69 100%)"

// Violet glow behind rocket
position: absolute, right: "-5%", top: "50%", transform: "translateY(-50%)"
filter: "drop-shadow(0 0 60px rgba(139,92,246,0.6))"

// App icon
width: FGW * 0.09, borderRadius: FGW * 0.018,
boxShadow: "0 8px 32px rgba(0,0,0,0.4)"

// App name
fontSize: FGW * 0.052, fontWeight: 800, color: "#F8F4FF"

// Tagline
fontSize: FGW * 0.028, color: "rgba(248,244,255,0.75)", marginTop: FGH * 0.02

// Star badge pill
background: "rgba(139,92,246,0.2)"
border: "1px solid rgba(139,92,246,0.4)"
borderRadius: 100, padding: "FGH*0.03 FGW*0.025"
fontSize: FGW * 0.022, color: "#C4B5FD"
```

### Component Skeleton

```tsx
function FeatureGraphicA({ cW, cH }: { cW: number; cH: number }) {
  return (
    <div style={{
      width: "100%", height: "100%", position: "relative", overflow: "hidden",
      background: "linear-gradient(125deg, #0D0E1A 0%, #1C0B40 45%, #2D1B69 100%)",
      display: "flex", alignItems: "center",
    }}>
      {/* Ambient glow blob */}
      <div style={{ position:"absolute", right:"20%", top:"50%",
        transform:"translateY(-50%)", width:"50%", height:"150%",
        background:"radial-gradient(ellipse, rgba(139,92,246,0.25) 0%, transparent 70%)",
        filter:"blur(30px)" }} />

      {/* Left: icon + copy */}
      <div style={{ padding: `0 ${cW * 0.06}px`, zIndex: 1 }}>
        <div style={{ display:"flex", alignItems:"center", gap: cW * 0.025, marginBottom: cH * 0.06 }}>
          <img src={img("/app-icon.png")} alt="icon"
            style={{ width: cW * 0.09, borderRadius: cW * 0.018 }} draggable={false} />
          <div>
            <div style={{ fontSize: cW * 0.052, fontWeight: 800, color: "#F8F4FF",
              lineHeight: 1.1 }}>File Recovery 2026</div>
            <div style={{ fontSize: cW * 0.026, color: "rgba(248,244,255,0.65)",
              marginTop: cH * 0.015 }}>Recover Everything.</div>
          </div>
        </div>
        {/* Badge */}
        <div style={{ display:"inline-flex", alignItems:"center", gap: 6,
          background:"rgba(139,92,246,0.2)", border:"1px solid rgba(139,92,246,0.35)",
          borderRadius: 100, padding: `${cH*0.03}px ${cW*0.025}px`,
          fontSize: cW * 0.022, color: "#C4B5FD" }}>
          ★ #1 Data Recovery App
        </div>
      </div>

      {/* Right: art-rocket */}
      <img src={img("/art/art-rocket.png")} alt=""
        style={{ position:"absolute", right:"-4%", top:"50%",
          width:"48%", transform:"translateY(-52%)",
          filter:"drop-shadow(0 0 50px rgba(139,92,246,0.5))",
          objectFit:"contain" }} draggable={false} />
    </div>
  );
}
```

---

## Feature Graphic B — "Trust" (`id: "fg-trust"`)

**Concept**: Editorial premium — focuses on the emotional promise  
**Tagline**: `"Your data. Rescued."`  
**Feature pills**: 3 horizontal — `🔍 Deep Scan`, `📷 Photo Recovery`, `🧹 Junk Clean`  

### Layout (centered)

```
[BG: radial dark-purple → black]
        "File Recovery 2026"    (centered, large)
        "Your data. Rescued."   (centered, muted)
   [🔍 Deep Scan] [📷 Photo Recovery] [🧹 Junk Clean]  (3 pills row)
   [app-icon left absolute]  [art-feature-recovery right absolute]
```

### Styles

```typescript
// BG
background: "radial-gradient(ellipse at 50% 30%, #2D1260 0%, #130825 50%, #0D0E1A 100%)"

// App name
fontSize: FGW * 0.072, fontWeight: 800, textAlign: "center", color: "#F8F4FF"

// Tagline  
fontSize: FGW * 0.034, color: "rgba(248,244,255,0.65)", textAlign: "center"

// Pills row: display flex, gap: FGW*0.02, justifyContent: center
// Same pill style as slides but slightly smaller fontSize: FGW * 0.024
```

---

## Slide Registry for FG

```typescript
const FG_SLIDE_A: SlideDef = { id: "fg-power",  component: ({ cW, cH }) => <FeatureGraphicA cW={cW} cH={cH} /> };
const FG_SLIDE_B: SlideDef = { id: "fg-trust",  component: ({ cW, cH }) => <FeatureGraphicB cW={cW} cH={cH} /> };
const FG_SLIDES = [FG_SLIDE_A, FG_SLIDE_B];
```

## Related Code Files

| File | Action |
|------|--------|
| `src/app/page.tsx` | **EDIT** — add `FeatureGraphicA`, `FeatureGraphicB`, `FG_SLIDES` |

## Implementation Steps

1. Add `FGW = 1024, FGH = 500` constants (already in Phase 2)
2. Implement `FeatureGraphicA` component with left-right split layout
3. Implement `FeatureGraphicB` component with centered editorial layout
4. Define `FG_SLIDES = [FG_SLIDE_A, FG_SLIDE_B]`
5. Wire into device dispatch: `if (device === "fg-a") return { cW: FGW, cH: FGH, slides: [FG_SLIDE_A] }`
6. Add toolbar tabs: "FG Power" and "FG Trust"

## Success Criteria
- [ ] FG-A: Dark gradient bg, icon+name+tagline+badge left, rocket art right
- [ ] FG-B: Radial purple bg, centered app name + tagline, 3 pills row
- [ ] Both render at 1024×500 aspect ratio
- [ ] Export filename pattern: `fg-power-1024x500.png`, `fg-trust-1024x500.png`
