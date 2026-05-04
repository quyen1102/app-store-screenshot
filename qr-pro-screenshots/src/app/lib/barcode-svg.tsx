import React from "react";

// ── Decorative QR Code SVG ────────────────────────────────────────────────────
// Renders a plausible-looking QR code pattern using fixed cells
export function QRCodeSVG({ size, color = "#fff" }: { size: number; color?: string }) {
  // 21x21 QR pattern (simplified decorative version)
  const pattern = [
    [1,1,1,1,1,1,1,0,0,1,0,1,0,0,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,1,0,1,0,1,0,1,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,0,0,1,0,0,0,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,1,1,0,1,1,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,0,0,1,0,0,0,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,1,0,0,1,0,0,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
    [0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0],
    [1,0,1,0,1,1,1,1,0,0,1,0,1,1,1,0,1,0,1,1,0],
    [0,1,0,1,0,0,0,0,1,0,0,1,0,0,0,1,0,1,0,0,1],
    [1,0,1,0,1,1,0,1,0,1,0,0,1,1,0,0,1,0,1,1,0],
    [0,1,0,0,0,1,0,0,1,1,1,0,0,0,1,1,0,1,0,1,1],
    [1,0,1,1,0,0,1,0,0,0,0,1,1,0,0,0,1,1,0,0,1],
    [0,0,0,0,0,0,0,0,1,1,0,0,0,1,1,0,0,0,0,1,0],
    [1,1,1,1,1,1,1,0,0,0,1,1,0,0,1,0,1,0,0,1,0],
    [1,0,0,0,0,0,1,0,1,0,0,1,0,1,0,1,0,1,0,0,1],
    [1,0,1,1,1,0,1,0,0,1,1,0,1,0,1,0,1,0,1,1,0],
    [1,0,1,1,1,0,1,0,1,0,0,1,0,1,0,1,0,1,0,0,1],
    [1,0,1,1,1,0,1,0,0,1,0,0,1,0,1,0,1,1,0,1,0],
    [1,0,0,0,0,0,1,0,1,0,1,0,0,1,0,1,0,0,1,0,1],
    [1,1,1,1,1,1,1,0,0,1,0,1,1,0,1,0,1,0,0,1,0],
  ];
  const cols = 21;
  const rows = 21;
  const cellSize = size / cols;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {pattern.map((row, r) =>
        row.map((cell, c) =>
          cell ? (
            <rect
              key={`${r}-${c}`}
              x={c * cellSize}
              y={r * cellSize}
              width={cellSize}
              height={cellSize}
              fill={color}
            />
          ) : null
        )
      )}
    </svg>
  );
}

// ── Decorative Barcode SVG (1D) ───────────────────────────────────────────────
// Renders realistic-looking 1D barcode bars with varied widths
export function BarcodeSVG({
  width,
  height,
  color = "#fff",
  showText = false,
  text = "9780201379624",
  accentColors,
}: {
  width: number;
  height: number;
  color?: string;
  showText?: boolean;
  text?: string;
  accentColors?: string[];
}) {
  // Predefined bar pattern: 1=thin bar, 2=medium, 3=thick, 0=space
  const bars = [3,1,2,1,1,2,1,3,0,2,1,1,2,1,3,0,1,2,3,1,2,0,1,3,1,2,1,3,0,2,1,1,0,3,1,2,1,3,2,1,0,1,3,2,1,3,2];
  const totalUnits = bars.reduce((a, b) => a + b, 0) + bars.length;
  const unitW = width / totalUnits;
  let x = 0;
  const rects: React.ReactElement[] = [];

  bars.forEach((w, i) => {
    const barW = w * unitW;
    if (w > 0) {
      const fillColor = accentColors && i < 3 && i % 7 === 0 ? accentColors[i % accentColors.length] : color;
      rects.push(
        <rect key={i} x={x} y={0} width={barW} height={showText ? height * 0.88 : height} fill={fillColor} />
      );
    }
    x += barW + unitW; // add unit gap
  });

  const textY = height * 0.96;
  const fontSize = height * 0.14;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {rects}
      {showText && (
        <text
          x={width / 2}
          y={textY}
          textAnchor="middle"
          fontSize={fontSize}
          fill={color}
          fontFamily="monospace"
        >
          {text}
        </text>
      )}
    </svg>
  );
}

