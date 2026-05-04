# Phase 5 — iPad Screenshot Assets

## Context Links
- Flutter iPad layout: conversation `657e9dfc` (Master-Detail layout implemented)
- iPhone screenshots: `public/screenshots/en/*.png`
- iPad target dir: `public/screenshots/en/ipad/`

## Overview
- **Status**: ⬜ planned
- **Priority**: medium (blocker for actual iPad screenshots)
- **Goal**: Provide iPad-resolution screenshots from the Flutter app's iPad layout

## Required Screenshots

| Filename | Screen | iPad Layout Notes |
|----------|--------|-------------------|
| `home.png` | Scanner/Home | Master-Detail: scanner left, result right |
| `scanner.png` | Active scan | Full-width scanner view |
| `history.png` | Scan history | Master-Detail: list left, detail right |
| `qr-create.png` | QR Creator | Wider form layout |
| `wifi.png` | WiFi result | Detail pane view |
| `barcode.png` | Barcode result | Detail pane |
| `web.png` | Web result | Detail pane |
| `scan-result.png` | Scan result | Detail pane |

## How to Get iPad Screenshots

**Option A — From real iPad/Simulator (preferred)**
1. Run Flutter app on iPad simulator (iPad Pro 11", iOS 17)
2. Navigate to each screen
3. Take screenshot: `Cmd+S` in simulator
4. Export from simulator → Photos or directly

**Option B — From iPhone screenshots (fallback)**
- Upscale iPhone screenshots and add white side column (fake split-view)
- Not ideal but usable for initial iteration

**Option C — Simulator shortcut**
```bash
# Start iPad Pro 11" simulator
xcrun simctl boot "iPad Pro 11-inch (M4)"
open -a Simulator
# Run Flutter app
cd /Users/tranthaiquyen/Documents/Develop/flutter/nf01-qr-scan
flutter run -d "iPad Pro 11-inch (M4)"
# Take screenshots
xcrun simctl io booted screenshot screenshot.png
```

## Asset Placement

```
qr-pro-screenshots/public/screenshots/en/ipad/
├── home.png         (1668×2388 or native iPad resolution)
├── scanner.png
├── history.png
├── qr-create.png
├── wifi.png
├── barcode.png
├── web.png
└── scan-result.png
```

## Todo

- [ ] Confirm if user already has iPad screenshots
- [ ] If not: guide user to take screenshots from iPad simulator
- [ ] Copy screenshots to `public/screenshots/en/ipad/`
- [ ] Verify aspect ratio matches iPad Pro 11" (3:4 portrait)
