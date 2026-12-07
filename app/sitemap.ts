import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/data";
import { getShareablePaths } from "@/lib/site-paths";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...getShareablePaths(), "/o-mne", "/kontakt", "/ochrana-osobnich-udaju"];
  return paths.map((path) => ({
    url: new URL(path, SITE_URL).toString(),
    // Diagnosis texts are what people search for.
    priority: path === "/" ? 1 : path.startsWith("/diagnozy/") ? 0.8 : 0.6,
  }));
}
