# Phase 01 – Design Pill & Callout Structure

## Overview
Define the visual elements to add to the `qr-create` slide inline.

## Visual Layout Plan

```
┌─────────────────────────────────────────────────────┐
│  [Caption: "Make Your Own QR Code."]                │
│                                                     │
│   💊 WiFi QR   │           │  💊 URL QR             │
│   💊 vCard     │  [iPad]   │  💊 Email QR           │
│   💊 Text QR   │           │  💊 Phone QR           │
│                             │                       │
│              [🗨 Callout bubble]                     │
│              "15+ code types"                       │
│              "Preview instantly"                    │
└─────────────────────────────────────────────────────┘
```

## Pill Spec

```tsx
// Left pills — positioned left of iPad center
const leftPills = [
  { icon: "📶", label: "WiFi QR" },
  { icon: "👤", label: "vCard" },
  { icon: "✏️", label: "Text" },
];

// Right pills
const rightPills = [
  { icon: "🔗", label: "URL" },
  { icon: "📧", label: "Email" },
  { icon: "📞", label: "Phone" },
];
```

### Pill Style
```tsx
{
  display: "flex",
  alignItems: "center",
  gap: cW * 0.018,
  padding: `${cW * 0.016}px ${cW * 0.032}px`,
  borderRadius: 999,
  background: "rgba(255,255,255,0.08)",
  border: "1px solid rgba(255,255,255,0.18)",
  backdropFilter: "blur(8px)",         // glassmorphism
  color: "rgba(255,255,255,0.9)",
  fontSize: cW * 0.028,
  fontWeight: 600,
  whiteSpace: "nowrap",
}
```

## Callout Bubble Spec

Position: bottom-center of slide, above iPad bottom edge  
Design: rounded rect + downward triangle arrow pointing to iPad screen

```tsx
// Container
{
  position: "absolute",
  bottom: cH * 0.28,        // above iPad bottom
  left: "50%",
  transform: "translateX(-50%)",
  zIndex: 20,
  textAlign: "center",
}

// Bubble body
{
  background: "rgba(255,255,255,0.10)",
  border: "1px solid rgba(255,255,255,0.22)",
  borderRadius: cW * 0.025,
  padding: `${cW * 0.022}px ${cW * 0.05}px`,
  backdropFilter: "blur(12px)",
  boxShadow: "0 4px 24px rgba(100,100,255,0.25)",
}

// Arrow (CSS triangle via border trick, SVG preferred)
// Downward-pointing triangle below bubble
```

## Positioning Strategy

iPad occupies `ipadW(cW,cH) * cW` width, centered.  
Pills are positioned at:
- Left pills: `left: (50% - ipadHalfWidth - pillWidth - gap)`
- Right pills: `right: (50% - ipadHalfWidth - pillWidth - gap)` → `right: X%`

Use `position: absolute` with `top: Y%` stepping for each pill (e.g., 30%, 45%, 60%).

## Todo
- [x] Define pill data arrays
- [x] Define pill style spec
- [x] Define callout bubble spec
- [x] Define positioning strategy
