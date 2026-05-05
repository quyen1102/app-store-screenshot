import React from "react";
import { QRCodeSVG as BaseQRCodeSVG } from "qrcode.react";
import bwipjs from "bwip-js";

// Helper to render bwip-js barcodes
function BWIPBarcode({
  bcid,
  text,
  scale = 2,
  height = 10,
  includetext = false,
  color = "#ffffff",
  className,
}: {
  bcid: string;
  text: string;
  scale?: number;
  height?: number;
  includetext?: boolean;
  color?: string;
  className?: string;
}) {
  let svg = "";
  try {
    // @ts-expect-error bwip-js toSVG method exists but might not be typed
    svg = bwipjs.toSVG({
      bcid,
      text,
      scale,
      height,
      includetext,
      textxalign: "center",
      barcolor: color.replace("#", ""),
      textcolor: color.replace("#", ""),
    });
  } catch (e) {
    console.error(e);
  }

  if (!svg) return null;

  return (
    <div
      className={className}
      style={{ display: "flex", justifyContent: "center", alignItems: "center", width: "100%", height: "100%" }}
      dangerouslySetInnerHTML={{ __html: svg.replace('<svg ', '<svg style="max-width: 100%; max-height: 100%; width: auto; height: auto;" ') }}
    />
  );
}

// ── Real QR Code SVG ────────────────────────────────────────────────────
export function QRCodeSVG({ size, color = "#fff" }: { size: number; color?: string }) {
  return (
    <BaseQRCodeSVG
      value="https://qr-pro.app/scan/12345"
      size={size}
      bgColor="transparent"
      fgColor={color}
      level="H"
      marginSize={0}
    />
  );
}

// ── Real Barcode SVG (1D) ───────────────────────────────────────────────
export function BarcodeSVG({
  width,
  height,
  color = "#fff",
  showText = false,
  text = "012345678905",
  type = "code128",
}: {
  width: number;
  height: number;
  color?: string;
  showText?: boolean;
  text?: string;
  type?: string;
  accentColors?: string[];
}) {
  return (
    <div style={{ width, height }}>
      <BWIPBarcode
        bcid={type}
        text={text}
        height={height / 4}
        scale={2}
        includetext={showText}
        color={color}
      />
    </div>
  );
}

// ── Real Data Matrix SVG ────────────────────────────────────────────────
export function DataMatrixSVG({ size, color = "#fff" }: { size: number; color?: string }) {
  return (
    <div style={{ width: size, height: size }}>
      <BWIPBarcode bcid="datamatrix" text="PRO-APP-001" scale={3} height={3} color={color} />
    </div>
  );
}

// ── Real PDF-417 SVG ────────────────────────────────────────────────────
export function PDF417SVG({ width, height, color = "#fff" }: { width: number; height: number; color?: string }) {
  return (
    <div style={{ width, height }}>
      <BWIPBarcode bcid="pdf417" text="QR PRO ADVANCED FORMAT" scale={2} height={height / 8} color={color} />
    </div>
  );
}

// ── Real Aztec SVG ──────────────────────────────────────────────────────
export function AztecSVG({ size, color = "#fff" }: { size: number; color?: string }) {
  return (
    <div style={{ width: size, height: size }}>
      <BWIPBarcode bcid="azteccode" text="AZTEC-DATA-QR-PRO" scale={3} height={3} color={color} />
    </div>
  );
}

// ── Format Card ───────────────────────────────────────────────────────────────
// A single code format card with white pill background + label
export function FormatCard({
  label,
  children,
  cardW,
  cardH,
  cW,
  style,
}: {
  label: string;
  children: React.ReactNode;
  cardW: number;
  cardH: number;
  cW: number;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        width: cardW,
        height: cardH,
        borderRadius: cardW * 0.12,
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.18)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: cardH * 0.05,
        padding: `${cardH * 0.12}px ${cardW * 0.08}px`,
        boxSizing: "border-box",
        backdropFilter: "blur(12px)",
        boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1, width: "100%", overflow: "hidden" }}>
        {children}
      </div>
      <div
        style={{
          fontSize: cW * 0.022,
          fontWeight: 700,
          color: "rgba(255,255,255,0.85)",
          letterSpacing: "0.03em",
          textAlign: "center",
          lineHeight: 1.2,
          flexShrink: 0,
        }}
      >
        {label}
      </div>
    </div>
  );
}
