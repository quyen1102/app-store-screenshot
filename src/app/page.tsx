"use client";

import { toPng } from "html-to-image";
import { useEffect, useMemo, useRef, useState } from "react";

const AW = 1080;
const AH = 1920;
const FGW = 1024;
const FGH = 500;

const LOCALES = ["en"] as const;
type Locale = (typeof LOCALES)[number];
type ActiveTab = "screenshots" | "features";

const ANDROID_SIZES = [{ label: "Phone", w: AW, h: AH }] as const;
const FEATURE_SIZES = [{ label: "Feature Graphic", w: FGW, h: FGH }] as const;

const IMAGE_PATHS = [
  "/app-icon.png",
  "/screenshots/android/phone/en/home.png",
  "/screenshots/android/phone/en/deep-scan.png",
  "/screenshots/android/phone/en/results.png",
  "/screenshots/android/phone/en/photos.png",
  "/screenshots/android/phone/en/restore-detail.png",
  "/screenshots/android/phone/en/recycle-bin.png",
  "/generated/recovery-feature-dark.png",
  "/generated/recovery-feature-light.png",
] as const;

const imageCache: Record<string, string> = {};

async function preloadAllImages() {
  await Promise.all(
    IMAGE_PATHS.map(async (path) => {
      const resp = await fetch(path);
      const blob = await resp.blob();
      const dataUrl = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(blob);
      });
      imageCache[path] = dataUrl;
    }),
  );
}

function img(path: string): string {
  return imageCache[path] || path;
}

type SlideTone = "light" | "dark" | "mint";

type Slide = {
  id: string;
  eyebrow: string;
  headline: string;
  subline: string;
  src: string;
  tone: SlideTone;
  layout: "hero" | "right-phone" | "stack" | "gallery" | "detail" | "badge";
};

type FeatureSlide = {
  id: string;
  eyebrow: string;
  headline: string;
  subline: string;
  src: string;
  tone: "dark" | "light";
};

const slides: Slide[] = [
  {
    id: "01-find-recoverable-files",
    eyebrow: "Files Recovery 2026",
    headline: "Find\nRecoverable Files",
    subline: "Scan your phone for files that may still be available.",
    src: "/screenshots/android/phone/en/home.png",
    tone: "light",
    layout: "hero",
  },
  {
    id: "02-deep-scan-storage",
    eyebrow: "Deep Scan",
    headline: "Scan Deep\nIn Seconds",
    subline: "Look through photos, videos, audio, and documents.",
    src: "/screenshots/android/phone/en/deep-scan.png",
    tone: "mint",
    layout: "right-phone",
  },
  {
    id: "03-preview-before-restore",
    eyebrow: "Scan Results",
    headline: "Preview Before\nYou Restore",
    subline: "Review scan results and choose what matters.",
    src: "/screenshots/android/phone/en/results.png",
    tone: "dark",
    layout: "stack",
  },
  {
    id: "04-recover-photos-videos",
    eyebrow: "Media Recovery",
    headline: "Recover Photos\nAnd Videos",
    subline: "Find media files that may still be restorable.",
    src: "/screenshots/android/phone/en/photos.png",
    tone: "light",
    layout: "gallery",
  },
  {
    id: "05-restore-only-needed",
    eyebrow: "Selective Restore",
    headline: "Restore Only\nWhat You Need",
    subline: "Select files, preview details, then recover.",
    src: "/screenshots/android/phone/en/restore-detail.png",
    tone: "mint",
    layout: "detail",
  },
  {
    id: "06-no-root-required",
    eyebrow: "Simple Recovery",
    headline: "No Root\nRequired",
    subline: "Simple recovery tools for everyday Android users.",
    src: "/screenshots/android/phone/en/recycle-bin.png",
    tone: "dark",
    layout: "badge",
  },
];

const featureSlides: FeatureSlide[] = [
  {
    id: "01-feature-recoverable-files",
    eyebrow: "Files Recovery 2026",
    headline: "Find Recoverable Files",
    subline: "Photos, videos, documents, and more",
    src: "/generated/recovery-feature-dark.png",
    tone: "dark",
  },
  {
    id: "02-feature-no-root-required",
    eyebrow: "Simple Android Recovery",
    headline: "No Root Required",
    subline: "Scan, preview, and restore what may still be available",
    src: "/generated/recovery-feature-light.png",
    tone: "light",
  },
];

const theme = {
  ink: "#071b14",
  muted: "#577369",
  green: "#08a86d",
  greenDeep: "#04774f",
  mint: "#dff8eb",
  mintSoft: "#f0fbf5",
  white: "#ffffff",
  dark: "#071610",
  darkSoft: "#10241c",
  line: "rgba(7, 27, 20, 0.12)",
};

