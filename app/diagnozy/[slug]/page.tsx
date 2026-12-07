import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, ListTree } from "lucide-react";
import Container from "@/components/Container";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import ShareButton from "@/components/ShareButton";
import { BOOKING_URL, DIAGNOSES, SITE_URL, getBodyPart } from "@/content/data";
import { readDiagnosisMarkdown, renderMarkdownWithToc, type TocEntry } from "@/lib/markdown";
import { pageMetadata } from "@/lib/seo";
import { isEmailConfigured } from "@/lib/site-paths";
import { SITUATION_TONE } from "@/lib/theme";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

// Several entries (e.g. "Stav po operaci menisku") share one text; the first is the canonical one.
const findDiagnosis = (slug: string) => DIAGNOSES.find((d) => d.page === slug && !d.afterSurgery);

export function generateStaticParams() {
  return [...new Set(DIAGNOSES.flatMap((d) => (d.page ? [d.page] : [])))].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const diagnosis = findDiagnosis((await params).slug);
  return pageMetadata(
    `${diagnosis?.title} | MUDr. Miloš Barna`,
    `${diagnosis?.summary} Kdy stačí rehabilitace a kdy je vhodná operace.`,
    "article",
  );
}

function Contents({ toc }: { toc: TocEntry[] }) {
  return (
    <ol className="space-y-1 border-l-2 border-line">
      {toc.map((entry) => (
        <li key={entry.id}>
          <a href={`#${entry.id}`} className="-ml-0.5 block border-l-2 border-transparent py-1.5 pl-4 text-[0.95rem] text-ink-soft hover:border-dx hover:text-ink">
            {entry.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

export default async function DiagnosisPage({ params }: Props) {
  const { slug } = await params;
  const diagnosis = findDiagnosis(slug);
  if (!diagnosis) notFound();

  const tone = SITUATION_TONE["mam-diagnozu"];
  const part = getBodyPart(diagnosis.bodyPart)!;
  const { html, toc } = renderMarkdownWithToc(readDiagnosisMarkdown(slug));
  const related = DIAGNOSES.filter((d) => d.page && d.page !== slug && !d.afterSurgery && d.bodyPart === diagnosis.bodyPart);

  return (
    <Container>
      <JsonLd
        data={{
          "@type": "MedicalWebPage",
          url: new URL(`/diagnozy/${slug}`, SITE_URL).toString(),
          inLanguage: "cs",
          about: { "@type": "MedicalCondition", name: diagnosis.title, description: diagnosis.summary },
          author: { "@type": "Physician", name: "MUDr. Miloš Barna, Ph.D.", url: SITE_URL },
        }}
      />
      <PageHero
        crumbs={[
          { label: "Mám diagnózu", href: "/mam-diagnozu" },
          { label: part.title, href: `/mam-diagnozu/${diagnosis.bodyPart}` },
          { label: diagnosis.title },
        ]}
        title={diagnosis.title}
        description={diagnosis.summary}
        tone={tone}
        actions={<ShareButton path={`/diagnozy/${slug}`} title={diagnosis.title} emailEnabled={isEmailConfigured} />}
      />

      <div className="grid gap-10 py-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
        {toc.length > 2 && (
          <aside className="print-hidden lg:sticky lg:top-28 lg:self-start">
            <details className="card group p-5 lg:hidden">
              <summary className="flex cursor-pointer list-none items-center gap-2 font-bold [&::-webkit-details-marker]:hidden">
                <ListTree aria-hidden="true" size={18} /> Obsah článku
              </summary>
              <div className="mt-4"><Contents toc={toc} /></div>
            </details>
            <div className="hidden lg:block">
              <p className="eyebrow mb-3 text-ink-soft">Obsah</p>
              <Contents toc={toc} />
            </div>
          </aside>
        )}

        <div className="min-w-0 max-w-3xl">
          <article className="md [&>h2:first-child]:mt-0" dangerouslySetInnerHTML={{ __html: html }} />

          <aside className="mt-14 overflow-hidden rounded-[1.5rem] bg-ink p-8 text-paper sm:p-10">
            <p className="font-display text-3xl leading-tight font-semibold">Chcete posoudit svůj nález osobně?</p>
            <p className="mt-3 text-paper/75">Při konzultaci projdeme vaše obtíže, vyšetření a možnosti léčby.</p>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-cta mt-6">
              Objednat se <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </aside>

          {related.length > 0 && (
            <nav aria-label="Další podrobné texty" className="mt-10">
              <p className="eyebrow text-ink-soft">Další podrobné texty · {part.title}</p>
              <ul className="mt-3 grid gap-2">
                {related.map((d) => (
                  <li key={d.page}>
                    <Link href={`/diagnozy/${d.page}`} className="group flex items-center justify-between gap-4 rounded-xl border border-line bg-surface px-5 py-3 font-bold hover:border-ink/30">
                      {d.title}
                      <ArrowRight aria-hidden="true" size={18} className={`${tone.text} transition group-hover:translate-x-1`} />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <p className="mt-10 text-sm text-ink-soft">Informace jsou obecné a nenahrazují individuální vyšetření ani pokyny operatéra.</p>
        </div>
      </div>
    </Container>
  );
}
