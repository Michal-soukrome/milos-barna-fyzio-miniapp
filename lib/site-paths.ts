import { BODY_PARTS, DIAGNOSES, SITUATIONS, UNKNOWN_PART } from "@/content/data";

/** Every content page that may be shared (QR code / e-mail). */
export function getShareablePaths(): string[] {
  return [
    ...SITUATIONS.flatMap((s) => [
      `/${s.slug}`,
      ...[...BODY_PARTS, UNKNOWN_PART].map((p) => `/${s.slug}/${p.slug}`),
    ]),
    ...new Set(DIAGNOSES.flatMap((d) => (d.page ? [`/diagnozy/${d.page}`] : []))),
  ];
}

/** E-mail sharing shows only when Resend is configured (read at build time). */
export const isEmailConfigured = Boolean(
  process.env.RESEND_API_KEY && process.env.SEND_FROM_EMAIL && process.env.APP_URL,
);
