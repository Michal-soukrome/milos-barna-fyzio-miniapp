import type { Metadata } from "next";

const SITE_NAME = "MUDr. Miloš Barna, Ph.D.";

/**
 * Page title + description, also used for link previews (WhatsApp, Messenger…).
 * Next replaces – not merges – a parent's `openGraph`, so every page builds the
 * full object here, including the shared preview image (app/opengraph-image.tsx).
 */
export function pageMetadata(
  title: string,
  description: string,
  type: "website" | "article" = "website",
): Metadata {
  return {
    title,
    description,
    openGraph: {
      type,
      locale: "cs_CZ",
      siteName: SITE_NAME,
      title,
      description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: { card: "summary_large_image" },
  };
}