function isDark(tone: SlideTone) {
  return tone === "dark";
}

function bgFor(tone: SlideTone) {
  if (tone === "dark") {
    return `radial-gradient(circle at 74% 18%, rgba(8,168,109,0.42), transparent 28%),
      linear-gradient(155deg, ${theme.dark} 0%, #0b2118 55%, #042015 100%)`;
  }

  if (tone === "mint") {
    return `linear-gradient(150deg, ${theme.mintSoft} 0%, ${theme.mint} 48%, #ffffff 100%)`;
  }

  return "linear-gradient(145deg, #ffffff 0%, #eefaf4 55%, #dff8eb 100%)";
}

function textColor(tone: SlideTone) {
  return isDark(tone) ? theme.white : theme.ink;
}

function mutedColor(tone: SlideTone) {
  return isDark(tone) ? "rgba(255,255,255,0.76)" : theme.muted;
}

function AndroidPhone({
  src,
  alt,
  style,
}: {
  src: string;
  alt: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        position: "relative",
        aspectRatio: "1080/2408",
        borderRadius: 76,
        padding: 18,
        background: "linear-gradient(160deg, #26332e 0%, #050807 100%)",
        boxShadow:
          "0 46px 90px rgba(3, 18, 12, 0.36), inset 0 0 0 2px rgba(255,255,255,0.12)",
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 27,
          left: "50%",
          width: 15,
          height: 15,
          transform: "translateX(-50%)",
          borderRadius: 999,
          background: "#070908",
          zIndex: 3,
          boxShadow: "0 0 0 2px rgba(255,255,255,0.06)",
        }}
      />
      <div
        style={{
          width: "100%",
          height: "100%",
          overflow: "hidden",
          borderRadius: 58,
          background: "#fff",
        }}
      >
        <img
          src={img(src)}
          alt={alt}
          draggable={false}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top",
          }}
        />
      </div>
    </div>
  );
}

function AppIcon({ size = 132 }: { size?: number }) {
  return (
    <img
      src={img("/app-icon.png")}
      alt=""
      draggable={false}
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.22,
        boxShadow: "0 24px 52px rgba(4, 119, 79, 0.32)",
      }}
    />
  );
}

function RaisedCard({
  tone,
  style,
  children,
}: {
  tone: SlideTone;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const dark = isDark(tone);

  return (
    <div
      style={{
        position: "absolute",
        padding: "24px 26px",
        borderRadius: 32,
        color: dark ? theme.white : theme.ink,
        background: dark
          ? "linear-gradient(145deg, rgba(255,255,255,0.16), rgba(255,255,255,0.08))"
          : "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(235,255,245,0.88))",
        border: `1px solid ${dark ? "rgba(255,255,255,0.18)" : "rgba(7,27,20,0.11)"}`,
        boxShadow: dark
          ? "0 34px 70px rgba(0,0,0,0.34), inset 0 1px 0 rgba(255,255,255,0.18)"
          : "0 34px 70px rgba(4,119,79,0.18), inset 0 1px 0 rgba(255,255,255,0.92)",
        backdropFilter: "blur(12px)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function FileChip({
  label,
  value,
  color,
  tone,
  style,
}: {
  label: string;
  value: string;
  color: string;
  tone: SlideTone;
  style?: React.CSSProperties;
}) {
  const dark = isDark(tone);

  return (
    <RaisedCard
      tone={tone}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 18,
        minWidth: 206,
        zIndex: 4,
        ...style,
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 18,
          display: "grid",
          placeItems: "center",
          color: theme.white,
          background: color,
          fontSize: 18,
          fontWeight: 950,
          boxShadow: `0 18px 34px ${color}55`,
        }}
      >
        {label.slice(0, 3).toUpperCase()}
      </div>
      <div>
        <div
          style={{
            fontSize: 34,
            lineHeight: 1,
            fontWeight: 950,
          }}
        >
          {value}
        </div>
        <div
          style={{
            marginTop: 6,
            color: dark ? "rgba(255,255,255,0.68)" : theme.muted,
            fontSize: 20,
            fontWeight: 800,
          }}
        >
          {label}
        </div>
      </div>
    </RaisedCard>
  );
}

function FloatingPreview({
  src,
  tone,
  label,
  value,
  style,
}: {
  src: string;
  tone: SlideTone;
  label?: string;
  value?: string;
  style?: React.CSSProperties;
}) {
  const showCaption = Boolean(label || value);

  return (
    <div
      style={{
        position: "absolute",
        width: 188,
        height: 142,
        overflow: "hidden",
        borderRadius: 28,
        border: `8px solid ${isDark(tone) ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.96)"}`,
        boxShadow: isDark(tone)
          ? "0 28px 58px rgba(0,0,0,0.42)"
          : "0 28px 58px rgba(4,119,79,0.22)",
        background: theme.white,
        zIndex: 5,
        ...style,
      }}
    >
      <img
        src={img(src)}
        alt=""
        draggable={false}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "top",
          display: "block",
        }}
      />
      {showCaption && (
        <div
          style={{
            position: "absolute",
            left: 10,
            right: 10,
            bottom: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
            padding: "10px 12px",
            borderRadius: 18,
            background: "rgba(255,255,255,0.92)",
            color: theme.ink,
            boxShadow: "0 12px 28px rgba(7,27,20,0.12)",
          }}
        >
          <span style={{ fontSize: 17, fontWeight: 950 }}>{label}</span>
          <span style={{ color: theme.greenDeep, fontSize: 18, fontWeight: 950 }}>{value}</span>
        </div>
      )}
    </div>
  );
}

