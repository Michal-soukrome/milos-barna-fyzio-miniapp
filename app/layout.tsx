import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Next, Fraunces } from "next/font/google";
import Layout from "@/components/Layout";
import { SITE_URL } from "@/content/data";
import { pageMetadata } from "@/lib/seo";
import "./globals.css";

// Fonts are downloaded at build time and served from this site (no requests to Google).
// Atkinson Hyperlegible was designed by the Braille Institute for low-vision readers.
// Next has no metric overrides for Atkinson Next, so we name the fallback ourselves.
const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin", "latin-ext"],
  variable: "--font-atkinson",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Segoe UI", "Arial", "sans-serif"],
});
// Only the weight axis: Fraunces' extra axes (opsz, SOFT) would double the download.
const fraunces = Fraunces({ subsets: ["latin", "latin-ext"], variable: "--font-fraunces", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata(
    "MUDr. Miloš Barna | Srozumitelně před zákrokem i po něm",
    "Ortoped MUDr. Miloš Barna, Ph.D. – srozumitelné informace o diagnózách kolene, kyčle a ramene, před operací i po ní.",
  ),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f6f3ec",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="cs" className={`${atkinson.variable} ${fraunces.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
