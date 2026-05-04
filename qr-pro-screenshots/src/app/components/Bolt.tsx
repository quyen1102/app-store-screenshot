import React from "react";

export function Bolt({ size, style }: { size: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size * 1.6} viewBox="0 0 100 160" fill="none" style={{ ...style }}>
      <polygon points="60,0 20,90 55,90 40,160 80,60 47,60" fill="rgba(255,255,255,0.12)" />
      <polygon points="58,0 18,88 53,88 38,158 78,58 45,58" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
    </svg>
  );
}
