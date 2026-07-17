import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Playfair_Display, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ALTX Tailors — Stitched With Love & Delivered With Care",
  description:
    "ALTX Tailors is a premium boutique offering custom tailoring for bridal wear, ethnic wear, suits, blouses, alterations and more. Stitched with love & delivered with care.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${cormorant.variable}`}>
      <body className="bg-[#f6f2e9] text-[#1b2440] antialiased">{children}</body>
    </html>
  );
}
