import React from "react";

export function Caption({ cW, label, headline, light = false }: { cW: number; label: string; headline: React.ReactNode; light?: boolean }) {
  const fg = light ? "#fff" : "#fff";
  return (
    <div style={{ position: "absolute", top: "7%", left: "50%", transform: "translateX(-50%)", width: "82%", textAlign: "center", zIndex: 20 }}>
      <div style={{ fontSize: cW * 0.026, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.65)", marginBottom: cW * 0.018 }}>{label}</div>
      <div style={{ fontSize: cW * 0.092, fontWeight: 800, lineHeight: 1.0, color: fg }}>{headline}</div>
    </div>
  );
}
