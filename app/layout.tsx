import type { Metadata, Viewport } from "next";
import Layout from "@/components/Layout";
import { SITE_URL } from "@/content/data";
import { pageMetadata } from "@/lib/seo";
import "./globals.css";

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
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="cs">
      <body className="flex min-h-screen flex-col antialiased">
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
