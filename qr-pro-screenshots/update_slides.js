const fs = require('fs');
const path = require('path');

const iphonePath = path.join(__dirname, 'src/app/slides/iphone.tsx');
const ipadPath = path.join(__dirname, 'src/app/slides/ipad.tsx');

let iphoneContent = fs.readFileSync(iphonePath, 'utf8');

// Replace Hero Slide
iphoneContent = iphoneContent.replace(
  /id: "hero",\s+component: \(\{ cW, cH \}\) => \{([\s\S]*?)return \([\s\S]*?<\/div>\);\s+\},/m,
  `id: "hero",
      component: ({ cW, cH }) => {
        const fw = phoneW(cW, cH) * 100;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_DARK, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.22) }} />
            <Bolt size={cW * 0.45} style={{ position: "absolute", top: "4%", right: "-8%", opacity: 0.9 }} />
            <Bolt size={cW * 0.22} style={{ position: "absolute", top: "28%", left: "-5%", opacity: 0.5, transform: "scaleX(-1)" }} />
            <Caption cW={cW} label="QR Pro · Scanner" headline={<>Scan<br />Anything.<br />Instantly.</>} />
            <div style={{ position: "absolute", bottom: "-10%", left: "50%", width: \`\${fw}%\`, transform: "translateX(-50%)", perspective: 2000, display: 'flex', justifyContent: 'center' }}>
              <Phone src={img("/screenshots/en/scan-result.png")} alt="Background" style={{
                position: "absolute", top: "10%", left: "-15%", width: "90%",
                transform: "rotateX(20deg) rotateY(-25deg) rotateZ(-5deg)",
                opacity: 0.4, filter: "blur(4px)"
              }} />
              <Phone src={img("/screenshots/en/scanner.png")} alt="Scanner" style={{
                position: "relative", zIndex: 10, width: "100%",
                transform: "rotateX(15deg) rotateY(-15deg)",
                boxShadow: "-20px 40px 80px rgba(0,0,0,0.6)"
              }} />
            </div>
          </div>
        );
      },`
);

// Replace Scanner Slide
iphoneContent = iphoneContent.replace(
  /id: "qr-scan",\s+component: \(\{ cW, cH \}\) => \{([\s\S]*?)return \([\s\S]*?<\/div>\);\s+\},/m,
  `id: "qr-scan",
      component: ({ cW, cH }) => {
        const fw = phoneW(cW, cH) * 150;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_MID, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.18) }} />
            <Bolt size={cW * 0.35} style={{ position: "absolute", top: "10%", left: "-6%", opacity: 0.7 }} />
            <Caption cW={cW} label="QR Code" headline={<>Point.<br />Scan.<br />Done.</>} />
            <Phone src={img("/screenshots/en/home.png")} alt="QR Scan" style={{
              position: "absolute", bottom: "-15%", left: "50%",
              width: \`\${fw}%\`, transform: "translateX(-50%) translateY(0%)",
            }} />
            <div style={{
              position: "absolute", top: "60%", left: "0", right: "0", height: 4,
              background: "#44ff88", boxShadow: "0 0 20px #44ff88, 0 0 40px #44ff88",
              zIndex: 20
            }} />
          </div>
        );
      },`
);

// Replace Barcode Slide
iphoneContent = iphoneContent.replace(
  /id: "barcode",\s+component: \(\{ cW, cH \}\) => \{([\s\S]*?)return \([\s\S]*?<\/div>\);\s+\},/m,
  `id: "barcode",
      component: ({ cW, cH }) => {
        const fw = phoneW(cW, cH) * 100;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_ACCENT, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.25) }} />
            <Bolt size={cW * 0.5} style={{ position: "absolute", top: "2%", right: "-10%", opacity: 1.0 }} />
            <Caption cW={cW} label="Barcode" headline={<>Every<br />Barcode<br />Supported.</>} />
            <div style={{ position: "absolute", bottom: "-5%", left: "50%", width: \`\${fw}%\`, transform: "translateX(-50%)", perspective: 1500 }}>
              <Phone src={img("/screenshots/en/scan-result.png")} alt="Barcode" style={{
                width: "100%", transform: "rotateX(15deg) scale(1.05)",
                boxShadow: "0 30px 60px rgba(0,0,0,0.4)"
              }} />
              <div style={{
                position: "absolute", top: "30%", right: "-30%", width: "70%",
                background: "rgba(255,255,255,0.9)", backdropFilter: "blur(10px)",
                padding: "15px", borderRadius: 16, boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                transform: "translateZ(50px) rotateY(-10deg)"
              }}>
                <div style={{ fontSize: cW * 0.03, fontWeight: "bold", color: "#333" }}>Barcode Detected</div>
                <div style={{ fontSize: cW * 0.02, color: "#666" }}>9780201379624</div>
              </div>
            </div>
          </div>
        );
      },`
);

