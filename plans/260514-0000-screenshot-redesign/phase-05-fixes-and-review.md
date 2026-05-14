# Phase 05 — Bug Fixes & Slide 03 Fix

## Fix 1: Slide 03 Wrong Screenshot
**Current:** `screenshot={SS.home}` — shows home screen
**Fix:** `screenshot={SS.scanComplete}` — shows scan results which features all file types

```tsx
// In ANDROID_SLIDES, slide id "03-all-file-types"
screenshot={SS.scanComplete}  // was SS.home
```

## Fix 2: Slide 03 Headline Too Long (3 lines)
Current headline spans 3 lines which is too tall:
```tsx
headline={<>Recover<br /><A color={p.theme.accent}>All File</A><br />Types</>}
```
**Fix:** Compact to 2 lines:
```tsx
headline={<>Recover<br /><A color={p.theme.accent}>All Formats</A></>}
```

## Fix 3: FloatingCard z-index vs overflow:hidden
PhoneSlide root has `overflow: hidden`. FloatingCards need to be **outside** the phone div but still positioned relative to slide.

Current phone structure:
```tsx
<Phone src={screenshot} style={{ position:"absolute", zIndex:10, ... }} />
```

FloatingCard must be:
```tsx
<FloatingCard ... style={{ position:"absolute", zIndex:25, ... }} />
// Sibling of Phone, not child → respects overflow:hidden of slide root
```

> ⚠️ Cards CANNOT overflow the slide root (1080×1920). Positions must stay within bounds.

## Fix 4: Export reliability for mix-blend-mode
`html-to-image` may not render `mix-blend-mode: multiply` correctly in all browsers.

**Fallback strategy:** If multiply looks wrong on export, use:
```tsx
filter: "brightness(0.85) contrast(1.1)"
```
instead of mixBlendMode — less elegant but export-safe.

## Todo
- [ ] Fix Slide 03 screenshot to scanComplete
- [ ] Fix Slide 03 headline to 2 lines
- [ ] Verify FloatingCard siblings are outside Phone component
- [ ] Test export with mix-blend-mode (check png output)
- [ ] Fallback if blend mode breaks export

# Phase 06 — Review & Screenshot

## Steps
1. Run dev server: `npm run dev` (port 3001)
2. Open browser at http://localhost:3001
3. Screenshot all 7 slides at preview scale
4. Export all at 1080×1920 and verify
5. Check each slide for:
   - No text/art overlap
   - Art blends naturally
   - Floating cards visible and positioned well
   - Phone fills right side well
   - Chip badge readable

## Success Criteria
- [ ] All 7 slides visually balanced
- [ ] Art integrates naturally (no white box)
- [ ] At least 1 floating card per slide
- [ ] Export produces correct 1080×1920 PNG
- [ ] Slide 03 shows correct screenshot
