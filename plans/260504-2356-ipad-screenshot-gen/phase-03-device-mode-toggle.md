# Phase 3 — Device Mode Toggle UI

## Context Links
- Toolbar: `page.tsx` lines 389–415
- Size selector: lines 393–401

## Overview
- **Status**: ⬜ planned
- **Priority**: high
- **Goal**: Add iPhone/iPad toggle to toolbar, switch all slides + export dimensions

## UI Design

Toggle button group in toolbar (between title and size selector):

```
⚡ QR Pro · Screenshots  |  [📱 iPhone] [⬜ iPad]  |  6.9" — 1320×2868  |  ⬇ Export All
```

- Segmented control style (pill toggle)
- When iPad selected → size dropdown shows iPad sizes instead of iPhone sizes
- Badge shows "10 slides · iPad" vs "10 slides · iPhone"

## State Changes

```tsx
type DeviceMode = "iphone" | "ipad";
const [deviceMode, setDeviceMode] = useState<DeviceMode>("iphone");
const [sizeIdx, setSizeIdx] = useState(0);

// Dynamic sizes based on device
const IPHONE_SIZES = [
  { label: '6.9"', w: 1320, h: 2868 },
  { label: '6.5"', w: 1284, h: 2778 },
  { label: '6.3"', w: 1206, h: 2622 },
  { label: '6.1"', w: 1125, h: 2436 },
];
const IPAD_SIZES = [
  { label: 'iPad Pro 11"', w: 1668, h: 2388 },
  { label: 'iPad Pro 13"', w: 2048, h: 2732 },
];

const sizes = deviceMode === "iphone" ? IPHONE_SIZES : IPAD_SIZES;
const size = sizes[sizeIdx];
```

## Toggle Component

```tsx
function DeviceToggle({ mode, onChange }: { mode: DeviceMode; onChange: (m: DeviceMode) => void }) {
  const btn = (m: DeviceMode, label: string) => (
    <button
      onClick={() => onChange(m)}
      style={{
        padding: "5px 14px", fontSize: 12, fontWeight: 700,
        border: "none", cursor: "pointer",
        background: mode === m ? "linear-gradient(135deg,#4f4fff,#7c3aed)" : "transparent",
        color: mode === m ? "#fff" : "rgba(255,255,255,0.5)",
        borderRadius: m === "iphone" ? "6px 0 0 6px" : "0 6px 6px 0",
      }}
    >{label}</button>
  );
  return (
    <div style={{ display: "flex", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 7 }}>
      {btn("iphone", "📱 iPhone")}
      {btn("ipad", "⬜ iPad")}
    </div>
  );
}
```

## Behavior

- Switching device mode resets `sizeIdx` to 0
- Grid shows correct slides for the selected device
- Export uses correct `W × H` based on selected device + size
- Export filename: `01-hero-1668x2388-ipad.png` vs `01-hero-1320x2868-iphone.png`

## Todo

- [ ] Add `deviceMode` state to `ScreenshotsPage`
- [ ] Create `DeviceToggle` component
- [ ] Reset sizeIdx on device switch
- [ ] Pass `deviceMode` to slide grid and export logic
- [ ] Update export filename to include device type