// Replace History Slide
iphoneContent = iphoneContent.replace(
  /id: "history",\s+component: \(\{ cW, cH \}\) => \{([\s\S]*?)return \([\s\S]*?<\/div>\);\s+\},/m,
  `id: "history",
      component: ({ cW, cH }) => {
        const fw = phoneW(cW, cH) * 120;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_LIGHT, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.16) }} />
            <Bolt size={cW * 0.28} style={{ position: "absolute", top: "15%", right: "2%", opacity: 0.6 }} />
            <Caption cW={cW} label="Scan History" headline={<>Every<br />Scan,<br />Saved.</>} />
            <div style={{ perspective: 1500, position: "absolute", bottom: "-5%", right: "-20%", width: \`\${fw}%\` }}>
              <Phone src={img("/screenshots/en/history.png")} alt="History" style={{
                width: "100%", transform: "rotateY(-10deg)",
                boxShadow: "-20px 20px 60px rgba(0,0,0,0.3)"
              }} />
            </div>
            <div style={{ position: "absolute", top: "45%", left: "8%", display: "flex", flexDirection: "column", gap: 20 }}>
              {[1, 2, 3].map((i) => (
                 <div key={i} style={{
                   background: "rgba(255,255,255,0.95)", padding: "12px 20px", borderRadius: 12,
                   boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                   transform: \`translateX(\${i * 15}px)\`, opacity: 1 - (i-1) * 0.2
                 }}>
                   <div style={{ fontSize: cW * 0.03, fontWeight: "bold", color: "#222" }}>Product \${i}</div>
                   <div style={{ fontSize: cW * 0.02, color: "#777" }}>Scanned today</div>
                 </div>
              ))}
            </div>
          </div>
        );
      },`
);

// Replace Create QR Slide
iphoneContent = iphoneContent.replace(
  /id: "qr-create",\s+component: \(\{ cW, cH \}\) => \{([\s\S]*?)return \([\s\S]*?<\/div>\);\s+\},/m,
  `id: "qr-create",
      component: ({ cW, cH }) => {
        const fw = phoneW(cW, cH) * 90;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_DARK, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.22) }} />
            <div style={{ position: "absolute", top: "20%", left: "10%", opacity: 0.15, filter: "blur(10px)" }}>
               <QRCodeSVG size={cW * 0.8} color="#ffffff" />
            </div>
            <Bolt size={cW * 0.4} style={{ position: "absolute", top: "5%", left: "-8%", opacity: 0.85 }} />
            <Caption cW={cW} label="Create QR" headline={<>Make Your<br />Own QR<br />Code.</>} />
            <div style={{ position: "absolute", bottom: "5%", left: "50%", width: \`\${fw}%\`, transform: "translateX(-50%)", perspective: 2000 }}>
               <Phone src={img("/screenshots/en/qr-create.png")} alt="Create QR" style={{
                 width: "100%", transform: "translateZ(100px) translateY(-5%)",
                 boxShadow: "0 40px 80px rgba(0,0,0,0.5)"
               }} />
            </div>
          </div>
        );
      },`
);

