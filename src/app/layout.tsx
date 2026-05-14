import { Outfit } from "next/font/google";
import "./globals.css";
import type { Metadata } from "next";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "File Recovery 2026 — Screenshot Generator",
  description: "Google Play Store screenshot generator for File Recovery 2026 Android app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={outfit.className}>{children}</body>
    </html>
  );
}
