import React from "react";
import { SlideDef, BG_DARK, BG_MID, BG_LIGHT, BG_ACCENT, GLOW, img } from "../lib/constants";
import { phoneW, Phone } from "../components/Phone";
import { Bolt } from "../components/Bolt";
import { Caption } from "../components/Caption";
import { QRCodeSVG, BarcodeSVG, DataMatrixSVG, PDF417SVG, AztecSVG, FormatCard } from "../lib/barcode-svg";

export function makeSlides(): SlideDef[] {
  return [
    // 1 – Hero
    {
      id: "hero",
      component: ({ cW, cH }) => {
        const fw = phoneW(cW, cH) * 100;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_DARK, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.22) }} />
            <Bolt size={cW * 0.45} style={{ position: "absolute", top: "4%", right: "-8%", opacity: 0.9 }} />
            <Bolt size={cW * 0.22} style={{ position: "absolute", top: "28%", left: "-5%", opacity: 0.5, transform: "scaleX(-1)" }} />
            <Caption cW={cW} label="QR Pro · Scanner" headline={<>Scan<br />Anything.<br />Instantly.</>} />
            <Phone src={img("/screenshots/en/scanner.png")} alt="Scanner" style={{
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
        const fw = phoneW(cW, cH) * 100;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_MID, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.18) }} />
            <Bolt size={cW * 0.35} style={{ position: "absolute", top: "10%", left: "-6%", opacity: 0.7 }} />
            <Caption cW={cW} label="QR Code" headline={<>Point.<br />Scan.<br />Done.</>} />
            <Phone src={img("/screenshots/en/home.png")} alt="QR Scan" style={{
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
        const fw = phoneW(cW, cH) * 100;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_ACCENT, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.25) }} />
            <Bolt size={cW * 0.5} style={{ position: "absolute", top: "2%", right: "-10%", opacity: 1.0 }} />
            <Caption cW={cW} label="Barcode" headline={<>Every<br />Barcode<br />Supported.</>} />
            <Phone src={img("/screenshots/en/scan-result.png")} alt="Barcode" style={{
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
        const barcodeW = cW * 0.45;
        const barcodeH = cW * 0.12;
        const svgLg = cW * 0.35;
        const svgMd = cW * 0.16;
        
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_DARK, overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.25) }} />
            <Bolt size={cW * 0.35} style={{ position: "absolute", top: "-2%", right: "-8%", opacity: 0.7 }} />
            
            {/* Header */}
            <div style={{ position: "relative", zIndex: 10, textAlign: "center", marginTop: cH * 0.06, marginBottom: cH * 0.05 }}>
              <div style={{ fontSize: cW * 0.03, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.45)", marginBottom: cW * 0.02 }}>Ultimate Compatibility</div>
              <div style={{ fontSize: cW * 0.085, fontWeight: 800, color: "#fff", lineHeight: 1.1 }}>Every Format.<br />Supported.</div>
            </div>

            {/* Dynamic Floating Layout */}
            <div style={{ position: "relative", zIndex: 10, width: "100%", height: cH * 0.5 }}>
              {/* QR Code - Center */}
              <div style={{ position: "absolute", top: "25%", left: "50%", transform: "translate(-50%, -50%) rotate(-4deg)", zIndex: 5 }}>
                <FormatCard label="QR Code" cardW={cW * 0.5} cardH={cW * 0.52} cW={cW}>
                  <QRCodeSVG size={svgLg} color="#fff" />
                </FormatCard>
              </div>

              {/* PDF-417 - Top Right */}
              <div style={{ position: "absolute", top: "5%", right: "2%", transform: "rotate(8deg)", zIndex: 3 }}>
                <FormatCard label="PDF-417" cardW={cW * 0.4} cardH={cW * 0.25} cW={cW}>
                  <PDF417SVG width={cW * 0.32} height={cW * 0.08} color="#fff" />
                </FormatCard>
              </div>

              {/* Code-128 - Top Left */}
              <div style={{ position: "absolute", top: "10%", left: "-2%", transform: "rotate(-12deg)", zIndex: 2 }}>
                <FormatCard label="Code-128" cardW={cW * 0.38} cardH={cW * 0.22} cW={cW}>
                  <BarcodeSVG width={cW * 0.28} height={cW * 0.07} color="#fff" showText={false} type="code128" text="C128-FORMAT" />
                </FormatCard>
              </div>

              {/* Aztec - Bottom Right */}
              <div style={{ position: "absolute", top: "55%", right: "8%", transform: "rotate(-6deg)", zIndex: 6 }}>
                <FormatCard label="Aztec" cardW={cW * 0.28} cardH={cW * 0.28} cW={cW}>
                  <AztecSVG size={svgMd} color="#fff" />
                </FormatCard>
              </div>

              {/* Data Matrix - Bottom Left */}
              <div style={{ position: "absolute", top: "45%", left: "6%", transform: "rotate(10deg)", zIndex: 4 }}>
                <FormatCard label="Data Matrix" cardW={cW * 0.28} cardH={cW * 0.28} cW={cW}>
                  <DataMatrixSVG size={svgMd} color="#fff" />
                </FormatCard>
              </div>

              {/* EAN-13 - Bottom Center */}
              <div style={{ position: "absolute", top: "68%", left: "50%", transform: "translate(-50%, 0) rotate(2deg)", zIndex: 7 }}>
                <FormatCard label="EAN-13" cardW={cW * 0.45} cardH={cW * 0.2} cW={cW}>
                  <BarcodeSVG width={barcodeW * 0.8} height={barcodeH * 0.7} color="#fff" showText={false} type="ean13" text="1234567890128" />
                </FormatCard>
              </div>
            </div>

            {/* Hint text */}
            <div style={{ position: "absolute", bottom: cH * 0.2, textAlign: "center", color: "rgba(255,255,255,0.4)", fontSize: cW * 0.035, fontWeight: 600, fontStyle: "italic", zIndex: 1 }}>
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
        const fw = phoneW(cW, cH) * 100;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_LIGHT, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.16) }} />
            <Bolt size={cW * 0.28} style={{ position: "absolute", top: "15%", right: "2%", opacity: 0.6 }} />
            <Caption cW={cW} label="Scan History" headline={<>Every<br />Scan,<br />Saved.</>} />
            <Phone src={img("/screenshots/en/history.png")} alt="History" style={{
              position: "absolute", bottom: 0, left: "50%",
              width: `${fw}%`, transform: "translateX(-50%) translateY(0%)",
            }} />
          </div>
        );
      },
    },
    // 5 – Create QR Code
    {
      id: "qr-create",
      component: ({ cW, cH }) => {
        const fw = phoneW(cW, cH) * 100;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_DARK, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.22) }} />
            <Bolt size={cW * 0.4} style={{ position: "absolute", top: "5%", left: "-8%", opacity: 0.85 }} />
            <Caption cW={cW} label="Create QR" headline={<>Make Your<br />Own QR<br />Code.</>} />
            <Phone src={img("/screenshots/en/qr-create.png")} alt="Create QR" style={{
              position: "absolute", bottom: 0, left: "50%",
              width: `${fw}%`, transform: "translateX(-50%) translateY(0%)",
            }} />
          </div>
        );
      },
    },
    // 6 – WiFi QR
    {
      id: "wifi",
      component: ({ cW, cH }) => {
        const fw = phoneW(cW, cH) * 100;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_MID, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.20) }} />
            <Bolt size={cW * 0.32} style={{ position: "absolute", top: "8%", right: "-5%", opacity: 0.75 }} />
            <Caption cW={cW} label="WiFi QR" headline={<>Scan to<br />Connect<br />WiFi.</>} />
            <Phone src={img("/screenshots/en/web.png")} alt="WiFi" style={{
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
        const fw = phoneW(cW, cH) * 100;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_ACCENT, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.24) }} />
            <Bolt size={cW * 0.42} style={{ position: "absolute", top: "3%", left: "-6%", opacity: 0.9 }} />
            <Caption cW={cW} label="Web Links" headline={<>Open Sites<br />in One<br />Tap.</>} />
            <Phone src={img("/screenshots/en/qr-create.png")} alt="Web" style={{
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
        const fw = phoneW(cW, cH, 0.74) * 100;
        const fw2 = phoneW(cW, cH, 0.62) * 100;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_LIGHT, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.18) }} />
            <Bolt size={cW * 0.3} style={{ position: "absolute", top: "12%", right: "0%", opacity: 0.6 }} />
            <Caption cW={cW} label="Smart Results" headline={<>See What<br />Each Code<br />Means.</>} />
            {/* Two phones layered – back: WiFi result, front: SMS/Email result */}
            <Phone src={img("/screenshots/en/wifi.png")} alt="back" style={{
              position: "absolute", bottom: 0, left: "-8%",
              width: `${fw2}%`, transform: "rotate(-5deg) translateY(-2%)",
              opacity: 0.55,
            }} />
            <Phone src={img("/screenshots/en/barcode.png")} alt="Result" style={{
              position: "absolute", bottom: 0, right: "-4%",
              width: `${fw}%`, transform: "translateY(0%)",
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