// Replace WiFi Slide
iphoneContent = iphoneContent.replace(
  /id: "wifi",\s+component: \(\{ cW, cH \}\) => \{([\s\S]*?)return \([\s\S]*?<\/div>\);\s+\},/m,
  `id: "wifi",
      component: ({ cW, cH }) => {
        const fw = phoneW(cW, cH) * 95;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_MID, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.20) }} />
            <Bolt size={cW * 0.32} style={{ position: "absolute", top: "8%", right: "-5%", opacity: 0.75 }} />
            <Caption cW={cW} label="WiFi QR" headline={<>Scan to<br />Connect<br />WiFi.</>} />
            <div style={{ position: "absolute", bottom: "-5%", left: "50%", width: \`\${fw}%\`, transform: "translateX(-50%)", perspective: 1500 }}>
              <Phone src={img("/screenshots/en/wifi.png")} alt="WiFi" style={{
                width: "100%", transform: "rotateY(15deg) rotateZ(2deg)",
                boxShadow: "20px 30px 60px rgba(0,0,0,0.4)"
              }} />
              <div style={{
                position: "absolute", top: "20%", left: "-15%", background: "#44ff88", color: "#000",
                padding: "10px 20px", borderRadius: 30, fontSize: cW * 0.03, fontWeight: 800,
                boxShadow: "0 10px 30px rgba(68,255,136,0.5)", transform: "translateZ(40px)"
              }}>✓ Connected</div>
            </div>
          </div>
        );
      },`
);

fs.writeFileSync(iphonePath, iphoneContent);
console.log('iPhone updated');

// Now update iPad
let ipadContent = fs.readFileSync(ipadPath, 'utf8');

// Replace Hero Slide
ipadContent = ipadContent.replace(
  /id: "hero",\s+component: \(\{ cW, cH \}\) => \{([\s\S]*?)return \([\s\S]*?<\/div>\);\s+\},/m,
  `id: "hero",
      component: ({ cW, cH }) => {
        const fw = phoneW(cW, cH) * 110;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_DARK, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.22) }} />
            <Bolt size={cW * 0.35} style={{ position: "absolute", top: "10%", right: "-4%", opacity: 0.9 }} />
            <Bolt size={cW * 0.15} style={{ position: "absolute", top: "35%", left: "-2%", opacity: 0.5, transform: "scaleX(-1)" }} />
            <Caption cW={cW} label="QR Pro · Scanner" headline={<>Scan Anything.<br />Instantly.</>} />
            <div style={{ position: "absolute", bottom: "-10%", left: "50%", width: \`\${fw}%\`, transform: "translateX(-50%)", perspective: 3000, display: 'flex', justifyContent: 'center' }}>
              <Phone isIpad src={img("/screenshots/en/scan-result.png")} alt="Background" style={{
                position: "absolute", top: "5%", left: "-10%", width: "95%",
                transform: "rotateX(15deg) rotateY(-20deg) rotateZ(-3deg)",
                opacity: 0.4, filter: "blur(6px)"
              }} />
              <Phone isIpad src={img("/screenshots/en/scanner.png")} alt="Scanner" style={{
                position: "relative", zIndex: 10, width: "100%",
                transform: "rotateX(10deg) rotateY(-10deg)",
                boxShadow: "-30px 50px 100px rgba(0,0,0,0.7)"
              }} />
            </div>
          </div>
        );
      },`
);

// Replace Scanner Slide
ipadContent = ipadContent.replace(
  /id: "qr-scan",\s+component: \(\{ cW, cH \}\) => \{([\s\S]*?)return \([\s\S]*?<\/div>\);\s+\},/m,
  `id: "qr-scan",
      component: ({ cW, cH }) => {
        const fw = phoneW(cW, cH) * 140;
        return (
          <div style={{ width: "100%", height: "100%", position: "relative", background: BG_MID, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: GLOW(0.18) }} />
            <Bolt size={cW * 0.25} style={{ position: "absolute", top: "15%", left: "-3%", opacity: 0.7 }} />
            <Caption cW={cW} label="QR Code" headline={<>Point. Scan. Done.</>} />
            <Phone isIpad src={img("/screenshots/en/home.png")} alt="QR Scan" style={{
              position: "absolute", bottom: "-15%", left: "50%",
              width: \`\${fw}%\`, transform: "translateX(-50%)",
            }} />
            <div style={{
              position: "absolute", top: "65%", left: "0", right: "0", height: 6,
              background: "#44ff88", boxShadow: "0 0 30px #44ff88, 0 0 60px #44ff88",
              zIndex: 20
            }} />
          </div>
        );
      },`
);

fs.writeFileSync(ipadPath, ipadContent);
console.log('iPad updated');
