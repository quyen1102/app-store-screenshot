# Phase 03 – Visual QA

## Steps

1. Open browser at `http://localhost:3000`
2. Navigate to iPad slide `06-qr-create-1668x2388`
3. Check:
   - [ ] Pills render on both sides of iPad, not overlapping iPad frame
   - [ ] Pills don't overlap Caption text (top-left)
   - [ ] Callout bubble is centered, arrow points downward toward iPad
   - [ ] Text is readable at 1668x2388 resolution
   - [ ] No overflow/clipping at slide edges
4. If misaligned: tweak `top %` and side gap in phase-02 positions
5. Run `npm run build` to confirm no TypeScript errors

## Success Criteria
- Slide looks polished and marketing-ready
- 6 pills visible (3 left, 3 right)
- Callout bubble clearly readable
- No layout breakage on 13" iPad size (2048x2732) — scale proportional via cW/cH
