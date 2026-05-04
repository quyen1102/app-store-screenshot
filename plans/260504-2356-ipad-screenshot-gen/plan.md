---
title: iPad Screenshot Generator
description: Add iPad Pro support to qr-pro-screenshots tool with device-mode toggle and iPad mockup integration
status: planned
priority: high
effort: medium
branch: feat/ipad-screenshots
tags: [ipad, screenshot, mockup, next.js, tablet]
created: 2026-05-04T23:56:00+07:00
---

# iPad Screenshot Generator — Plan

## Overview

Add iPad support to `qr-pro-screenshots` Next.js tool. Current tool is iPhone-only. We need to:
1. **Device Mode toggle** (iPhone ↔ iPad) in toolbar
2. **iPad canvas dims** & screen offset constants for iPad Pro 11"
3. Same slide compositions rendered inside **iPad mockup**
4. iPad screenshot images from Flutter app's master-detail layout
5. Export at proper iPad App Store sizes

## Phases

| # | Phase | Status | Effort |
|---|-------|--------|--------|
| 1 | [Research & Constants](./phase-01-research-constants.md) | ✅ done | small |
| 2 | [iPad Mockup Component](./phase-02-ipad-mockup-component.md) | ✅ done | medium |
| 3 | [Device Mode Toggle UI](./phase-03-device-mode-toggle.md) | ✅ done | small |
| 4 | [iPad Slides Composition](./phase-04-ipad-slides.md) | ✅ done | medium |
| 5 | [iPad Screenshot Assets](./phase-05-ipad-assets.md) | ✅ done | small |
| 6 | [Export & QA](./phase-06-export-qa.md) | ✅ done | small |

## Key Dependencies

- iPad mockup PNG: `assets/iPad Pro - 11_.png` → copy to `public/ipad-mockup.png`
- iPad screenshots: tablet-layout PNGs from QR app on iPad (master-detail layout)
- `page.tsx` (448 lines) — refactor to support dual-device mode; split into modules

## Unresolved Questions

1. **iPad screenshots source** — User has iPad screenshots or needs to take them from Flutter app?
2. **Orientation** — Portrait only (default) or also landscape?
3. **Master-Detail screenshots** — iPad already has this layout from conv `657e9dfc`
