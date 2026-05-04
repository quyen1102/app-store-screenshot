import React from "react";
import { img } from "../lib/constants";

// ── Canvas dims for iPad ─────────────────────────────────────────────────────
const MK_W = 1459; const MK_H = 2049;
const SC_L  = (40 / MK_W) * 100;
const SC_T  = (40 / MK_H) * 100;
const SC_W  = (1379 / MK_W) * 100;
const SC_H  = (1969 / MK_H) * 100;
const SC_RX = (55 / 1379) * 100;
const SC_RY = (55 / 1969) * 100;
export const IPAD_MK_RATIO = MK_W / MK_H;

export function ipadW(cW: number, cH: number, clamp = 0.78) {
  return Math.min(clamp, 0.65 * (cH / cW) * IPAD_MK_RATIO);
}

export function IPad({ src, alt, style }: { src: string; alt: string; style?: React.CSSProperties }) {
  return (
    <div style={{ position: "relative", aspectRatio: `${MK_W}/${MK_H}`, ...style }}>
      <img src={img("/ipad-mockup.png")} alt="" style={{ display: "block", width: "100%", height: "100%" }} draggable={false} />
      <div style={{
        position: "absolute", zIndex: 10, overflow: "hidden",
        left: `${SC_L}%`, top: `${SC_T}%`, width: `${SC_W}%`, height: `${SC_H}%`,
        borderRadius: `${SC_RX}% / ${SC_RY}%`,
      }}>
        <img src={src} alt={alt} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} draggable={false} />
      </div>
    </div>
  );
}
