# Phase 04 — Art Blending & Positioning Fix

## Problem
Art assets are 3D renders with **white backgrounds**. On dark slide backgrounds they look pasted-on.

## Solutions (3 Techniques Combined)

### Technique 1: CSS mix-blend-mode: multiply
```tsx
<img style={{ mixBlendMode: "multiply" }} />
```
- `multiply` blends white → transparent on dark bg
- Works perfectly for white-bg art on colored/dark backgrounds
- **Limitation**: doesn't work if art container has its own bg

### Technique 2: Radial gradient mask (fade edges)
```tsx
<div style={{
  maskImage: "radial-gradient(ellipse 80% 90% at 40% 60%, black 40%, transparent 80%)",
  WebkitMaskImage: "radial-gradient(ellipse 80% 90% at 40% 60%, black 40%, transparent 80%)",
}}>
```
- Fades art edges into transparency smoothly
- Eliminates hard white-box cutout appearance

### Technique 3: Slight hue-rotate + saturate
```tsx
filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.6)) saturate(1.15)"
```
- Enhances color vibrancy to match slide palette
- Strong shadow grounds art into the scene

## Art Container Structure
```tsx
{/* Art wrapper — blending layer */}
<div style={{
  position: "absolute", zIndex: 15,
  width: artW, height: artW,
  left: artLeft, bottom: artBottom,
  maskImage: "radial-gradient(ellipse 85% 90% at 40% 55%, black 35%, transparent 75%)",
  WebkitMaskImage: "radial-gradient(ellipse 85% 90% at 40% 55%, black 35%, transparent 75%)",
  pointerEvents: "none",
}}>
  <img src={img(art)} alt="" draggable={false} style={{
    width: "100%", height: "100%",
    objectFit: "contain",
    mixBlendMode: "multiply",
    filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.5)) saturate(1.2)",
  }} />
</div>
```

## Per-Art Positioning Adjustments

| Art | Width | Left | Bottom | Mask Focus |
|-----|-------|------|--------|------------|
| rocket | cW*0.38 | cW*0.0 | cH*0.05 | center |
| deepScan | cW*0.42 | -cW*0.02 | cH*0.06 | right-center |
| fileTypes | cW*0.40 | cW*0.01 | cH*0.04 | center |
| previewT | cW*0.45 | -cW*0.03 | cH*0.03 | center |
| junkT | cW*0.40 | cW*0.0 | cH*0.05 | center |
| recoveryBin | cW*0.35 | cW*0.02 | cH*0.06 | center |
| contactRestore | cW*0.38 | cW*0.0 | cH*0.05 | center |

## Todo
- [ ] Wrap art img in blending div
- [ ] Apply maskImage + WebkitMaskImage
- [ ] Apply mixBlendMode: "multiply" to img
- [ ] Test per-slide visual result
- [ ] Adjust mask focal point if art looks cut off
