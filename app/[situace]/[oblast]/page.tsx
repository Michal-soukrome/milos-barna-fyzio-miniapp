import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import DiagnosisList from "@/components/DiagnosisList";
import PageHero from "@/components/PageHero";
import ShareButton from "@/components/ShareButton";
import Tips from "@/components/Tips";
import { BODY_PARTS, SITUATIONS, UNKNOWN_PART, getBodyPart, getDiagnoses, getSituation, getTips } from "@/content/data";
import { pageMetadata } from "@/lib/seo";
import { isEmailConfigured } from "@/lib/site-paths";
import { SITUATION_TONE } from "@/lib/theme";

type Props = { params: Promise<{ situace: string; oblast: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SITUATIONS.flatMap((s) => [...BODY_PARTS, UNKNOWN_PART].map((p) => ({ situace: s.slug, oblast: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { situace, oblast } = await params;
  const situation = getSituation(situace);
  const part = getBodyPart(oblast);
  return pageMetadata(
    `${situation?.title} – ${part?.title} | MUDr. Miloš Barna`,
    `${part?.title}: ${situation?.question} Doporučení a diagnózy srozumitelně.`,
  );
}

export default async function BodyPartPage({ params }: Props) {
  const { situace, oblast } = await params;
  const situation = getSituation(situace);
  const part = getBodyPart(oblast);
  if (!situation || !part) notFound();

  const tone = SITUATION_TONE[situation.slug];
  // "Nevím" → general tips + diagnoses from every body part, grouped.
  const parts = part.slug === UNKNOWN_PART.slug ? BODY_PARTS : BODY_PARTS.filter((p) => p.slug === part.slug);
  const tips = [...getTips(situation.slug, "vse"), ...parts.flatMap((p) => getTips(situation.slug, p.slug))];
  tips.sort((a, b) => Number(!!b.important) - Number(!!a.important)); // "Mám obtíže" first
  const groups = parts.map((p) => ({ title: parts.length > 1 ? p.title : undefined, diagnoses: getDiagnoses(situation.slug, p.slug) }));
  const diagnosisCount = groups.reduce((n, g) => n + g.diagnoses.length, 0);
  const title = `${situation.title} · ${part.title}`;

  return (
    <Container>
      <PageHero
        crumbs={[{ label: situation.title, href: `/${situation.slug}` }, { label: part.title }]}
        title={title}
        description={situation.question}
        tone={tone}
        step={{ current: 3, situation: situation.slug }}
        actions={<ShareButton path={`/${situation.slug}/${part.slug}`} title={title} emailEnabled={isEmailConfigured} />}
      />

      <nav aria-label="Na této stránce" className="flex flex-wrap gap-2 pt-6">
        {tips.length > 0 && (
          <a href="#doporuceni" className="rounded-full border border-line bg-surface px-4 py-2 font-bold hover:border-ink/30">
            Doporučení <span className="text-ink-soft">({tips.length})</span>
          </a>
        )}
        <a href="#diagnozy" className="rounded-full border border-line bg-surface px-4 py-2 font-bold hover:border-ink/30">
          Diagnózy <span className="text-ink-soft">({diagnosisCount})</span>
        </a>
      </nav>

      {tips.length > 0 && (
        <section id="doporuceni" className="scroll-mt-24 pt-8 pb-6">
          <h2 className="mb-6 text-3xl font-semibold">Doporučení</h2>
          <Tips tips={tips} tone={tone} />
        </section>
      )}

      <section id="diagnozy" className="scroll-mt-24 border-t border-line pt-10">
        <h2 className="text-3xl font-semibold">Diagnózy</h2>
        <p className="mt-2 text-ink-soft">Přesnou diagnózu stanoví lékař po vyšetření.</p>
        <DiagnosisList groups={groups} tone={{ text: tone.text, tint: tone.tint }} />
      </section>
    </Container>
  );
}
