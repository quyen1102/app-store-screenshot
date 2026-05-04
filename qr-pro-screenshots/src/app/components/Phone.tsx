import React from "react";
import { img } from "../lib/constants";

// ── Canvas dims for iPhone ───────────────────────────────────────────────────
const MK_W = 1030; const MK_H = 2108;
const SC_L  = (55.5 / MK_W) * 100;
const SC_T  = (55.5 / MK_H) * 100;
const SC_W  = (919 / MK_W) * 100;
const SC_H  = (1997 / MK_H) * 100;
const SC_RX = (136 / 919) * 100;
const SC_RY = (136 / 1997) * 100;
export const PHONE_MK_RATIO = MK_W / MK_H;

export function phoneW(cW: number, cH: number, clamp = 0.84) {
  return Math.min(clamp, 0.72 * (cH / cW) * PHONE_MK_RATIO);
}

export function Phone({ src, alt, style }: { src: string; alt: string; style?: React.CSSProperties }) {
  return (
    <div style={{ position: "relative", aspectRatio: `${MK_W}/${MK_H}`, ...style }}>
      <img src={img("/mockup.png")} alt="" style={{ display: "block", width: "100%", height: "100%" }} draggable={false} />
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