function ScanHalo({ tone, style }: { tone: SlideTone; style?: React.CSSProperties }) {
  return (
    <div
      style={{
        position: "absolute",
        width: 390,
        height: 390,
        borderRadius: 999,
        border: `34px solid ${isDark(tone) ? "rgba(8,168,109,0.22)" : "rgba(8,168,109,0.16)"}`,
        boxShadow: "inset 0 0 0 28px rgba(255,255,255,0.2), 0 34px 86px rgba(4,119,79,0.18)",
        zIndex: 1,
        ...style,
      }}
    />
  );
}

function Caption({
  slide,
  align = "center",
  compact = false,
}: {
  slide: Slide;
  align?: "left" | "center";
  compact?: boolean;
}) {
  const dark = isDark(slide.tone);

  return (
    <div style={{ textAlign: align, color: textColor(slide.tone) }}>
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          marginBottom: compact ? 20 : 26,
          padding: "12px 20px",
          borderRadius: 999,
          color: dark ? "#c9f8df" : theme.greenDeep,
          background: dark ? "rgba(255,255,255,0.09)" : "rgba(255,255,255,0.78)",
          border: `1px solid ${dark ? "rgba(255,255,255,0.13)" : theme.line}`,
          fontSize: 28,
          fontWeight: 800,
          lineHeight: 1,
        }}
      >
        <span
          style={{
            width: 14,
            height: 14,
            borderRadius: 999,
            background: theme.green,
            boxShadow: "0 0 0 7px rgba(8,168,109,0.14)",
          }}
        />
        {slide.eyebrow}
      </div>
      <h1
        style={{
          margin: 0,
          whiteSpace: "pre-line",
          fontSize: compact ? 76 : 90,
          lineHeight: 0.98,
          letterSpacing: 0,
          fontWeight: 900,
        }}
      >
        {slide.headline}
      </h1>
      <p
        style={{
          width: align === "center" ? 780 : 520,
          maxWidth: "100%",
          margin: compact ? "22px auto 0" : align === "center" ? "28px auto 0" : "28px 0 0",
          color: mutedColor(slide.tone),
          fontSize: compact ? 32 : 35,
          lineHeight: 1.25,
          fontWeight: 650,
        }}
      >
        {slide.subline}
      </p>
    </div>
  );
}

