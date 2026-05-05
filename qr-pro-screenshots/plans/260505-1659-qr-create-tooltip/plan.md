---
title: QR Create Slide – Attractive Tooltip Overlay
description: Add floating feature pills + callout bubbles to the qr-create iPad slide (06-qr-create-1668x2388)
status: completed
priority: medium
effort: small (1-2h)
branch: feature/qr-create-tooltip
tags: [ipad, screenshot, tooltip, ui]
created: 2026-05-05T16:59:00+07:00
---

# Plan: QR Create Slide Tooltip

## Goal
Enhance slide `id="qr-create"` in `src/app/slides/ipad.tsx` with:
- **Floating Feature Pills** (left + right of iPad)
- **Callout Bubble** with arrow pointing at iPad screen area

## File to Modify
- `src/app/slides/ipad.tsx` — only the `qr-create` slide block (lines 156–173)

## Phases

| # | Phase | Status | Est. |
|---|-------|--------|------|
| 1 | Design pill & callout data structure | done | 20m |
| 2 | Integrate into qr-create slide | done | 30m |
| 3 | Visual QA in browser at 1668x2388 | done | 15m |

## Architecture Decision
- **No new component files** — inline JSX in `ipad.tsx` (slide is self-contained)
- Pills + bubble rendered **outside** `<IPad>` wrapper, positioned absolute relative to slide root div
- Positions expressed as `%` of `cW`/`cH` for proportional scaling

## Key Constraints
- Canvas: `1668 x 2388 px` (iPad Pro 11")
- `<IPad>` renders centered, bottom-anchored, width `ipadW(cW,cH)*100%` of cW
- All styling via inline `style={{}}` (no Tailwind, no CSS files)
- Static snapshot → no CSS animations (they freeze in screenshot export)
