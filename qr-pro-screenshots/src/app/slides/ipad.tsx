import React from "react";
import { SlideDef, BG_DARK, BG_MID, BG_LIGHT, BG_ACCENT, GLOW, img } from "../lib/constants";
import { ipadW, IPad } from "../components/IPad";
import { Bolt } from "../components/Bolt";
import { Caption } from "../components/Caption";
import { QRCodeSVG, BarcodeSVG, DataMatrixSVG, PDF417SVG, AztecSVG, FormatCard } from "../lib/barcode-svg";

/** QR type chips shown inside the dark callout card on the qr-create slide */
const QR_TYPES = [
  { icon: "🔗", label: "URL" },
  { icon: "📧", label: "Email" },
  { icon: "📞", label: "Phone" },
  { icon: "📶", label: "WiFi" },
  { icon: "👤", label: "vCard" },
  { icon: "✏️", label: "Text" },
];

export function makeIPadSlides(): SlideDef[] {
  return [
    // 1 – Hero
    {
      id: "hero",
      component: ({ cW, cH }) => {
        const fw = ipadW(cW, cH) * 100;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_DARK, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.22) }} />
            <Bolt size={cW * 0.45} style={{ position: "absolute", top: "4%", right: "-8%", opacity: 0.9 }} />
            <Bolt size={cW * 0.22} style={{ position: "absolute", top: "28%", left: "-5%", opacity: 0.5, transform: "scaleX(-1)" }} />
            <Caption cW={cW} label="QR Pro · Scanner" headline={<>Scan<br />Anything.<br />Instantly.</>} />
            <IPad src={img("/screenshots/en/ipad/scanner.png")} alt="Scanner" style={{
              position: "absolute", bottom: 0, left: "50%",
              width: `${fw}%`, transform: "translateX(-50%) translateY(0%)",
            }} />
          </div>
        );
      },
    },
    // 2 – QR Code scanner
    {
      id: "qr-scan",
      component: ({ cW, cH }) => {
        const fw = ipadW(cW, cH) * 100;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_MID, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.18) }} />
            <Bolt size={cW * 0.35} style={{ position: "absolute", top: "10%", left: "-6%", opacity: 0.7 }} />
            <Caption cW={cW} label="QR Code" headline={<>Point.<br />Scan.<br />Done.</>} />
            <IPad src={img("/screenshots/en/ipad/home.png")} alt="QR Scan" style={{
              position: "absolute", bottom: 0, left: "50%",
              width: `${fw}%`, transform: "translateX(-50%) translateY(0%)",
            }} />
          </div>
        );
      },
    },
    // 3 – Barcode
    {
      id: "barcode",
      component: ({ cW, cH }) => {
        const fw = ipadW(cW, cH) * 100;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_ACCENT, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.25) }} />
            <Bolt size={cW * 0.5} style={{ position: "absolute", top: "2%", right: "-10%", opacity: 1.0 }} />
            <Caption cW={cW} label="Barcode" headline={<>Every<br />Barcode<br />Supported.</>} />
            <IPad src={img("/screenshots/en/ipad/scan-result.png")} alt="Barcode" style={{
              position: "absolute", bottom: 0, left: "50%",
              width: `${fw}%`, transform: "translateX(-50%) translateY(0%)",
            }} />
          </div>
        );
      },
    },
    // 4 – Popular Formats
    {
      id: "formats",
      component: ({ cW, cH }) => {
        const barcodeW = cW * 0.35;
        const barcodeH = cW * 0.08;
        const svgLg = cW * 0.28;
        const svgMd = cW * 0.12;
        
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_DARK, overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.25) }} />
            <Bolt size={cW * 0.25} style={{ position: "absolute", top: "-2%", right: "-5%", opacity: 0.7 }} />
            
            {/* Header */}
            <div style={{ position: "relative", zIndex: 10, textAlign: "center", marginTop: cH * 0.06, marginBottom: cH * 0.05 }}>
              <div style={{ fontSize: cW * 0.025, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.45)", marginBottom: cW * 0.015 }}>Ultimate Compatibility</div>
              <div style={{ fontSize: cW * 0.075, fontWeight: 800, color: "#fff", lineHeight: 1.1 }}>Every Format.<br />Supported.</div>
            </div>

            {/* Dynamic Floating Layout */}
            <div style={{ position: "relative", zIndex: 10, width: "100%", height: cH * 0.55 }}>
              {/* QR Code - Center */}
              <div style={{ position: "absolute", top: "25%", left: "50%", transform: "translate(-50%, -50%) rotate(-4deg)", zIndex: 5 }}>
                <FormatCard label="QR Code" cardW={cW * 0.4} cardH={cW * 0.42} cW={cW}>
                  <QRCodeSVG size={svgLg} color="#fff" />
                </FormatCard>
              </div>

              {/* PDF-417 - Top Right */}
              <div style={{ position: "absolute", top: "5%", right: "8%", transform: "rotate(8deg)", zIndex: 3 }}>
                <FormatCard label="PDF-417" cardW={cW * 0.32} cardH={cW * 0.2} cW={cW}>
                  <PDF417SVG width={cW * 0.26} height={cW * 0.06} color="#fff" />
                </FormatCard>
              </div>

              {/* Code-128 - Top Left */}
              <div style={{ position: "absolute", top: "10%", left: "4%", transform: "rotate(-12deg)", zIndex: 2 }}>
                <FormatCard label="Code-128" cardW={cW * 0.3} cardH={cW * 0.18} cW={cW}>
                  <BarcodeSVG width={cW * 0.22} height={cW * 0.06} color="#fff" showText={false} type="code128" text="C128-FORMAT" />
                </FormatCard>
              </div>

              {/* Aztec - Bottom Right */}
              <div style={{ position: "absolute", top: "55%", right: "12%", transform: "rotate(-6deg)", zIndex: 6 }}>
                <FormatCard label="Aztec" cardW={cW * 0.22} cardH={cW * 0.22} cW={cW}>
                  <AztecSVG size={svgMd} color="#fff" />
                </FormatCard>
              </div>

              {/* Data Matrix - Bottom Left */}
              <div style={{ position: "absolute", top: "45%", left: "10%", transform: "rotate(10deg)", zIndex: 4 }}>
                <FormatCard label="Data Matrix" cardW={cW * 0.22} cardH={cW * 0.22} cW={cW}>
                  <DataMatrixSVG size={svgMd} color="#fff" />
                </FormatCard>
              </div>

              {/* EAN-13 - Bottom Center */}
              <div style={{ position: "absolute", top: "68%", left: "50%", transform: "translate(-50%, 0) rotate(2deg)", zIndex: 7 }}>
                <FormatCard label="EAN-13" cardW={cW * 0.35} cardH={cW * 0.16} cW={cW}>
                  <BarcodeSVG width={barcodeW * 0.8} height={barcodeH * 0.7} color="#fff" showText={false} type="ean13" text="1234567890128" />
                </FormatCard>
              </div>
            </div>

            {/* Hint text */}
            <div style={{ position: "absolute", bottom: cH * 0.2, textAlign: "center", color: "rgba(255,255,255,0.4)", fontSize: cW * 0.025, fontWeight: 600, fontStyle: "italic", zIndex: 1 }}>
              and dozens more...
            </div>
          </div>
        );
      },
    },
    // 5 – Scan History
    {
      id: "history",
      component: ({ cW, cH }) => {
        const fw = ipadW(cW, cH) * 100;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_LIGHT, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.16) }} />
            <Bolt size={cW * 0.28} style={{ position: "absolute", top: "15%", right: "2%", opacity: 0.6 }} />
            <Caption cW={cW} label="Scan History" headline={<>Every<br />Scan,<br />Saved.</>} />
            <IPad src={img("/screenshots/en/ipad/history.png")} alt="History" style={{
              position: "absolute", bottom: 0, left: "50%",
              width: `${fw}%`, transform: "translateX(-50%) translateY(0%)",
            }} />
          </div>
        );
      },
    },
    // 6 – Create QR Code
    {
      id: "qr-create",
      component: ({ cW, cH }) => {
        const fw = ipadW(cW, cH) * 100;

        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_DARK, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.22) }} />
            <Bolt size={cW * 0.4} style={{ position: "absolute", top: "5%", left: "-8%", opacity: 0.85 }} />
            <Caption cW={cW} label="Create QR" headline={<>Make Your<br />Own QR<br />Code.</>} />

            {/* ── Dark callout card: high contrast against white iPad screen ── */}
            <div style={{
              position: "absolute",
              bottom: cH * 0.03,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 20,
              width: `${fw * 0.78}%`,
              background: "rgba(10, 10, 18, 0.92)",
              border: "1px solid rgba(255,255,255,0.10)",
              borderRadius: cW * 0.04,
              padding: `${cW * 0.035}px ${cW * 0.045}px`,
              boxShadow: "0 20px 60px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.06) inset",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}>
              {/* Header row */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: cW * 0.025 }}>
                <div style={{ display: "flex", alignItems: "center", gap: cW * 0.018 }}>
                  <span style={{ fontSize: cW * 0.04 }}>✨</span>
                  <span style={{ fontSize: cW * 0.034, fontWeight: 800, color: "#ffffff", letterSpacing: "-0.01em" }}>
                    15+ QR Types
                  </span>
                </div>
                <div style={{
                  fontSize: cW * 0.022, fontWeight: 700,
                  color: "#a78bfa",
                  background: "rgba(167,139,250,0.12)",
                  border: "1px solid rgba(167,139,250,0.3)",
                  borderRadius: 999,
                  padding: `${cW * 0.008}px ${cW * 0.022}px`,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                }}>
                  Preview instantly
                </div>
              </div>

              {/* Chip grid */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: cW * 0.018 }}>
                {QR_TYPES.map(({ icon, label }) => (
                  <div key={label} style={{
                    display: "flex", alignItems: "center", gap: cW * 0.012,
                    padding: `${cW * 0.012}px ${cW * 0.026}px`,
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    fontSize: cW * 0.026,
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.8)",
                    whiteSpace: "nowrap",
                  }}>
                    <span style={{ fontSize: cW * 0.028 }}>{icon}</span>
                    <span>{label}</span>
                  </div>
                ))}
                {/* "and more" trailing chip */}
                <div style={{
                  display: "flex", alignItems: "center",
                  padding: `${cW * 0.012}px ${cW * 0.026}px`,
                  borderRadius: 999,
                  background: "rgba(167,139,250,0.10)",
                  border: "1px solid rgba(167,139,250,0.25)",
                  fontSize: cW * 0.026, fontWeight: 600,
                  color: "rgba(167,139,250,0.9)",
                  whiteSpace: "nowrap",
                }}>
                  + more
                </div>
              </div>
            </div>

            <IPad src={img("/screenshots/en/ipad/qr-create.png")} alt="Create QR" style={{
              position: "absolute", bottom: 0, left: "50%",
              width: `${fw}%`, transform: "translateX(-50%) translateY(0%)",
              zIndex: 10,
            }} />
          </div>
        );
      },
    },
    // 6 – WiFi QR
    {
      id: "wifi",
      component: ({ cW, cH }) => {
        const fw = ipadW(cW, cH) * 100;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_MID, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.20) }} />
            <Bolt size={cW * 0.32} style={{ position: "absolute", top: "8%", right: "-5%", opacity: 0.75 }} />
            <Caption cW={cW} label="WiFi QR" headline={<>Scan to<br />Connect<br />WiFi.</>} />
            <IPad src={img("/screenshots/en/ipad/wifi.png")} alt="WiFi" style={{
              position: "absolute", bottom: 0, left: "50%",
              width: `${fw}%`, transform: "translateX(-50%) translateY(0%)",
            }} />
          </div>
        );
      },
    },
    // 7 – Open website
    {
      id: "web",
      component: ({ cW, cH }) => {
        const fw = ipadW(cW, cH) * 100;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_ACCENT, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.24) }} />
            <Bolt size={cW * 0.42} style={{ position: "absolute", top: "3%", left: "-6%", opacity: 0.9 }} />
            <Caption cW={cW} label="Web Links" headline={<>Open Sites<br />in One<br />Tap.</>} />
            <IPad src={img("/screenshots/en/ipad/web.png")} alt="Web" style={{
              position: "absolute", bottom: 0, left: "50%",
              width: `${fw}%`, transform: "translateX(-50%) translateY(0%)",
            }} />
          </div>
        );
      },
    },
    // 8 – Scan result detail
    {
      id: "scan-result",
      component: ({ cW, cH }) => {
        const fw = ipadW(cW, cH) * 100;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_LIGHT, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.18) }} />
            <Bolt size={cW * 0.3} style={{ position: "absolute", top: "12%", right: "0%", opacity: 0.6 }} />
            <Caption cW={cW} label="Smart Results" headline={<>See What<br />Each Code<br />Means.</>} />
            <IPad src={img("/screenshots/en/ipad/scan-result.png")} alt="Scan Result" style={{
              position: "absolute", bottom: 0, left: "50%",
              width: `${fw}%`, transform: "translateX(-50%) translateY(0%)",
            }} />
          </div>
        );
      },
    },
    // 9 – Trust / identity slide
    {
      id: "trust",
      component: ({ cW, cH }) => {
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_DARK, overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.28) }} />
            <Bolt size={cW * 0.6} style={{ position: "absolute", top: "-5%", left: "50%", transform: "translateX(-50%)", opacity: 0.35 }} />
            <img src={img("/app-icon.png")} alt="Icon" style={{
              width: cW * 0.26, height: cW * 0.26, borderRadius: cW * 0.055,
              boxShadow: "0 8px 60px rgba(80,80,255,0.5)", position: "relative", zIndex: 10,
              marginBottom: cW * 0.06,
            }} draggable={false} />
            <div style={{ fontSize: cW * 0.10, fontWeight: 800, color: "#fff", lineHeight: 1.0, textAlign: "center", position: "relative", zIndex: 10 }}>
              QR Pro
            </div>
            <div style={{ fontSize: cW * 0.038, color: "rgba(255,255,255,0.6)", marginTop: cW * 0.025, textAlign: "center", position: "relative", zIndex: 10, lineHeight: 1.5 }}>
              Scanner &amp; Barcode<br />Built for speed.
            </div>
          </div>
        );
      },
    },
    // 10 – More features / all features pill slide
    {
      id: "more",
      component: ({ cW, cH }) => {
        const features = [
          "QR Code Scanner", "Barcode Reader", "Create QR Codes",
          "WiFi QR Connect", "Open Web Links", "Scan History",
          "Share Results", "Flashlight Support", "No Ads",
        ];
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_MID, overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.20) }} />
            <Bolt size={cW * 0.38} style={{ position: "absolute", top: "6%", right: "-6%", opacity: 0.7 }} />
            <div style={{ position: "relative", zIndex: 10, textAlign: "center", width: "88%" }}>
              <div style={{ fontSize: cW * 0.026, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", marginBottom: cW * 0.03 }}>Everything you need</div>
              <div style={{ fontSize: cW * 0.09, fontWeight: 800, color: "#fff", lineHeight: 1.0, marginBottom: cW * 0.06 }}>And<br />So Much<br />More.</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: cW * 0.022, justifyContent: "center" }}>
                {features.map(f => (
                  <div key={f} style={{
                    padding: `${cW * 0.018}px ${cW * 0.04}px`,
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.09)",
                    border: "1px solid rgba(255,255,255,0.16)",
                    fontSize: cW * 0.028,
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.85)",
                    letterSpacing: "0.02em",
                  }}>{f}</div>
                ))}
              </div>
            </div>
          </div>
        );
      },
    },
  ];
}
