---
title: App Store Screenshot UI Redesign
description: Redesign screenshot generator for professional-grade aesthetics — harmonized art assets, floating UI elements, and balanced layout
status: ready
priority: high
effort: medium
branch: nf-01-qr-code-scanner
tags: [ui, design, screenshot, next.js]
created: 2026-05-14T00:00:00+07:00
---

# Screenshot UI Redesign Plan

## Problem Summary
1. **Art không hòa hợp** — art có nền trắng trông lạc lõng trên nền tối
2. **Thiếu depth** — không có "floating" UI elements nổi ra ngoài phone frame
3. **Slide 03 sai screenshot** — dùng `home.png` không phù hợp cho "All File Types"
4. **Layout mất cân bằng** — art và phone chồng lấn nhau

## Design Direction
- Phone chiếm ~55% chiều ngang, anchored bottom-right
- Text zone: top-left, tối đa 45% chiều ngang
- Art: bottom-left, blended via CSS gradient mask + drop-shadow
- **Floating cards**: 2-3 mini UI cards "nổi" ra ngoài phone frame
- Art dùng `mix-blend-mode: multiply` + dark overlay để hòa nền

## Phases

| Phase | Task | File | Status |
|-------|------|------|--------|
| 01 | Scout & audit assets | — | ✅ done |
| 02 | Redesign PhoneSlide layout | `page.tsx` | 🔲 todo |
| 03 | Add FloatingCard component | `page.tsx` | 🔲 todo |
| 04 | Fix art blending & positioning | `page.tsx` | 🔲 todo |
| 05 | Fix Slide 03 screenshot | `page.tsx` | 🔲 todo |
| 06 | Review & screenshot all slides | browser | 🔲 todo |

## Key Files
- `src/app/page.tsx` — main file, all logic
- `public/art/*.png` — art assets (white-bg 3D renders)
- `public/screenshots/android/phone/*.png` — real app screenshots

## Unresolved Questions
- None — all assets confirmed present
