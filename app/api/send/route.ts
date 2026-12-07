import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@vercel/firewall";
import { getShareablePaths } from "@/lib/site-paths";

// Sends a link-only e-mail to one of the site's own pages via Resend.
// Abuse controls: only known paths, 2 KB body limit, honeypot field,
// Vercel Firewall rate limit "patient-guide-email" (fails closed on Vercel).

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_REQUEST_BYTES = 2048;

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: NextRequest) {
  const rateLimited = await checkEmailRateLimit(req);
  if (rateLimited) return rateLimited;

  const rawBody = await readRequestBody(req);
  if (rawBody === null) return fail("Požadavek je příliš velký.", 413);

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return fail("Požadavek musí obsahovat platná data.", 400);
  }
  if (typeof body !== "object" || body === null) return fail("Požadavek musí obsahovat platná data.", 400);

  const { email, path, website } = body as Record<string, unknown>;

  if (typeof email !== "string" || email.length > 254 || !EMAIL_RE.test(email.trim())) {
    return fail("Zadejte platnou e-mailovou adresu.", 400);
  }
  if (typeof path !== "string" || !getShareablePaths().includes(path)) {
    return fail("Neznámá stránka.", 400);
  }
  if (typeof website !== "string" || website.trim()) {
    return fail("Požadavek se nepodařilo ověřit.", 400); // honeypot filled → bot
  }

  const { RESEND_API_KEY: apiKey, SEND_FROM_EMAIL: from, APP_URL: appUrl } = process.env;
  if (!apiKey || !from || !appUrl) return fail("Odesílání e-mailů není nakonfigurováno.", 503);

  let link: string;
  try {
    const base = new URL(appUrl);
    if (!["http:", "https:"].includes(base.protocol) || base.username || base.password) throw new Error();
    link = new URL(path, base.origin).toString();
  } catch {
    console.error("Email sending is disabled because APP_URL is invalid.");
    return fail("Nastavení webové adresy pro e-mail není platné.", 503);
  }

  try {
    const { Resend } = await import("resend");
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to: email.trim(),
      subject: "Informace pro pacienty",
      html: `
        <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
          <p style="color: #555;">MUDr. Miloš Barna, Ph.D. Vám posílá odkaz na obecné informace pro pacienty.</p>
          <p><a href="${escapeHtml(link)}" style="display:inline-block; background:#117c84; color:#fff; padding:10px 16px; border-radius:6px; text-decoration:none;">Otevřít informace</a></p>
          <p style="color: #888; font-size: 13px;">Jde pouze o obecné informace, nikoli o diagnózu. Pokud si nejste jistí, kontaktujte svého lékaře.</p>
        </div>`,
    });
    if (error) return fail("E-mailová služba odeslání odmítla.", 502);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Email provider request failed.", error instanceof Error ? error.name : "Unknown error");
    return fail("Neočekávaná chyba při odesílání e-mailu.", 500);
  }
}

/** Returns the body as text, or null if it exceeds MAX_REQUEST_BYTES. */
async function readRequestBody(request: Request): Promise<string | null> {
  if (Number(request.headers.get("content-length")) > MAX_REQUEST_BYTES) return null;
  const reader = request.body?.getReader();
  if (!reader) return "";

  const bytes = new Uint8Array(MAX_REQUEST_BYTES);
  let length = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (length + value.byteLength > MAX_REQUEST_BYTES) {
        await reader.cancel().catch(() => {});
        return null;
      }
      bytes.set(value, length);
      length += value.byteLength;
    }
  } finally {
    reader.releaseLock();
  }
  return new TextDecoder().decode(bytes.subarray(0, length));
}

async function checkEmailRateLimit(request: NextRequest) {
  if (process.env.VERCEL !== "1") return null;
  try {
    const { rateLimited, error } = await checkRateLimit("patient-guide-email", { request, timeout: 1000 });
    if (error) {
      console.error("Email rate-limit rule unavailable.", error);
      return fail("Odesílání je dočasně nedostupné.", 503);
    }
    return rateLimited ? fail("Zkuste to prosím znovu za chvíli.", 429) : null;
  } catch (error) {
    console.error("Email rate-limit check failed.", error instanceof Error ? error.name : "Unknown error");
    return fail("Odesílání je dočasně nedostupné.", 503);
  }
}

function escapeHtml(input: string) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
