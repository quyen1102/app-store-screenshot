// ── Slide backgrounds ─────────────────────────────────────────────────────────
export const BG_DARK  = "linear-gradient(160deg,#0a0a0f 0%,#111128 55%,#0d0d1a 100%)";
export const BG_MID   = "linear-gradient(160deg,#0f0f1e 0%,#1a1a35 60%,#0c0c18 100%)";
export const BG_LIGHT = "linear-gradient(160deg,#12122a 0%,#1e1e3f 55%,#111128 100%)";
export const BG_ACCENT= "linear-gradient(160deg,#050510 0%,#0d0d2a 50%,#181830 100%)";
export const GLOW = (opacity = 0.18) => `radial-gradient(ellipse 70% 40% at 50% 80%, rgba(100,100,255,${opacity}) 0%, transparent 70%)`;

export const IPHONE_SIZES = [
  { label: '6.9"', w: 1320, h: 2868 },
  { label: '6.5"', w: 1284, h: 2778 },
  { label: '6.3"', w: 1206, h: 2622 },
  { label: '6.1"', w: 1125, h: 2436 },
] as const;

export const IPAD_SIZES = [
  { label: 'iPad Pro 11"', w: 1668, h: 2388 },
  { label: 'iPad Pro 13"', w: 2048, h: 2732 },
] as const;

export type DeviceMode = "iphone" | "ipad";
export type SlideProps = { cW: number; cH: number };
export type SlideDef   = { id: string; component: (p: SlideProps) => React.ReactNode };

export const PATHS = [
  "/mockup.png", "/app-icon.png",
  "/screenshots/en/home.png", "/screenshots/en/scanner.png",
  "/screenshots/en/history.png", "/screenshots/en/qr-create.png",
  "/screenshots/en/wifi.png", "/screenshots/en/barcode.png",
  "/screenshots/en/web.png", "/screenshots/en/scan-result.png",
  "/ipad-mockup.png",
  "/screenshots/en/ipad/home.png", "/screenshots/en/ipad/scanner.png",
  "/screenshots/en/ipad/history.png", "/screenshots/en/ipad/qr-create.png",
  "/screenshots/en/ipad/wifi.png", "/screenshots/en/ipad/barcode.png",
  "/screenshots/en/ipad/web.png", "/screenshots/en/ipad/scan-result.png",
];

export const cache: Record<string, string> = {};

export async function preload() {
  await Promise.all(PATHS.map(async p => {
    try {
      const r = await fetch(p); const b = await r.blob();
      cache[p] = await new Promise<string>(res => {
        const fr = new FileReader(); fr.onloadend = () => res(fr.result as string); fr.readAsDataURL(b);
      });
    } catch { /* skip missing */ }
  }));
}

export function img(p: string) { return cache[p] || p; }
