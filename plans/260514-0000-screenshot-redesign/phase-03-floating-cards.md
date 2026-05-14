# Phase 03 — FloatingCard Component

## Concept
Floating UI cards "nổi" ra khỏi phone frame, tạo cảm giác depth. Mỗi slide có 1-2 cards hiển thị stats hoặc feature highlight.

## Design Reference (Pro app store style)
- Card trắng/glass với border-radius lớn
- Drop shadow mạnh tạo depth
- Position: partially overlapping phone edge (z-index > phone)
- Chứa icon + số liệu ngắn gọn

## Component API

```tsx
type FloatingCardProps = {
  cW: number;
  icon: string;       // emoji hoặc svg icon
  label: string;      // "12 Files Found"
  sub?: string;       // optional sub label
  style?: CSSProperties;  // position override
  accent?: string;    // icon bg color
};

function FloatingCard({ cW, icon, label, sub, style, accent }: FloatingCardProps) {
  return (
    <div style={{
      position: "absolute",
      zIndex: 25,        // above phone (z:10)
      background: "rgba(255,255,255,0.96)",
      borderRadius: cW * 0.045,
      padding: `${cW*0.022}px ${cW*0.028}px`,
      display: "flex", alignItems: "center", gap: cW*0.018,
      boxShadow: "0 20px 60px rgba(0,0,0,0.35), 0 4px 16px rgba(0,0,0,0.2)",
      backdropFilter: "blur(12px)",
      minWidth: cW * 0.28,
      ...style,
    }}>
      <div style={{
        width: cW*0.065, height: cW*0.065,
        borderRadius: cW*0.018,
        background: accent || "#10e88c",
        display: "grid", placeItems: "center",
        fontSize: cW*0.032, flexShrink: 0,
      }}>{icon}</div>
      <div>
        <div style={{ fontSize: cW*0.032, fontWeight: 900, color: "#0f172a", lineHeight: 1.1 }}>{label}</div>
        {sub && <div style={{ fontSize: cW*0.022, fontWeight: 700, color: "#64748b", marginTop: 2 }}>{sub}</div>}
      </div>
    </div>
  );
}
```

## Per-Slide Card Configs

| Slide | Card 1 | Card 2 | Position |
|-------|--------|--------|----------|
| 01 Memories | "📸 247 Photos" "Recovered" | "✅ 100% Safe" | left: phone-left-edge - 30%, bottom: 35% |
| 02 Deep Scan | "⚡ 2.3s" "Scan Speed" | "🔍 3,241 Files" | left side of phone |
| 03 All Types | "🗂️ All Formats" "Support" | — | bottom-left |
| 04 Preview | "👁️ Preview" "Before Restore" | — | top-left of phone |
| 05 Junk | "🧹 2.4 GB" "Freed" | — | left |
| 06 Restore | "✅ 47 Files" "Restored" | — | left |
| 07 Contacts | "👤 128 Contacts" "Backed Up" | — | left |

## Positioning Strategy
```
left: phoneLeft - cardW * 0.3  // card bleeds into phone by 30%
```
This creates the "popping out" effect seen in pro app store screenshots.

## Todo
- [ ] Create FloatingCard component
- [ ] Add per-slide card configs in slide definitions
- [ ] Tune position offsets for each slide
- [ ] Verify cards don't clip against slide overflow:hidden
