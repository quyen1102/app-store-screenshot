# Phase 01 — Foundation: Layout & Font

## Overview
- **Status**: ⬜ todo
- **Effort**: ~15 min
- **Goal**: Setup `layout.tsx`, `globals.css`, font (Outfit from Google Fonts), base page shell

## Context Links
- [plan.md](../plan.md)
- Next.js App Router docs: `src/app/layout.tsx`

## Requirements

### Functional
- `layout.tsx` loads `Outfit` font (weights 500, 700, 800) via `next/font/google`
- `globals.css` resets margin/padding, sets `box-sizing: border-box`, `html { font-family: 'Outfit' }`
- Base `page.tsx` stub renders `<main>Loading...</main>` (placeholder, filled in Phase 2+)

### Non-functional
- Font subset: `latin` only
- No Tailwind utility classes in page — inline styles only (per skill spec)

## Related Code Files

| File | Action |
|------|--------|
| `src/app/layout.tsx` | **CREATE** |
| `src/app/globals.css` | **CREATE** |
| `src/app/page.tsx` | **CREATE** (stub) |

## Implementation Steps

1. Create `src/app/layout.tsx`:
   ```tsx
   import { Outfit } from "next/font/google";
   import "./globals.css";
   const outfit = Outfit({ subsets: ["latin"], weight: ["500", "700", "800"] });
   export default function RootLayout({ children }: { children: React.ReactNode }) {
     return <html lang="en"><body className={outfit.className}>{children}</body></html>;
   }
   ```

2. Create `src/app/globals.css`:
   ```css
   *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
   body { -webkit-font-smoothing: antialiased; }
   ```

3. Create `src/app/page.tsx` stub — `"use client"` + `export default function ScreenshotsPage() { return <main>Loading…</main>; }`

4. Run `pnpm dev` and verify page loads at `localhost:3000`

## Success Criteria
- [ ] Page renders at localhost:3000 without errors
- [ ] Outfit font loads (check DevTools Network)
- [ ] No TypeScript errors (`pnpm typecheck`)
