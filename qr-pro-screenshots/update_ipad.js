const fs = require('fs');
const path = require('path');
const ipadPath = path.join(__dirname, 'src/app/slides/ipad.tsx');
let ipadContent = fs.readFileSync(ipadPath, 'utf8');

// Replace Barcode Slide
ipadContent = ipadContent.replace(
  /id: "barcode",\s+component: \(\{ cW, cH \}\) => \{([\s\S]*?)return \([\s\S]*?<\/div>\);\s+\},/m,
  `id: "barcode",
      component: ({ cW, cH }) => {
        const fw = phoneW(cW, cH) * 110;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_ACCENT, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.25) }} />
            <Bolt size={cW * 0.35} style={{ position: "absolute", top: "5%", right: "-5%", opacity: 1.0 }} />
            <Caption cW={cW} label="Barcode" headline={<>Every Barcode<br />Supported.</>} />
            <div style={{ position: "absolute", bottom: "-5%", left: "50%", width: \`\${fw}%\`, transform: "translateX(-50%)", perspective: 2000 }}>
              <Phone isIpad src={img("/screenshots/en/scan-result.png")} alt="Barcode" style={{
                width: "100%", transform: "rotateX(15deg) scale(1.05)",
                boxShadow: "0 40px 80px rgba(0,0,0,0.5)"
              }} />
              <div style={{
                position: "absolute", top: "35%", right: "-25%", width: "60%",
                background: "rgba(255,255,255,0.9)", backdropFilter: "blur(10px)",
                padding: "20px", borderRadius: 20, boxShadow: "0 30px 60px rgba(0,0,0,0.4)",
                transform: "translateZ(80px) rotateY(-10deg)"
              }}>
                <div style={{ fontSize: cW * 0.025, fontWeight: "bold", color: "#333" }}>Barcode Detected</div>
                <div style={{ fontSize: cW * 0.015, color: "#666" }}>9780201379624</div>
              </div>
            </div>
          </div>
        );
      },`
);

// Replace History Slide
ipadContent = ipadContent.replace(
  /id: "history",\s+component: \(\{ cW, cH \}\) => \{([\s\S]*?)return \([\s\S]*?<\/div>\);\s+\},/m,
  `id: "history",
      component: ({ cW, cH }) => {
        const fw = phoneW(cW, cH) * 120;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_LIGHT, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.16) }} />
            <Bolt size={cW * 0.2} style={{ position: "absolute", top: "20%", right: "5%", opacity: 0.6 }} />
            <Caption cW={cW} label="Scan History" headline={<>Every Scan,<br />Saved.</>} />
            <div style={{ perspective: 2500, position: "absolute", bottom: "-5%", right: "-10%", width: \`\${fw}%\` }}>
              <Phone isIpad src={img("/screenshots/en/history.png")} alt="History" style={{
                width: "100%", transform: "rotateY(-10deg)",
                boxShadow: "-30px 30px 80px rgba(0,0,0,0.4)"
              }} />
            </div>
            <div style={{ position: "absolute", top: "45%", left: "5%", display: "flex", flexDirection: "column", gap: 30 }}>
              {[1, 2, 3].map((i) => (
                 <div key={i} style={{
                   background: "rgba(255,255,255,0.95)", padding: "20px 30px", borderRadius: 16,
                   boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
                   transform: \`translateX(\${i * 20}px)\`, opacity: 1 - (i-1) * 0.2
                 }}>
                   <div style={{ fontSize: cW * 0.022, fontWeight: "bold", color: "#222" }}>Product \${i}</div>
                   <div style={{ fontSize: cW * 0.015, color: "#777" }}>Scanned today</div>
                 </div>
              ))}
            </div>
          </div>
        );
      },`
);

// Replace Create QR Slide
ipadContent = ipadContent.replace(
  /id: "qr-create",\s+component: \(\{ cW, cH \}\) => \{([\s\S]*?)return \([\s\S]*?<\/div>\);\s+\},/m,
  `id: "qr-create",
      component: ({ cW, cH }) => {
        const fw = phoneW(cW, cH) * 100;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_DARK, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.22) }} />
            <div style={{ position: "absolute", top: "20%", left: "15%", opacity: 0.15, filter: "blur(15px)" }}>
               <QRCodeSVG size={cW * 0.6} color="#ffffff" />
            </div>
            <Bolt size={cW * 0.3} style={{ position: "absolute", top: "10%", left: "-4%", opacity: 0.85 }} />
            <Caption cW={cW} label="Create QR" headline={<>Make Your Own<br />QR Code.</>} />
            <div style={{ position: "absolute", bottom: "5%", left: "50%", width: \`\${fw}%\`, transform: "translateX(-50%)", perspective: 3000 }}>
               <Phone isIpad src={img("/screenshots/en/qr-create.png")} alt="Create QR" style={{
                 width: "100%", transform: "translateZ(150px) translateY(-5%)",
                 boxShadow: "0 50px 100px rgba(0,0,0,0.6)"
               }} />
            </div>
          </div>
        );
      },`
);

// Replace WiFi Slide
ipadContent = ipadContent.replace(
  /id: "wifi",\s+component: \(\{ cW, cH \}\) => \{([\s\S]*?)return \([\s\S]*?<\/div>\);\s+\},/m,
  `id: "wifi",
      component: ({ cW, cH }) => {
        const fw = phoneW(cW, cH) * 105;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_MID, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.20) }} />
            <Bolt size={cW * 0.25} style={{ position: "absolute", top: "10%", right: "-3%", opacity: 0.75 }} />
            <Caption cW={cW} label="WiFi QR" headline={<>Scan to Connect<br />WiFi.</>} />
            <div style={{ position: "absolute", bottom: "-5%", left: "50%", width: \`\${fw}%\`, transform: "translateX(-50%)", perspective: 2500 }}>
              <Phone isIpad src={img("/screenshots/en/wifi.png")} alt="WiFi" style={{
                width: "100%", transform: "rotateY(15deg) rotateZ(2deg)",
                boxShadow: "30px 40px 80px rgba(0,0,0,0.5)"
              }} />
              <div style={{
                position: "absolute", top: "20%", left: "-10%", background: "#44ff88", color: "#000",
                padding: "15px 30px", borderRadius: 40, fontSize: cW * 0.02, fontWeight: 800,
                boxShadow: "0 15px 40px rgba(68,255,136,0.5)", transform: "translateZ(60px)"
              }}>✓ Connected</div>
            </div>
          </div>
        );
      },`
);

fs.writeFileSync(ipadPath, ipadContent);
console.log('iPad further updated');
