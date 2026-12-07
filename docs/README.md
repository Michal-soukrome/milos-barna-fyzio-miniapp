# MUDr. Miloš Barna – informace pro pacienty

A small static Czech website for orthopaedic patients (knee, hip, shoulder). No CMS and no
database. The only server code is the optional e-mail sharing route.

## Patient flow

1. `/` – pick a situation: **Mám diagnózu**, **Čeká mě operace** or **Jsem po operaci**.
2. `/[situace]` – pick a body part (koleno, kyčel, rameno, or "nevím") and read the general tips.
3. `/[situace]/[oblast]` – tips for that situation and body part, plus the list of diagnoses.
   "Nevím" lists diagnoses from every body part.
4. `/diagnozy/[slug]` – the long text, only for diagnoses that have one.

Other pages: `/o-mne`, `/kontakt`, `/ochrana-osobnich-udaju`. The header has an
"Objednat se" link to navstevalekare.cz.

## Editing content

| What | Where |
| --- | --- |
| Diagnoses (title, body part, summary) | `DIAGNOSES` in `content/data.ts` |
| Long diagnosis text | `content/diagnozy/<page>.md` and set `page: "<page>"` on the diagnosis |
| Tips per situation and body part | `TIPS` in `content/data.ts` (Markdown) |
| Hospitals and when they call | `HOSPITALS` in `content/data.ts` |
| Downloadable PDFs | `public/dokumenty/` – the button appears once the file exists |
| Booking link | `BOOKING_URL` in `content/data.ts` |
| Site address (sitemap, previews) | `SITE_URL` in `content/data.ts` |
| Link preview image, tab icon | `app/opengraph-image.tsx`, `app/icon.tsx`, `app/apple-icon.tsx` |
| Contact details | `app/kontakt/page.tsx` |
| Bio and career timeline | `app/o-mne/page.tsx` |
| Privacy notice | `app/ochrana-osobnich-udaju/page.tsx` |

Every page is statically generated, so content changes go live on the next deploy.

## Design

- **Colours and fonts** are tokens in `app/globals.css` (`@theme`): warm `paper`, `ink`, one
  `brand` teal, and `cta` orange, used only for "Objednat se". Use the token classes
  (`bg-paper`, `text-ink-soft`…), not hex values.
- **Each situation has its own colour** (Mám diagnózu = blue, Čeká mě operace = amber,
  Jsem po operaci = green), defined once in `lib/theme.ts` and carried through the hero, cards,
  tips and skeleton.
- **Fonts:** Atkinson Hyperlegible Next for text (made for low-vision readers) and Fraunces for
  headings. Both are self-hosted by `next/font`, so visitors make no requests to Google.
- **Building blocks:** `PageHero` (tinted header with the 1-2-3 step indicator), `Container`
  (widths), `.card`, `.btn-primary` / `.btn-cta` / `.btn-secondary`, `.md` (rendered text).

## Assistant (chat bubble)

The bubble in the bottom-right corner (`components/Assistant.tsx`) answers free-text questions
with fixed phrases and links to existing content. It covers diagnoses (detail pages or anchors
in the lists), tips, and the situation + body-part pages. When nothing matches, it offers
Kontakt and Objednat se. It also always shows 155/112.

- **No AI and no server:** matching runs in the visitor's browser (`lib/assistant.ts`), so
  questions are never sent anywhere.
- **New content is picked up automatically** from `content/data.ts`.
- **Tuning:** if real questions miss, add lay words to `SYNONYMS` (e.g. "vyklou" → "luxace") or
  body-part words to `BODY_PART_TRIGGERS` in `lib/assistant.ts`. All words are lowercase
  without diacritics and match as word beginnings.
- **Tests:** `tests/assistant.test.ts` checks real questions against expected answers. When you
  tune the vocabulary because a question missed, add that question there too and run `npm test`.
- **Upgrade path:** to add smarter matching later (e.g. Cloudflare embeddings), replace
  `answer()`. The UI depends only on its return type.

## Sharing (QR code and e-mail)

Diagnosis pages and situation + body-part pages have a **Sdílet** button
(`components/ShareButton.tsx`), for example so the doctor can show a patient the QR code in
the office.

- **QR code** always works and needs no configuration.
- **E-mail** (`app/api/send/route.ts`) sends a link-only message via Resend. The tab appears
  only when `RESEND_API_KEY`, `SEND_FROM_EMAIL` and `APP_URL` are set at build time (see
  `.env.example`). The route accepts only the site's own pages (`lib/site-paths.ts`), has a
  2 KB body limit and a honeypot field, and uses the Vercel Firewall rate-limit rule
  `patient-guide-email`. On Vercel it fails closed (503) until that rule exists; about
  5 requests per minute per IP is a sensible limit.
- To remove sharing from a page, delete its `<ShareButton … />` line.

## Search engines and link previews

- `sitemap.xml` and `robots.txt` are generated from the content (`app/sitemap.ts`, `app/robots.ts`).
- Every page sets its title, description and preview through `pageMetadata()` in `lib/seo.ts`.
  Use it for new pages: Next replaces rather than merges a parent's `openGraph`, so a page that
  builds its own loses the preview image.
- Structured data (schema.org): `Physician` on the home page, `MedicalCondition` on diagnosis
  pages (`components/JsonLd.tsx`).

## Before launch

- [ ] Confirm the domain in `SITE_URL` (currently `https://mudrbarna.cz`) and submit
      `/sitemap.xml` in Google Search Console

Placeholders show on the site as `[doplnit]` until they are filled in:

- [ ] FN Motol: how many days before admission they call; phone numbers for Motol and Brandýs (`HOSPITALS`)
- [ ] What the patient should do if nobody has called ("Zatím mi nikdo nevolal" tip)
- [ ] Icing ("Ledování") tip text; crutch and brace details for knee and hip
- [ ] Pre-op exam form as `public/dokumenty/zadost-o-predoperacni-vysetreni.pdf`
- [ ] Address, phone and e-mail on `/kontakt` and `/ochrana-osobnich-udaju`
- [ ] Real data in the `/o-mne` timeline
- [ ] Final check of all texts with the doctor

## Development

```sh
npm install
npm run dev
npm run build
npm test
```

## History

Up to December 2026 the site used Sanity CMS, an AI guide matcher (Cloudflare Workers AI),
email sharing (Resend) and several more sections. Those were removed to keep the site
simple. The full Sanity dataset (180 diagnoses, including foot, spine and wrist, which are
out of scope now) is archived in `sanity-archive/`, and the old code is in git history
before the `simplify-flow` branch.

QR code and e-mail sharing were kept (see "Sharing" above).
