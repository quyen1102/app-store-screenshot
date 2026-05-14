import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Files Recovery 2026 Screenshots",
  description: "Google Play screenshot generator for Files Recovery 2026",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
