---
title: "File Recovery 2026 — Android Play Store Screenshot Generator"
description: "Build a Next.js screenshot generator producing 8 Android Phone slides + 2 Feature Graphic variants (1024×500) for File Recovery 2026 app listing"
status: "complete"
priority: high
effort: medium
branch: main
tags: [next.js, android, play-store, screenshot-generator, html-to-image]
created: "2026-05-14T11:39:00+07:00"
---

# File Recovery 2026 — Android Screenshot Generator

## Phases

| # | Phase | Status | Files |
|---|-------|--------|-------|
| 1 | Foundation — Layout & Font | ✅ done | `layout.tsx`, `globals.css` |
| 2 | Core Engine — Constants, Components, Preload | ✅ done | `page.tsx` (shell) |
| 3 | Android Phone Slides 1–4 | ✅ done | `page.tsx` |
| 4 | Android Phone Slides 5–8 | ✅ done | `page.tsx` |
| 5 | Feature Graphic A & B | ✅ done | `page.tsx` |
| 6 | Toolbar, Export & QA | ✅ done | `page.tsx` |

## Key Dependencies

- Next.js 15 (App Router) — **already scaffolded**
- `html-to-image@1.11.13` — **already installed**
- `public/screenshots/android/phone/*.png` — **already placed**
- `public/art/*.png` — **already placed** (13 art assets)
- `public/app-icon.png` — app icon (playstore.png → app-icon.png)
- `photos_recovery_enhanced` + `contacts_recovery_enhanced` — **generated, need to copy to public/**

## Asset Checklist

- [x] Copy `photos_recovery_enhanced.png` → `public/screenshots/android/phone/photos-enhanced.png`
- [x] Copy `contacts_recovery_enhanced.png` → `public/screenshots/android/phone/contacts-enhanced.png`

## Open Questions

- None — all assets confirmed, design direction locked
