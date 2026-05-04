# Phase 1 — Research & Constants

## Context Links
- Mockup: `assets/iPad Pro - 11_.png`
- Source: `qr-pro-screenshots/src/app/page.tsx`
- iPad App Store requirements: https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications

## Overview
- **Status**: ⬜ planned
- **Priority**: high
- **Goal**: Determine iPad Pro canvas dimensions, mockup screen offsets, and App Store size requirements

## iPad Pro 11" App Store Size Requirements

| Size | Resolution | Use |
|------|-----------|-----|
| iPad Pro 11" | 1668 × 2388 | Required for 11" iPad |
| iPad Pro 13" | 2048 × 2732 | Optional (covers 12.9") |

## Mockup Analysis

The iPad Pro 11" mockup PNG (`assets/iPad Pro - 11_.png`) needs to be measured for:
- Mockup total WxH (pixel dimensions of the PNG)
- Screen area offsets: `left`, `top`, `width`, `height` in pixels
- Corner radius of screen area

**Estimated from visual inspection** (need to verify with ImageMagick):
```
Mockup: ~930 × 1240 px (need actual dims)
Screen area: approximately 8% inset on all sides
```

## Constants to Define

```typescript
// iPad Pro 11" — App Store canvas
const IPAD_W = 1668; const IPAD_H = 2388;

// iPad mockup dimensions (from actual PNG measurement)
const IPAD_MK_W = ???; const IPAD_MK_H = ???;

// Screen offsets within mockup (measure from PNG)
const IPAD_SC_L = ???;   // left offset %
const IPAD_SC_T = ???;   // top offset %
const IPAD_SC_W = ???;   // width %
const IPAD_SC_H = ???;   // height %
const IPAD_SC_RX = ???;  // border-radius x %
const IPAD_SC_RY = ???;  // border-radius y %
```

## Implementation Steps

1. Run `identify assets/"iPad Pro - 11_.png"` (ImageMagick) to get exact PNG dimensions
2. Visually inspect mockup to estimate screen bezel sizes
3. Cross-reference with known iPad Pro 11" bezel spec (~8mm bezels)
4. Define all constants in `page.tsx` (or extracted `constants.ts`)

## Todo

- [ ] Measure iPad mockup PNG dimensions
- [ ] Calculate screen area offsets
- [ ] Define iPad_SIZES array (11" only, or also 13")
- [ ] Copy iPad mockup to `public/ipad-mockup.png`
