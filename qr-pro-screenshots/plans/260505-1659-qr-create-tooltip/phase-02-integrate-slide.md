# Phase 02 – Integrate Tooltip into qr-create Slide

## Context
- File: `src/app/slides/ipad.tsx`
- Target block: slide `id="qr-create"` (lines 156–173)
- Replace the simple 3-element JSX with enriched version

## Implementation Steps

### Step 1 – Add pill data at top of component closure
```tsx
const leftPills  = [
  { icon: "📶", label: "WiFi QR" },
  { icon: "👤", label: "vCard" },
  { icon: "✏️",  label: "Text" },
];
const rightPills = [
  { icon: "🔗", label: "URL" },
  { icon: "📧", label: "Email" },
  { icon: "📞", label: "Phone" },
];
```

### Step 2 – Compute pill positions
```tsx
const fw       = ipadW(cW, cH) * 100;              // iPad width as % of cW
const ipadHalf = ipadW(cW, cH) / 2;               // half of iPad width ratio
const sideGap  = 0.5 - ipadHalf - 0.18;           // push pills outside iPad edge
const pillLeft = `${sideGap * 100}%`;             // left column right edge %
const pillRight= `${sideGap * 100}%`;             // right column left edge %
```

### Step 3 – Render left pills column
```tsx
<div style={{
  position: "absolute", right: `${(0.5 - ipadHalf - 0.02) * 100}%`,
  top: "38%", display: "flex", flexDirection: "column",
  gap: cW * 0.025, zIndex: 20, alignItems: "flex-end",
}}>
  {leftPills.map((p) => <PillItem key={p.label} {...p} cW={cW} />)}
</div>
```

### Step 4 – Render right pills column (mirror)
```tsx
<div style={{
  position: "absolute", left: `${(0.5 - ipadHalf - 0.02) * 100}%`,
  top: "38%", display: "flex", flexDirection: "column",
  gap: cW * 0.025, zIndex: 20, alignItems: "flex-start",
}}>
  {rightPills.map((p) => <PillItem key={p.label} {...p} cW={cW} />)}
</div>
```

### Step 5 – Render callout bubble
```tsx
<div style={{
  position: "absolute", bottom: cH * 0.30,
  left: "50%", transform: "translateX(-50%)", zIndex: 20,
}}>
  {/* Bubble */}
  <div style={{
    background: "rgba(255,255,255,0.10)",
    border: "1px solid rgba(255,255,255,0.22)",
    borderRadius: cW * 0.025,
    padding: `${cW * 0.02}px ${cW * 0.05}px`,
    boxShadow: "0 4px 24px rgba(100,100,255,0.25)",
    textAlign: "center",
  }}>
    <div style={{ fontSize: cW * 0.026, fontWeight: 700, color: "#fff" }}>
      ✨ Preview instantly
    </div>
    <div style={{ fontSize: cW * 0.022, color: "rgba(255,255,255,0.55)", marginTop: 4 }}>
      15+ code types
    </div>
  </div>
  {/* Arrow */}
  <div style={{
    width: 0, height: 0, margin: "0 auto",
    borderLeft: `${cW * 0.018}px solid transparent`,
    borderRight: `${cW * 0.018}px solid transparent`,
    borderTop: `${cW * 0.022}px solid rgba(255,255,255,0.22)`,
  }} />
</div>
```

### Step 6 – PillItem helper (inline function above slide or inside component)
```tsx
function PillItem({ icon, label, cW }: { icon: string; label: string; cW: number }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: cW * 0.015,
      padding: `${cW * 0.016}px ${cW * 0.032}px`,
      borderRadius: 999,
      background: "rgba(255,255,255,0.08)",
      border: "1px solid rgba(255,255,255,0.18)",
      color: "rgba(255,255,255,0.9)",
      fontSize: cW * 0.028, fontWeight: 600, whiteSpace: "nowrap",
    }}>
      <span>{icon}</span><span>{label}</span>
    </div>
  );
}
```

## Concern: Left/right pills may overlap with Caption
- Caption is top-left anchored (see `Caption.tsx`)
- Pills start at `top: 38%` → should clear Caption safely (Caption ends ~30%)
- Verify visually in Step 3 of Phase 03

## Todo
- [ ] Add `leftPills` / `rightPills` arrays inside component
- [ ] Add `PillItem` helper function (inline above `makeIPadSlides`)
- [ ] Add left pills column JSX
- [ ] Add right pills column JSX
- [ ] Add callout bubble JSX with arrow
- [ ] Verify build: `npm run build`
