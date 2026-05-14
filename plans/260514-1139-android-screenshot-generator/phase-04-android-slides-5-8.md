# Phase 04 — Android Phone Slides 5–8

## Overview
- **Status**: ⬜ todo
- **Effort**: ~50 min
- **Goal**: Implement slides 5–8, completing the full 8-slide narrative arc

## Context Links
- [plan.md](../plan.md)
- [phase-03](./phase-03-android-slides-1-4.md)

## Slide Specifications

### Slide 5 — File Types (`id: "file-types"`)

**Headline**: `Photos. Videos.` / `Docs. All of it.`  
**Label**: `ALL FILE TYPES`  
**Art**: `art-file-types-v2.png` — right side floating, 52% wide, translateY(-5%)  
**Phone**: `light-photos.png` — left-offset (`left: "-4%"`), 72% wide  
**BG**: `linear-gradient(160deg, #0D0E1A 0%, #0E1A20 100%)` (teal tint)  
**Layout**: Phone left, art right — asymmetric composition  

```
[Phone left offset]    [Art file-types right floating]
[Caption top-center or top-left]
```

---

### Slide 6 — Contacts Recovery (`id: "contacts"`)

**Headline**: `Lost a contact?` / `It's still there.`  
**Label**: `CONTACT RESTORE`  
**Phone**: `contacts-enhanced.png` — centered bottom, 82% wide  
**Art**: `art-contacts.png` — top-left, 45% wide, floating with opacity 0.85  
**BG**: `linear-gradient(145deg, #0D0E1A 0%, #0D1A35 100%)` (blue tint)  
**Glow**: Purple glow `rgba(139,92,246,0.15)` ellipse behind phone  

> Uses `contacts-enhanced.png` — the AI-generated contacts list with colored avatars and card elevation

---

### Slide 7 — Recovery Bin — NO-DEVICE SLIDE (`id: "recovery-bin"`)

**Headline**: `Nothing is` / `truly deleted.`  
**Label**: `RECOVERY BIN`  
**Art**: `art-recovery-bin.png` — **large center**, 75% wide, centered  
**BG**: `linear-gradient(180deg, #080910 0%, #12082A 100%)` (darkest slide)  
**Caption**: Below art, centered (`text-align: center`)  
**No phone**: Pure graphic composition — art + text only  

```
[BG: very dark, almost black-purple]
        [art-recovery-bin — large centered]
    "Nothing is        <- centered headline
     truly deleted."
```

> Most dramatic slide — no device frame. The art IS the message.

---

### Slide 8 — More Features (`id: "more-features"`)

**Headline**: `And so much more.`  
**Label**: `FILE RECOVERY 2026`  
**App icon**: `app-icon.png` — top center, ~14% wide, rounded-xl  
**Pills**: 6 feature pills in 2 rows of 3:
  - Row 1: `🔍 Deep Scan`, `📷 Photo Recovery`, `🧹 Junk Clean`
  - Row 2: `👤 Contact Restore`, `👁 File Preview`, `🗑 Recovery Bin`
**BG**: `#0D0E1A` (flat dark — no gradient, intentional simplicity)  
**Pill style**: `background: rgba(139,92,246,0.15); border: 1px solid rgba(139,92,246,0.3); borderRadius: 100px; padding: "cW*0.012 cW*0.03"; color: THEME.fg`  

```tsx
const FEATURE_PILLS = [
  { icon: "🔍", label: "Deep Scan" },
  { icon: "📷", label: "Photo Recovery" },
  { icon: "🧹", label: "Junk Clean" },
  { icon: "👤", label: "Contact Restore" },
  { icon: "👁", label: "File Preview" },
  { icon: "🗑", label: "Recovery Bin" },
];
```

## Related Code Files

| File | Action |
|------|--------|
| `src/app/page.tsx` | **EDIT** — add `makeSlide5()` through `makeSlide8()` |

## Implementation Steps

1. Implement `makeSlide5()` (File Types) — teal tint bg, phone left, art right
2. Implement `makeSlide6()` (Contacts) — uses `contacts-enhanced.png`, blue tint bg
3. Implement `makeSlide7()` (Recovery Bin) — no-device slide, art large center, darkest bg
4. Implement `makeSlide8()` (More Features) — app icon + headline + 6 pills in 2×3 grid
5. Complete `ANDROID_SLIDES` array with all 8 slides
6. Verify full 8-slide preview grid — check visual variety:
   - Slides alternate dark/navy/light/dark/teal/blue/black/flat
   - No 2 adjacent slides have same bg tone

## Success Criteria
- [ ] Slide 5: Teal tint, phone left, art right — asymmetric layout
- [ ] Slide 6: `contacts-enhanced.png` shows full contacts list in phone frame
- [ ] Slide 7: No phone frame — art fills center, very dark bg
- [ ] Slide 8: 6 pills render in 2 rows, icon + label visible, correct sizing
- [ ] All 8 slides visible in preview grid
- [ ] No two adjacent slides have same background tone (visual rhythm check)
