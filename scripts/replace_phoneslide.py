#!/usr/bin/env python3
"""Replace PhoneSlide function with new Burst Out layout."""
import re

FILE = "/Users/devj666/Documents/WorkPlace/Personal/app-store-screenshot/src/app/page.tsx"

NEW_PHONESLIDE = '''function PhoneSlide({ cW, cH, theme, headline, label, screenshot, art, variant }: SlideProps & {
  headline: ReactNode; label: string; screenshot: string; art: string;
  variant: "hero" | "scan" | "types" | "preview" | "junk" | "contacts";
}) {
  // Phone: large, anchored bottom
  const phoneW = cW * 0.68;
  // Phone height ≈ phoneW * 2.17 (aspect 9:19.5)
  const phoneH = phoneW * 2.17;
  // Where does the phone top edge appear on slide?
  const phoneTop = cH - phoneH + cH * 0.05;

  // Per-variant art personality: w=size, ox=x-offset from center, oy=float above phoneTop, rot=degrees
  const artConfig: Record<typeof variant, { w: number; ox: number; oy: number; rot: number }> = {
    hero:     { w: cW * 0.65, ox:  cW * 0.04, oy: cW * 0.18, rot: -8 },
    scan:     { w: cW * 0.60, ox: -cW * 0.03, oy: cW * 0.14, rot:  4 },
    types:    { w: cW * 0.58, ox:  cW * 0.06, oy: cW * 0.10, rot: -5 },
    preview:  { w: cW * 0.62, ox: -cW * 0.05, oy: cW * 0.16, rot:  6 },
    junk:     { w: cW * 0.60, ox:  cW * 0.02, oy: cW * 0.12, rot:  8 },
    contacts: { w: cW * 0.56, ox: -cW * 0.04, oy: cW * 0.10, rot: -4 },
  };

  const { w: artW, ox: artOX, oy: artAbovePhone, rot: artRot } = artConfig[variant];
  const artCenterX = cW / 2 + artOX;
  const artCenterY = phoneTop - artAbovePhone;
  const artLeft = artCenterX - artW / 2;
  const artTop = artCenterY - artW / 2;

  // Pills just inside the visible phone top — on opposite side from art lean
  const pillY = phoneTop + phoneH * 0.055;

  // Prefer transparent version (-t.png), fallback to -v2.png
  const artSrc = art.replace("-v2.png", "-t.png");

  return (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", ...baseBackground(theme) }}>
      {/* Background glows */}
      <Glow style={{ width: cW * 0.9, height: cW * 0.9, left: cW * 0.05, top: cH * 0.15, background: "rgba(21,199,132,0.20)" }} />
      <Glow style={{ width: cW * 0.45, height: cW * 0.45, right: -cW * 0.1, top: cH * 0.05, background: "rgba(255,197,51,0.12)" }} />

      {/* Caption — top ~28% */}
      <Caption cW={cW} theme={theme} label={label} headline={headline}
        style={{ top: cH * 0.052, left: cW * 0.07, width: cW * 0.86, textAlign: "center" }} />

      {/* Phone — bottom anchor, z10 */}
      <AndroidPhone src={screenshot} alt={`${label} screenshot`}
        style={{
          position: "absolute", zIndex: 10,
          width: phoneW,
          left: "50%",
          bottom: -cH * 0.05,
          transform: "translateX(-50%)",
        }} />

      {/* Art — floats OVER phone, z30, drop-shadow for depth */}
      <img
        src={img(artSrc)} alt="" draggable={false}
        style={{
          position: "absolute", zIndex: 30,
          width: artW,
          height: artW,
          left: artLeft,
          top: artTop,
          transform: `rotate(${artRot}deg)`,
          objectFit: "contain",
          pointerEvents: "none",
          userSelect: "none",
          filter: "drop-shadow(0px 24px 48px rgba(0,0,0,0.60)) drop-shadow(0px 6px 16px rgba(0,0,0,0.40))",
        }}
      />

      {/* Pills — flanking the art/phone overlap */}
      {variant === "hero" && (<>
        <Pill cW={cW} theme={theme} tone="orange" style={{ left: cW * 0.07, top: pillY }}>Deep Scan</Pill>
        <Pill cW={cW} theme={theme} tone="yellow" style={{ right: cW * 0.07, top: pillY + cH * 0.07 }}>Recover</Pill>
      </>)}
      {variant === "scan" && (
        <Pill cW={cW} theme={theme} style={{ right: cW * 0.07, top: pillY }}>14 files found</Pill>
      )}
      {variant === "types" && (<>
        <Pill cW={cW} theme={theme} tone="yellow" style={{ left: cW * 0.07, top: pillY }}>Photos</Pill>
        <Pill cW={cW} theme={theme} tone="white"  style={{ left: cW * 0.07, top: pillY + cH * 0.065 }}>Documents</Pill>
      </>)}
      {variant === "preview" && (
        <Pill cW={cW} theme={theme} tone="yellow" style={{ right: cW * 0.07, top: pillY }}>Preview & Select</Pill>
      )}
      {variant === "junk" && (
        <Pill cW={cW} theme={theme} tone="orange" style={{ left: cW * 0.07, top: pillY }}>Free Space Now</Pill>
      )}
      {variant === "contacts" && (<>
        <Pill cW={cW} theme={theme} tone="yellow" style={{ right: cW * 0.07, top: pillY }}>Restore</Pill>
        <Pill cW={cW} theme={theme}               style={{ right: cW * 0.07, top: pillY + cH * 0.065 }}>Back Up</Pill>
      </>)}
    </div>
  );
}
'''

with open(FILE, "r") as f:
    content = f.read()

# Find and replace the PhoneSlide function
pattern = r'function PhoneSlide\(.*?\n\}\n'
match = re.search(pattern, content, re.DOTALL)
if match:
    start, end = match.span()
    new_content = content[:start] + NEW_PHONESLIDE + "\n" + content[end:]
    with open(FILE, "w") as f:
        f.write(new_content)
    print(f"✅ Replaced PhoneSlide ({start}-{end}) → new Burst Out layout")
    print(f"   Old length: {end - start} chars, new: {len(NEW_PHONESLIDE)} chars")
else:
    print("❌ Could not find PhoneSlide function pattern")
    # Debug
    idx = content.find("function PhoneSlide")
    print(f"   PhoneSlide starts at index: {idx}")
