# Scout Report — Android Screenshot Generator

## Codebase State

**Project**: `android-store-screenshot-generator` (Next.js 15 + React 19)  
**Root**: `/Users/devj666/Documents/WorkPlace/Personal/app-store-screenshot/`

## File Status

| File/Dir | Status | Notes |
|----------|--------|-------|
| `src/app/` | **EMPTY** | No layout.tsx, no page.tsx — fresh build |
| `package.json` | ✅ Ready | `html-to-image@1.11.13`, next@15, react@19 |
| `public/app-icon.png` | ✅ Ready | 444KB — same as playstore.png |
| `public/art/*.png` | ✅ Ready | 13 art assets |
| `public/screenshots/android/phone/` | ✅ Ready | 11 real screenshots |
| `public/screenshots/android/phone/photos-enhanced.png` | ❌ MISSING | Must copy from brain cache |
| `public/screenshots/android/phone/contacts-enhanced.png` | ❌ MISSING | Must copy from brain cache |
| `next.config.ts` | ✅ Ready | No special config needed |
| `plans/` | **NEW** | This plan dir just created |

## Key Screenshots Available

```
home.png           — app home screen (dark)
deep-scan.png      — scanning in progress (dark)
scan-complete.png  — scan done (dark)
photos.png         — photo grid (actual, not ideal for marketing)
light-photos.png   — deep scan white bg (mistakenly named)
light-junk.png     — junk cleanup white bg ✅ good for contrast slide
light-scan-complete.png — scan done white bg
contacts.png       — deleted contacts EMPTY ❌ use contacts-enhanced instead
junk.png           — junk results dark
```

## Art Assets Available

```
art-rocket.png          → Slide 1 Hero
art-deep-scan.png       → Slide 2 Deep Scan
art-preview-selection.png → Slide 3 Photo Recovery
art-junk-v2.png         → Slide 4 Junk Cleanup (contrast)
art-file-types-v2.png   → Slide 5 File Types
art-contacts.png        → Slide 6 Contacts (floating art)
art-contact-restore.png → Slide 6 Contacts (alt art)
art-recovery-bin.png    → Slide 7 Recovery Bin
art-feature-recovery.png → FG-B Feature Graphic
art-junk-cleanup.png    → alt for junk slide
art-junk-t.png          → alt for junk slide
art-preview-t.png       → alt for preview slide
art-file-types.png      → alt for file types slide
```

## Risks

1. **`photos-enhanced.png` + `contacts-enhanced.png`** — must be copied before Phase 2 runs
2. **`light-photos.png`** is actually "Deep Scan white bg" — use for Slide 5 or Slide 3
3. Image preload may fail if any path has typo — verify all paths in `IMAGE_PATHS[]`
