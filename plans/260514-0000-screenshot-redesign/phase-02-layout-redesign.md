# Phase 02 — Redesign PhoneSlide Layout

## Context
- File: `src/app/page.tsx`
- Component: `PhoneSlide`

## Problem
Current layout has art và phone overlapping, art white-bg clashes with dark gradient.

## New Layout Architecture

```
┌─────────────────────────────────────┐ 1080×1920
│  [icon] Files Recovery              │ ← top label row (y=5%)
│                                     │
│  BIG                                │
│  HEADLINE                           │ ← text block (y=15-42%)
│  Sub text here                      │
│  [Chip badge]                       │
│                                     │
│               ┌─────────┐          │
│               │ PHONE   │          │ ← phone (right, y=8% to bottom)
│  [ART]        │ MOCKUP  │          │ ← art bottom-left, z < phone
│               │         │          │
│          ┌────┤         │          │ ← FloatingCard #1 (z > phone)
│          │card│         │          │
│          └────┤         │          │
│               └─────────┘          │
└─────────────────────────────────────┘
```

## Implementation Steps

### 1. Fix phone dimensions
```tsx
const phoneW = cW * 0.54;        // slightly larger
const phoneRight = -cW * 0.02;  // bleed slightly off right edge
const phoneTop = cH * 0.08;     // start near top, not anchored bottom
```

### 2. Fix art blending
```tsx
// Add gradient mask on art container to fade white bg into slide bg
<div style={{
  maskImage: "radial-gradient(ellipse 85% 85% at 50% 60%, black 50%, transparent 100%)",
  WebkitMaskImage: "...",
}}>
  <img src={art} style={{ mixBlendMode: "multiply" }} />
</div>
```
> `mix-blend-mode: multiply` darkens white bg, making art blend into any dark surface.

### 3. Fix text/art zone separation
- Art: `left: cW*0.01, bottom: cH*0.04, width: cW*0.38`
- Text: `left: cW*0.06, top: cH*0.14`
- Ensure art bottom stays below text bottom (no overlap)

## Todo
- [ ] Adjust phoneW, phoneRight, phoneTop values
- [ ] Add art blending container with maskImage + mixBlendMode
- [ ] Verify no text/art overlap at 1080×1920

## Success Criteria
- Phone visible from top to bottom of slide (tall presence)
- Art occupies bottom-left quadrant only
- Text block clean with no overlap
