# UI Review Report - App Store Screenshot Generator

Date: 2026-05-14
Reviewed URL: http://localhost:3002
Scope: 8 Android phone screenshots, 2 Google Play feature graphics, desktop preview, mobile preview.
Skill used: ui-review / StyleSeed checklist.

## Verdict

Needs Improvement.

The visual direction is clear: premium dark recovery-tool branding, strong app screenshot mockups, high contrast surfaces, and consistent product naming. However, the current Android screenshot composition has a major readability regression: slides 1 through 6 place the phone mockup above the headline layer, hiding the primary marketing copy. As generated store screenshots, these assets would underperform because the user can inspect the app UI but cannot read the message on most slides.

## Visual Assessment

The set has a coherent dark purple/green recovery-app identity. The phone frame treatment is polished, the app screenshots feel concrete, and the feature graphics are cleaner than the Android set. Slide 7 and slide 8 are the strongest Android slides because their message is readable and the focal object has breathing room.

The weak point is hierarchy. On slides 1-6, decorative art, text, and phone mockups compete for the same vertical space. Because the phone is rendered with `zIndex: 2` and large widths around 72-84%, it visually covers the headline areas. The result looks premium at a glance but fails the core App Store screenshot job: one benefit per image, readable in a fast swipe.

## Prioritized Issues

### P0 - Primary copy is hidden behind phone mockups on slides 1-6

References:
- `src/app/page.tsx:144` and `src/app/page.tsx:148`
- `src/app/page.tsx:164` and `src/app/page.tsx:168`
- `src/app/page.tsx:185` and `src/app/page.tsx:189`
- `src/app/page.tsx:204` and `src/app/page.tsx:208`
- `src/app/page.tsx:227` and `src/app/page.tsx:231`
- `src/app/page.tsx:247` and `src/app/page.tsx:251`

Observed:
- Slide 1 only shows the label; "Your files come back." is covered.
- Slide 2 shows only the left edge of "Every corner. Every file."
- Slide 3 shows the label and fragments of headline at the right edge.
- Slide 4, 5, and 6 have the same occlusion pattern.

Concrete fix:
- Reserve a fixed text-safe zone per screenshot before placing the phone.
- Keep headline `zIndex` above decorative art but avoid layering it under the phone.
- For phone-led slides, either reduce phone width by 10-18%, move the phone lower, or move copy to a top/bottom band that never intersects the phone bounds.
- Add a composition helper such as `TextBlock` plus layout variants: `topLeftPhoneBottom`, `topRightPhoneBottom`, `centerObjectNoPhone`.

### P1 - Design token discipline is partial and mostly inline

References:
- `src/app/page.tsx:10`
- `src/app/page.tsx:74`
- `src/app/page.tsx:159`
- `src/app/page.tsx:200`
- `src/app/page.tsx:342`
- `src/app/page.tsx:384`
- `src/app/page.tsx:501`

Observed:
- A local `T` object exists, which is good, but many colors, gradients, shadows, radii, borders, and opacities are hardcoded inline.
- This makes the screenshot system difficult to tune consistently and conflicts with StyleSeed's token-first review expectation.

Concrete fix:
- Promote repeated values into semantic tokens: `surface.canvas`, `surface.toolbar`, `text.primary`, `text.muted`, `brand.accent`, `border.subtle`, `shadow.phone`, `radius.card`, `radius.control`.
- Move repeated slide typography and caption spacing into reusable primitives.
- Keep per-slide gradients as named art-direction tokens instead of raw inline strings.

### P1 - Mobile toolbar controls are below recommended touch size

References:
- `src/app/page.tsx:473`
- `src/app/page.tsx:519`
- `src/app/page.tsx:529`

Observed:
- Mobile measured control heights: tab buttons are about 24px, select is 26px, Export All is 28px.
- The toolbar does not horizontally overflow, but the visible controls are cramped on a 390px viewport and the tab rail is partially clipped behind the fixed export area.

Concrete fix:
- Use minimum 44px touch targets for mobile toolbar controls.
- Let the toolbar wrap into two rows on narrow screens or move Export All into the scrollable control row.
- Add responsive CSS instead of fixed inline paddings for toolbar controls.

### P1 - Keyboard focus state is not intentionally styled

References:
- `src/app/page.tsx:473`
- `src/app/page.tsx:529`

Observed:
- Buttons rely on browser/default focus behavior. The computed first button outline was effectively `none`.
- This is a functional accessibility miss for keyboard users.

Concrete fix:
- Add visible `:focus-visible` styles through class names or CSS modules.
- Use a clear ring token, for example a 2px accent ring with offset against the dark toolbar.

### P2 - Typography scales by canvas width with no semantic type ramp

References:
- `src/app/page.tsx:101`
- `src/app/page.tsx:107`
- `src/app/page.tsx:268`
- `src/app/page.tsx:297`
- `src/app/page.tsx:301`
- `src/app/page.tsx:395`

Observed:
- Screenshot typography uses `cW * ratio`, which is predictable for export canvas sizes but does not encode a reusable hierarchy.
- The preview UI also has small labels that become hard to read on mobile.

Concrete fix:
- Keep export typography canvas-relative if needed, but wrap it in named type tokens: `captionLabel`, `screenshotHeadline`, `featureTitle`, `featureBody`.
- For preview chrome, use real CSS text sizes and responsive rules independent of screenshot canvas math.

### P2 - Feature graphics are readable, but overly dependent on one purple theme

References:
- `src/app/page.tsx:342`
- `src/app/page.tsx:384`

Observed:
- FG Power is visually strong and readable.
- FG Trust is clean, but both feature graphics rely heavily on dark purple gradients and purple pill surfaces.

Concrete fix:
- Keep purple as the brand base, but introduce a stronger secondary green recovery signal in one feature graphic.
- Increase visual distinction between the two feature graphics: one performance/power composition, one trust/safety composition with lighter neutral contrast or green recovery accents.

## Open Questions

1. Are the Android screenshots intended to prioritize the app UI over marketing copy, or should every slide be readable as a store carousel benefit at thumbnail size?
2. Is StyleSeed token integration expected in this repo, or is this generator allowed to keep a self-contained token object?
3. Should the preview/admin UI itself be production-grade accessible, or is the accessibility requirement mainly for generated screenshot assets?

## Captured Evidence

Temporary review captures were saved under `/tmp/ui-review-app-store`:
- `android-contact-sheet.png`
- `fg-contact-sheet.png`
- `android-mobile.png`

