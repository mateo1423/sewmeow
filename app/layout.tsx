import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sewmeow.io"),
  title: {
    default: "SewMeow — sewing studio",
    template: "%s · SewMeow",
  },
  description:
    "Alterations, custom garments, repairs, and home textiles. See the process, prices, promo offers, and studio journal.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${fraunces.variable} ${outfit.variable}`}>{children}</body>
    </html>
  );
}
