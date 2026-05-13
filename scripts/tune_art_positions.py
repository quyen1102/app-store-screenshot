#!/usr/bin/env python3
"""Tune artConfig values in PhoneSlide for proper Burst Out positioning."""
import re

FILE = "/Users/devj666/Documents/WorkPlace/Personal/app-store-screenshot/src/app/page.tsx"

OLD = '''  // Per-variant art personality: w=size, ox=x-offset from center, oy=float above phoneTop, rot=degrees
  const artConfig: Record<typeof variant, { w: number; ox: number; oy: number; rot: number }> = {
    hero:     { w: cW * 0.65, ox:  cW * 0.04, oy: cW * 0.18, rot: -8 },
    scan:     { w: cW * 0.60, ox: -cW * 0.03, oy: cW * 0.14, rot:  4 },
    types:    { w: cW * 0.58, ox:  cW * 0.06, oy: cW * 0.10, rot: -5 },
    preview:  { w: cW * 0.62, ox: -cW * 0.05, oy: cW * 0.16, rot:  6 },
    junk:     { w: cW * 0.60, ox:  cW * 0.02, oy: cW * 0.12, rot:  8 },
    contacts: { w: cW * 0.56, ox: -cW * 0.04, oy: cW * 0.10, rot: -4 },
  };'''

# Adjust: oy is how many px ABOVE phoneTop the art CENTER sits
# Goal: art center at ~55-60% of slide height → phoneTop ≈ cH*0.38 (phone 68% wide → H≈1473px → top at ~447px = 23% of 1920)
# Actually phoneTop = cH - phoneH + cH*0.05 = 1920 - 1474 + 96 = 542 → 28% of slide
# We want art center at ~50% → artCenterY = 0.50*cH = 960 → oy = phoneTop - artCenterY = 542 - 960 = -418 (below phone!)
# So we need NEGATIVE oy (art center BELOW phoneTop) to position in the middle
# Let's redefine: oy = how far BELOW phoneTop the art center sits (positive = below, which is on the phone)
# art center Y = phoneTop + oy
# For art to overlap phone top 25%: oy = phoneH * 0.12 ≈ 177px

NEW = '''  // Per-variant art personality: w=size, ox=x-offset from center, oy=art center below phoneTop, rot=degrees
  // oy POSITIVE = art center is oy pixels BELOW the phone's top edge (overlapping phone top area)
  const artConfig: Record<typeof variant, { w: number; ox: number; oy: number; rot: number }> = {
    hero:     { w: cW * 0.55, ox:  cW * 0.03, oy: phoneH * 0.10, rot: -8 }, // center-right, overlaps phone top 10%
    scan:     { w: cW * 0.52, ox: -cW * 0.02, oy: phoneH * 0.08, rot:  4 }, // slight left
    types:    { w: cW * 0.50, ox:  cW * 0.05, oy: phoneH * 0.06, rot: -5 }, // right lean, compact
    preview:  { w: cW * 0.54, ox: -cW * 0.04, oy: phoneH * 0.12, rot:  6 }, // left, hand overlaps more
    junk:     { w: cW * 0.52, ox:  cW * 0.02, oy: phoneH * 0.09, rot:  8 }, // center-right
    contacts: { w: cW * 0.48, ox: -cW * 0.03, oy: phoneH * 0.07, rot: -4 }, // left, smaller
  };'''

with open(FILE, "r") as f:
    content = f.read()

if OLD in content:
    new_content = content.replace(OLD, NEW)
    # Also fix artCenterY calculation (now oy means below phoneTop, not above)
    new_content = new_content.replace(
        "  const artCenterY = phoneTop - artAbovePhone;",
        "  const artCenterY = phoneTop + artAbovePhone; // art center is oy below phoneTop (overlapping phone top)"
    )
    with open(FILE, "w") as f:
        f.write(new_content)
    print("✅ artConfig tuned — art now overlaps phone top naturally")
else:
    print("❌ Pattern not found — checking file content...")
    idx = content.find("artConfig")
    print(f"artConfig at index: {idx}")
    print(content[idx:idx+300])