function BackgroundMarks({ tone }: { tone: SlideTone }) {
  const dark = isDark(tone);
  const mark = dark ? "rgba(255,255,255,0.12)" : "rgba(8,168,109,0.13)";

  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: "92px 92px auto auto",
          width: 220,
          height: 220,
          border: `32px solid ${mark}`,
          borderRadius: 54,
          transform: "rotate(14deg)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -80,
          bottom: 260,
          width: 260,
          height: 260,
          borderRadius: 62,
          transform: "rotate(-18deg)",
          border: `34px solid ${mark}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 102,
          right: 102,
          bottom: 92,
          height: 2,
          background: dark ? "rgba(255,255,255,0.11)" : "rgba(7,27,20,0.08)",
        }}
      />
    </>
  );
}

function Disclaimer({ tone }: { tone: SlideTone }) {
  return (
    <div
      style={{
        position: "absolute",
        left: 86,
        right: 86,
        bottom: 44,
        color: isDark(tone) ? "rgba(255,255,255,0.5)" : "rgba(7,27,20,0.46)",
        fontSize: 18,
        lineHeight: 1.25,
        textAlign: "center",
        fontWeight: 650,
      }}
    >
      Recovery results may vary by device, storage status, and file availability.
    </div>
  );
}

function SlideCanvas({ slide, index }: { slide: Slide; index: number }) {
  const dark = isDark(slide.tone);

  return (
    <div
      data-slide-id={slide.id}
      style={{
        position: "relative",
        width: AW,
        height: AH,
        overflow: "hidden",
        background: bgFor(slide.tone),
      }}
    >
      <BackgroundMarks tone={slide.tone} />

      {slide.layout === "hero" && (
        <>
          <div style={{ position: "absolute", top: 94, left: 82, right: 82 }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 34 }}>
              <AppIcon size={136} />
            </div>
            <Caption slide={slide} />
          </div>
          <FileChip
            label="Photos"
            value="327"
            color="#ff4d63"
            tone={slide.tone}
            style={{
              left: 100,
              bottom: 500,
              transform: "rotate(-7deg)",
            }}
          />
          <FileChip
            label="Videos"
            value="391"
            color="#3d82ff"
            tone={slide.tone}
            style={{
              right: 88,
              bottom: 468,
              transform: "rotate(7deg)",
            }}
          />
          <RaisedCard
            tone={slide.tone}
            style={{
              left: 346,
              bottom: 410,
              zIndex: 5,
              padding: "20px 26px",
              transform: "rotate(-2deg)",
            }}
          >
            <div style={{ color: theme.greenDeep, fontSize: 22, fontWeight: 950 }}>Deep Scan</div>
            <div style={{ marginTop: 6, color: theme.muted, fontSize: 18, fontWeight: 800 }}>
              Ready to search
            </div>
          </RaisedCard>
          <AndroidPhone
            src={slide.src}
            alt={slide.headline}
            style={{
              position: "absolute",
              width: 536,
              left: 272,
              bottom: -276,
              zIndex: 3,
            }}
          />
        </>
      )}

      {slide.layout === "right-phone" && (
        <>
          <div style={{ position: "absolute", top: 150, left: 76, width: 570 }}>
            <Caption slide={slide} align="left" />
          </div>
          <div
            style={{
              position: "absolute",
              left: 76,
              top: 610,
              display: "flex",
              gap: 18,
            }}
          >
            {["Photos", "Videos", "Documents"].map((label) => (
              <div
                key={label}
                style={{
                  padding: "18px 22px",
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.78)",
                  border: `1px solid ${theme.line}`,
                  color: theme.greenDeep,
                  fontSize: 24,
                  fontWeight: 850,
                }}
              >
                {label}
              </div>
            ))}
          </div>
          <ScanHalo
            tone={slide.tone}
            style={{
              right: 118,
              bottom: 565,
              transform: "rotate(10deg)",
            }}
          />
          <RaisedCard
            tone={slide.tone}
            style={{
              left: 86,
              bottom: 450,
              zIndex: 4,
              transform: "rotate(-5deg)",
            }}
          >
            <div style={{ color: theme.green, fontSize: 48, fontWeight: 950, lineHeight: 1 }}>
              635
            </div>
            <div style={{ marginTop: 8, color: theme.muted, fontSize: 22, fontWeight: 850 }}>
              files scanned
            </div>
          </RaisedCard>
          <AndroidPhone
            src={slide.src}
            alt={slide.headline}
            style={{
              position: "absolute",
              width: 548,
              right: 62,
              bottom: -126,
              transform: "rotate(3deg)",
              zIndex: 3,
            }}
          />
        </>
      )}

      {slide.layout === "stack" && (
        <>
          <div style={{ position: "absolute", top: 100, left: 74, right: 74 }}>
            <Caption slide={slide} compact />
          </div>
          <div
            style={{
              position: "absolute",
              left: 156,
              right: 156,
              bottom: 155,
              height: 980,
              borderRadius: 78,
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.14)",
            }}
          />
          <FileChip
            label="Photos"
            value="327"
            color="#ff4d63"
            tone={slide.tone}
            style={{
              left: 92,
              bottom: 642,
              transform: "rotate(-8deg)",
            }}
          />
          <FileChip
            label="Videos"
            value="391"
            color="#3d82ff"
            tone={slide.tone}
            style={{
              right: 84,
              bottom: 510,
              transform: "rotate(7deg)",
            }}
          />
          <FileChip
            label="Docs"
            value="151"
            color="#f59e0b"
            tone={slide.tone}
            style={{
              left: 112,
              bottom: 338,
              transform: "rotate(5deg)",
            }}
          />
          <AndroidPhone
            src={slide.src}
            alt={slide.headline}
            style={{
              position: "absolute",
              width: 554,
              left: 263,
              bottom: 8,
              zIndex: 3,
            }}
          />
        </>
      )}

      {slide.layout === "gallery" && (
        <>
          <div style={{ position: "absolute", top: 104, left: 70, right: 70 }}>
            <Caption slide={slide} compact />
          </div>
          <FloatingPreview
            src={slide.src}
            tone={slide.tone}
            label="Photos"
            value="327"
            style={{
              left: 42,
              top: 520,
              width: 300,
              height: 226,
              borderRadius: 36,
              borderWidth: 10,
              transform: "rotate(-8deg)",
            }}
          />
          <FloatingPreview
            src={slide.src}
            tone={slide.tone}
            label="Videos"
            value="391"
            style={{
              right: 56,
              top: 436,
              width: 280,
              height: 210,
              borderRadius: 34,
              borderWidth: 10,
              transform: "rotate(8deg)",
            }}
          />
          <RaisedCard
            tone={slide.tone}
            style={{
              left: 348,
              top: 596,
              zIndex: 6,
              padding: "22px 26px",
              transform: "rotate(2deg)",
            }}
          >
            <div style={{ color: theme.greenDeep, fontSize: 30, fontWeight: 950 }}>
              Media found
            </div>
            <div style={{ marginTop: 8, color: theme.muted, fontSize: 22, fontWeight: 850 }}>
              Preview before restore
            </div>
          </RaisedCard>
          <AndroidPhone
            src="/screenshots/android/phone/en/results.png"
            alt=""
            style={{
              position: "absolute",
              width: 408,
              left: 48,
              bottom: 96,
              transform: "rotate(-5deg)",
              opacity: 0.92,
              zIndex: 2,
            }}
          />
          <AndroidPhone
            src={slide.src}
            alt={slide.headline}
            style={{
              position: "absolute",
              width: 526,
              right: 66,
              bottom: -42,
              transform: "rotate(4deg)",
              zIndex: 3,
            }}
          />
        </>
      )}

      {slide.layout === "detail" && (
        <>
          <div style={{ position: "absolute", top: 118, left: 76, right: 76 }}>
            <Caption slide={slide} />
          </div>
          <FloatingPreview
            src={slide.src}
            tone={slide.tone}
            style={{
              left: 88,
              bottom: 590,
              transform: "rotate(-8deg)",
            }}
          />
          <RaisedCard
            tone={slide.tone}
            style={{
              right: 82,
              bottom: 500,
              zIndex: 5,
              width: 250,
              transform: "rotate(6deg)",
            }}
          >
            <div style={{ color: theme.greenDeep, fontSize: 24, fontWeight: 950 }}>
              File details
            </div>
            <div style={{ marginTop: 10, color: theme.muted, fontSize: 20, fontWeight: 850 }}>
              Preview before restore
            </div>
          </RaisedCard>
          <AndroidPhone
            src={slide.src}
            alt={slide.headline}
            style={{
              position: "absolute",
              width: 500,
              left: 290,
              bottom: 70,
              zIndex: 3,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 116,
              bottom: 294,
              padding: "28px 34px",
              borderRadius: 34,
              background: theme.green,
              color: theme.white,
              fontSize: 34,
              fontWeight: 900,
              boxShadow: "0 30px 60px rgba(4,119,79,0.28)",
              zIndex: 6,
            }}
          >
            Preview first
          </div>
        </>
      )}

      {slide.layout === "badge" && (
        <>
          <div
            style={{
              position: "absolute",
              top: 92,
              left: 82,
              right: 82,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <AppIcon size={116} />
            <div
              style={{
                padding: "16px 24px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.14)",
                color: "#c9f8df",
                fontSize: 26,
                fontWeight: 850,
              }}
            >
              Android Recovery
            </div>
          </div>
          <div style={{ position: "absolute", top: 286, left: 74, right: 74 }}>
            <Caption slide={slide} />
          </div>
          <RaisedCard
            tone={slide.tone}
            style={{
              right: 82,
              bottom: 548,
              zIndex: 5,
              padding: "22px 24px",
              transform: "rotate(8deg)",
            }}
          >
            <div style={{ color: "#c9f8df", fontSize: 34, fontWeight: 950 }}>No root</div>
            <div style={{ marginTop: 6, color: "rgba(255,255,255,0.68)", fontSize: 20, fontWeight: 850 }}>
              device friendly
            </div>
          </RaisedCard>
          <FileChip
            label="Media"
            value="5"
            color="#08a86d"
            tone={slide.tone}
            style={{
              left: 84,
              bottom: 640,
              transform: "rotate(-7deg)",
            }}
          />
          <AndroidPhone
            src={slide.src}
            alt={slide.headline}
            style={{
              position: "absolute",
              width: 460,
              left: 310,
              bottom: 118,
              zIndex: 3,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 94,
              bottom: 448,
              padding: "24px 30px",
              borderRadius: 28,
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.16)",
              color: theme.white,
              fontSize: 30,
              lineHeight: 1.05,
              fontWeight: 950,
            }}
          >
            Works
            <br />
            without root
          </div>
        </>
      )}

      <div
        style={{
          position: "absolute",
          top: 42,
          left: 44,
          color: dark ? "rgba(255,255,255,0.42)" : "rgba(7,27,20,0.36)",
          fontSize: 22,
          fontWeight: 800,
        }}
      >
        {String(index + 1).padStart(2, "0")} / 06
      </div>

      {index === slides.length - 1 && <Disclaimer tone={slide.tone} />}
    </div>
  );
}

function FeatureCanvas({ slide, index }: { slide: FeatureSlide; index: number }) {
  const dark = slide.tone === "dark";

  return (
    <div
      data-slide-id={slide.id}
      style={{
        position: "relative",
        width: FGW,
        height: FGH,
        overflow: "hidden",
        background: dark ? "#062018" : "#eefbf4",
      }}
    >
      <img
        src={img(slide.src)}
        alt=""
        draggable={false}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: dark
            ? "linear-gradient(90deg, rgba(4,18,13,0.92) 0%, rgba(4,18,13,0.62) 34%, rgba(4,18,13,0.08) 74%)"
            : "linear-gradient(90deg, rgba(255,255,255,0.96) 0%, rgba(239,253,246,0.82) 36%, rgba(239,253,246,0.08) 76%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 52,
          top: 46,
          width: 438,
          color: dark ? theme.white : theme.ink,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <AppIcon size={70} />
          <div>
            <div
              style={{
                color: dark ? "#c9f8df" : theme.greenDeep,
                fontSize: 19,
                lineHeight: 1,
                fontWeight: 950,
              }}
            >
              {slide.eyebrow}
            </div>
            <div
              style={{
                marginTop: 7,
                color: dark ? "rgba(255,255,255,0.62)" : theme.muted,
                fontSize: 14,
                fontWeight: 850,
              }}
            >
              Feature screen {index + 1} / 2
            </div>
          </div>
        </div>
        <h2
          style={{
            margin: 0,
            fontSize: 54,
            lineHeight: 0.96,
            letterSpacing: 0,
            fontWeight: 950,
          }}
        >
          {slide.headline}
        </h2>
        <p
          style={{
            margin: "18px 0 0",
            maxWidth: 370,
            color: dark ? "rgba(255,255,255,0.78)" : theme.muted,
            fontSize: 22,
            lineHeight: 1.22,
            fontWeight: 750,
          }}
        >
          {slide.subline}
        </p>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            marginTop: 28,
            padding: "13px 18px",
            borderRadius: 999,
            background: dark ? "rgba(255,255,255,0.12)" : "rgba(8,168,109,0.12)",
            color: dark ? "#dff8eb" : theme.greenDeep,
            border: `1px solid ${dark ? "rgba(255,255,255,0.16)" : "rgba(8,168,109,0.18)"}`,
            fontSize: 16,
            fontWeight: 950,
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: theme.green,
              boxShadow: "0 0 0 6px rgba(8,168,109,0.16)",
            }}
          />
          Recovery results may vary
        </div>
      </div>
    </div>
  );
}

function download(dataUrl: string, filename: string) {
  const link = document.createElement("a");
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

async function captureSlide(el: HTMLElement, w: number, h: number): Promise<string> {
  const previousLeft = el.style.left;
  const previousOpacity = el.style.opacity;
  const previousZIndex = el.style.zIndex;

  el.style.left = "0px";
  el.style.opacity = "1";
  el.style.zIndex = "-1";

  const opts = {
    width: w,
    height: h,
    pixelRatio: 1,
    cacheBust: true,
    backgroundColor: "#ffffff",
  };

  // First call warms up cloned fonts/images. The second call is the clean export.
  await toPng(el, opts);
  const dataUrl = await toPng(el, opts);

  el.style.left = previousLeft || "-9999px";
  el.style.opacity = previousOpacity;
  el.style.zIndex = previousZIndex;

  return dataUrl;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function exportFilename(index: number, slide: { id: string }, locale: Locale, w: number, h: number) {
  const slug = slide.id.replace(/^\d+-/, "");
  return `${String(index + 1).padStart(2, "0")}-${slug}-${locale}-${w}x${h}.png`;
}

export default function ScreenshotsPage() {
  const exportRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [ready, setReady] = useState(false);
  const [exporting, setExporting] = useState<string | null>(null);
  const [locale, setLocale] = useState<Locale>("en");
  const [sizeIdx, setSizeIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<ActiveTab>("screenshots");
  const countLabel = useMemo(() => `${slides.length} Google Play phone screenshots`, []);
  const currentSlides = activeTab === "screenshots" ? slides : featureSlides;
  const currentSizes = activeTab === "screenshots" ? ANDROID_SIZES : FEATURE_SIZES;
  const currentSize = currentSizes[sizeIdx] ?? currentSizes[0];
  const currentW = activeTab === "screenshots" ? AW : FGW;
  const currentH = activeTab === "screenshots" ? AH : FGH;
  const currentCountLabel =
    activeTab === "screenshots"
      ? countLabel
      : `${featureSlides.length} Google Play feature screens`;

  useEffect(() => {
    preloadAllImages().then(() => setReady(true));
  }, []);

  async function exportSlideAt(index: number) {
    const node = exportRefs.current[index];
    if (!node) return;

    const size = currentSize;
    setExporting(`${index + 1}/${currentSlides.length}`);
    const dataUrl = await captureSlide(node, size.w, size.h);
    download(dataUrl, exportFilename(index, currentSlides[index], locale, size.w, size.h));
    setExporting(null);
  }

  async function exportAll() {
    const size = currentSize;

    for (let i = 0; i < currentSlides.length; i++) {
      setExporting(`${i + 1}/${currentSlides.length}`);
      const node = exportRefs.current[i];
      if (!node) continue;

      const dataUrl = await captureSlide(node, size.w, size.h);
      download(dataUrl, exportFilename(i, currentSlides[i], locale, size.w, size.h));
      await sleep(300);
    }

    setExporting(null);
  }

  if (!ready) {
    return (
      <main
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#eef4f0",
          color: theme.ink,
          fontWeight: 900,
        }}
      >
        Loading images...
      </main>
    );
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#eef4f0",
        overflowX: "hidden",
      }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          background: "rgba(255,255,255,0.94)",
          borderBottom: "1px solid rgba(7,27,20,0.1)",
          backdropFilter: "blur(16px)",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 16px",
            overflowX: "auto",
            minWidth: 0,
          }}
        >
          <span style={{ fontWeight: 900, fontSize: 14, whiteSpace: "nowrap" }}>
            Files Recovery 2026 - Screenshots
          </span>

          <div
            style={{
              display: "flex",
              gap: 4,
              background: "#edf5f1",
              borderRadius: 8,
              padding: 4,
              flexShrink: 0,
            }}
          >
            {[
              { id: "screenshots", label: "Screenshots" },
              { id: "features", label: "Feature Screens" },
            ].map((tab) => {
              const selected = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as ActiveTab);
                    setSizeIdx(0);
                    exportRefs.current = [];
                  }}
                  style={{
                    padding: "4px 14px",
                    borderRadius: 6,
                    border: "none",
                    cursor: "pointer",
                    fontSize: 12,
                    fontWeight: 800,
                    whiteSpace: "nowrap",
                    background: selected ? theme.white : "transparent",
                    color: selected ? theme.greenDeep : theme.muted,
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <select
            value={locale}
            onChange={(event) => setLocale(event.target.value as Locale)}
            style={{
              fontSize: 12,
              border: "1px solid #d9e6df",
              borderRadius: 6,
              padding: "5px 10px",
              background: theme.white,
            }}
          >
            {LOCALES.map((l) => (
              <option key={l} value={l}>
                {l.toUpperCase()}
              </option>
            ))}
          </select>

          <div
            style={{
              display: "flex",
              gap: 4,
              background: "#edf5f1",
              borderRadius: 8,
              padding: 4,
              flexShrink: 0,
            }}
          >
            <button
              style={{
                padding: "4px 14px",
                borderRadius: 6,
                border: "none",
                cursor: "default",
                fontSize: 12,
                fontWeight: 800,
                whiteSpace: "nowrap",
                background: theme.white,
                color: theme.greenDeep,
              }}
            >
              {activeTab === "screenshots" ? "Android" : "Feature Graphic"}
            </button>
          </div>

          <select
            value={sizeIdx}
            onChange={(event) => setSizeIdx(Number(event.target.value))}
            style={{
              fontSize: 12,
              border: "1px solid #d9e6df",
              borderRadius: 6,
              padding: "5px 10px",
              background: theme.white,
              flexShrink: 0,
            }}
          >
            {currentSizes.map((s, i) => (
              <option key={s.label} value={i}>
                {s.label} - {s.w}x{s.h}
              </option>
            ))}
          </select>

          <span
            style={{
              color: theme.muted,
              fontSize: 12,
              fontWeight: 800,
              whiteSpace: "nowrap",
            }}
          >
            {currentCountLabel}
          </span>
        </div>

        <div style={{ flexShrink: 0, padding: "10px 16px", borderLeft: "1px solid #d9e6df" }}>
          <button
            onClick={exportAll}
            disabled={!!exporting}
            style={{
              padding: "7px 20px",
              background: exporting ? "#93c5fd" : "#2563eb",
              color: theme.white,
              border: "none",
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 800,
              cursor: exporting ? "default" : "pointer",
              whiteSpace: "nowrap",
            }}
          >
            {exporting ? `Exporting... ${exporting}` : "Export All"}
          </button>
        </div>
      </div>

      <div
        aria-hidden
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: currentW,
          height: currentH,
          pointerEvents: "none",
        }}
      >
        {currentSlides.map((slide, index) => (
          <div
            key={`export-${slide.id}`}
            ref={(node) => {
              exportRefs.current[index] = node;
            }}
            style={{
              position: "absolute",
              left: -9999,
              top: 0,
              width: currentSize.w,
              height: currentSize.h,
            }}
          >
            {activeTab === "screenshots" ? (
              <SlideCanvas slide={slide as Slide} index={index} />
            ) : (
              <FeatureCanvas slide={slide as FeatureSlide} index={index} />
            )}
          </div>
        ))}
      </div>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
          gap: 26,
          padding: 28,
        }}
      >
        {currentSlides.map((slide, index) => (
          <article
            key={slide.id}
            style={{
              minWidth: 0,
              borderRadius: 18,
              background: "#ffffff",
              border: "1px solid rgba(7,27,20,0.09)",
              boxShadow: "0 18px 52px rgba(7,27,20,0.08)",
              overflow: "hidden",
            }}
          >
            <button
              onClick={() => exportSlideAt(index)}
              disabled={exporting !== null}
              title={`Export ${slide.id}`}
              style={{
                display: "block",
                width: "100%",
                padding: 0,
                border: 0,
                background: "#dfeae4",
                cursor: exporting ? "wait" : "pointer",
              }}
            >
              <div
                style={{
                  width: "100%",
                  aspectRatio: `${currentW}/${currentH}`,
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: currentW,
                    height: currentH,
                    transform:
                      activeTab === "screenshots"
                        ? "scale(0.25)"
                        : "scale(calc((100vw - 56px) / 1024))",
                    transformOrigin: "top left",
                  }}
                  className={activeTab === "screenshots" ? "scaled-slide" : "scaled-feature"}
                >
                  {activeTab === "screenshots" ? (
                    <SlideCanvas slide={slide as Slide} index={index} />
                  ) : (
                    <FeatureCanvas slide={slide as FeatureSlide} index={index} />
                  )}
                </div>
              </div>
            </button>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
                padding: "14px 16px",
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 900 }}>{slide.id}</div>
                <div style={{ marginTop: 3, color: theme.muted, fontSize: 12, fontWeight: 700 }}>
                  {slide.headline.replace("\n", " ")}
                </div>
              </div>
              <button
                onClick={() => exportSlideAt(index)}
                disabled={exporting !== null}
                style={{
                  flex: "0 0 auto",
                  border: `1px solid ${theme.line}`,
                  borderRadius: 10,
                  padding: "8px 11px",
                  background: "#f7fbf8",
                  color: theme.greenDeep,
                  fontSize: 12,
                  fontWeight: 900,
                  cursor: exporting ? "wait" : "pointer",
                }}
              >
                PNG
              </button>
            </div>
          </article>
        ))}
      </section>

      <style jsx global>{`
        @media (min-width: 420px) {
          .scaled-slide {
            transform: scale(0.25) !important;
          }
          .scaled-feature {
            transform: scale(0.32) !important;
          }
        }
        @media (min-width: 760px) {
          .scaled-slide {
            transform: scale(0.29) !important;
          }
          .scaled-feature {
            transform: scale(0.42) !important;
          }
        }
        @media (min-width: 1180px) {
          .scaled-slide {
            transform: scale(0.31) !important;
          }
          .scaled-feature {
            transform: scale(0.42) !important;
          }
        }
      `}</style>
    </main>
  );
}