// ── Decorative Data Matrix SVG ────────────────────────────────────────────────
export function DataMatrixSVG({ size, color = "#fff" }: { size: number; color?: string }) {
  const cells = 16;
  const cellSize = size / cells;
  // Decorative data matrix pattern
  const pattern = [
    [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0],
    [1,1,0,1,0,0,1,1,0,1,1,0,0,1,0,1],
    [1,0,1,1,0,1,0,0,1,0,0,1,1,0,1,1],
    [1,1,1,0,1,1,0,1,0,1,0,0,1,1,0,1],
    [1,0,0,1,0,0,1,0,1,1,1,0,0,0,1,1],
    [1,1,0,0,1,0,0,1,0,0,1,1,0,1,0,1],
    [1,0,1,0,1,1,1,0,0,1,0,0,1,0,1,1],
    [1,1,1,1,0,0,0,1,1,0,1,0,0,1,0,1],
    [1,0,0,0,1,0,1,0,1,1,0,1,1,0,1,1],
    [1,1,0,1,0,1,0,1,0,0,1,0,0,1,0,1],
    [1,0,1,0,0,0,1,0,1,0,1,1,0,0,1,1],
    [1,1,0,1,1,0,0,1,0,1,0,0,1,1,0,1],
    [1,0,1,1,0,1,0,0,1,0,1,0,0,0,1,1],
    [1,1,1,0,1,0,1,0,0,1,0,1,0,1,0,1],
    [1,0,0,1,0,1,0,1,1,0,1,0,1,0,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  ];

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {pattern.map((row, r) =>
        row.map((cell, c) =>
          cell ? (
            <rect key={`${r}-${c}`} x={c * cellSize} y={r * cellSize} width={cellSize} height={cellSize} fill={color} />
          ) : null
        )
      )}
    </svg>
  );
}

// ── Decorative PDF-417 SVG ────────────────────────────────────────────────────
// Stacked barcode - 2D appearance
export function PDF417SVG({ width, height, color = "#fff" }: { width: number; height: number; color?: string }) {
  const rows = 6;
  const cols = 18;
  const cellW = width / cols;
  const cellH = height / rows;

  // Pattern per row (PDF-417 style)
  const patterns = [
    [1,1,0,1,0,0,1,1,0,1,0,1,1,0,0,1,1,1],
    [1,0,1,0,1,1,0,0,1,1,0,0,1,1,0,1,0,1],
    [1,1,1,0,0,1,0,1,0,0,1,1,0,0,1,1,1,1],
    [1,0,0,1,1,0,1,0,1,1,0,1,0,1,0,0,1,1],
    [1,1,0,0,1,1,0,1,1,0,1,0,1,0,1,1,0,1],
    [1,0,1,1,0,0,1,1,0,1,0,0,1,1,1,0,1,1],
  ];

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {patterns.map((row, r) =>
        row.map((cell, c) =>
          cell ? (
            <rect key={`${r}-${c}`} x={c * cellW} y={r * cellH} width={cellW} height={cellH * 0.85} fill={color} />
          ) : null
        )
      )}
    </svg>
  );
}

// ── Decorative Aztec SVG ──────────────────────────────────────────────────────
export function AztecSVG({ size, color = "#fff" }: { size: number; color?: string }) {
  const cells = 15;
  const cellSize = size / cells;

  // Aztec code pattern (center bullseye + data)
  const pattern = [
    [0,0,0,0,0,1,1,1,1,1,0,0,0,0,0],
    [0,1,0,1,0,1,0,0,0,1,0,1,0,1,0],
    [0,0,1,0,1,1,0,1,0,1,1,0,1,0,0],
    [1,0,0,1,0,1,0,0,0,1,0,1,0,0,1],
    [0,1,0,0,0,1,1,1,1,1,0,0,0,1,0],
    [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],
    [0,0,0,1,1,1,0,0,0,1,1,1,0,0,0],
    [1,1,1,0,0,0,0,1,0,0,0,0,1,1,1],
    [0,0,0,1,1,1,0,0,0,1,1,1,0,0,0],
    [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],
    [0,1,0,0,0,1,1,1,1,1,0,0,0,1,0],
    [1,0,0,1,0,1,0,0,0,1,0,1,0,0,1],
    [0,0,1,0,1,1,0,1,0,1,1,0,1,0,0],
    [0,1,0,1,0,1,0,0,0,1,0,1,0,1,0],
    [0,0,0,0,0,1,1,1,1,1,0,0,0,0,0],
  ];

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {pattern.map((row, r) =>
        row.map((cell, c) =>
          cell ? (
            <rect key={`${r}-${c}`} x={c * cellSize} y={r * cellSize} width={cellSize} height={cellSize} fill={color} />
          ) : null
        )
      )}
    </svg>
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
}: {
  label: string;
  children: React.ReactNode;
  cardW: number;
  cardH: number;
  cW: number;
}) {
  return (
    <div
      style={{
        width: cardW,
        height: cardH,
        borderRadius: cardW * 0.12,
        background: "rgba(255,255,255,0.07)",
        border: "1px solid rgba(255,255,255,0.14)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: cardH * 0.07,
        padding: `${cardH * 0.1}px ${cardW * 0.08}px`,
        boxSizing: "border-box",
        backdropFilter: "blur(8px)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1 }}>
        {children}
      </div>
      <div
        style={{
          fontSize: cW * 0.022,
          fontWeight: 600,
          color: "rgba(255,255,255,0.75)",
          letterSpacing: "0.02em",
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
