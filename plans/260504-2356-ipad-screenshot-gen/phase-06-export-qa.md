# Phase 6 — Export & QA

## Overview
- **Status**: ⬜ planned
- **Priority**: medium
- **Goal**: Verify export works at iPad dimensions, filenames are correct, quality is acceptable

## Export Logic Changes

Current export filename: `${i+1}-${slide.id}-${size.w}x${size.h}.png`

Updated filename: `${i+1}-${slide.id}-${size.w}x${size.h}-${deviceMode}.png`

Example outputs:
- `01-hero-1668x2388-ipad.png`
- `01-hero-1320x2868-iphone.png`

## App Store Requirements Checklist

### iPhone
- [ ] 6.9" — 1320×2868
- [ ] 6.5" — 1284×2778 (optional, covered by 6.9")
- [ ] 6.3" — 1206×2622 (optional)

### iPad
- [ ] iPad Pro 11" — 1668×2388 ✅ (primary target)
- [ ] iPad Pro 13" — 2048×2732 (optional)

## QA Checklist

- [ ] iPad mockup aligns with screenshot — no overflow, no white bars
- [ ] Caption text readable at 1668×2388
- [ ] Bolt decorations not clipped oddly at wider aspect ratio
- [ ] All 10 slides render without errors
- [ ] Export downloads correct dimensions (verify with `identify` or Preview)
- [ ] Filename includes `ipad` suffix
- [ ] Toggle switching resets size dropdown
- [ ] Both device modes can export simultaneously (separate button runs)

## Performance Notes

- iPad canvases are larger (1668×2388 vs 1320×2868) — slightly slower export
- `html-to-image` double-render trick already in place — no change needed
- pixelRatio: 1 keeps file size manageable

## Todo

- [ ] Update export filename logic
- [ ] Run full export test for both iPhone and iPad
- [ ] Verify exported PNG dimensions with `identify`
- [ ] Check App Store Connect accepts the exported files
