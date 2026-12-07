import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import JsonLd from "@/components/JsonLd";
import ReferencePageHero from "@/components/ReferencePageHero";
import ShareButton from "@/components/ShareButton";
import { isEmailConfigured } from "@/lib/site-paths";
import { BOOKING_URL, DIAGNOSES, SITE_URL, getBodyPart } from "@/content/data";
import { readDiagnosisMarkdown, renderMarkdown } from "@/lib/markdown";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

// Several entries (e.g. "Stav po operaci menisku") share one text; the first is the canonical one.
const findDiagnosis = (slug: string) =>
  DIAGNOSES.find((d) => d.page === slug && !d.afterSurgery);

export function generateStaticParams() {
  return [...new Set(DIAGNOSES.flatMap((d) => (d.page ? [d.page] : [])))].map(
    (slug) => ({ slug }),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const diagnosis = findDiagnosis((await params).slug);
  return pageMetadata(
    `${diagnosis?.title} | MUDr. Miloš Barna`,
    `${diagnosis?.summary} Kdy stačí rehabilitace a kdy je vhodná operace.`,
    "article",
  );
}

export default async function DiagnosisPage({ params }: Props) {
  const { slug } = await params;
  const diagnosis = findDiagnosis(slug);
  if (!diagnosis) notFound();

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
      <ReferencePageHero
        crumbs={[
          {
            label: getBodyPart(diagnosis.bodyPart)!.title,
            href: `/mam-diagnozu/${diagnosis.bodyPart}`,
          },
          { label: diagnosis.title },
        ]}
        title={diagnosis.title}
        description={diagnosis.summary}
      />
      <Container
        as="article"
        size="reading"
        className="md py-10 [&>h2:first-child]:mt-0"
        dangerouslySetInnerHTML={{
          __html: renderMarkdown(readDiagnosisMarkdown(slug)),
        }}
      />
      <Container as="aside" size="reading" className="reference-card mb-6 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-bold">Chcete posoudit svůj nález osobně?</p>
        <div className="flex shrink-0 flex-wrap gap-3">
          <ShareButton
            path={`/diagnozy/${slug}`}
            title={diagnosis.title}
            emailEnabled={isEmailConfigured}
          />
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Objednat se <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
      </Container>
      <Container as="p" size="reading" className="text-xs leading-5 text-[#5d7380]">
        Informace jsou obecné a nenahrazují individuální vyšetření ani pokyny
        operatéra.
      </Container>
    </Container>
  );
}
