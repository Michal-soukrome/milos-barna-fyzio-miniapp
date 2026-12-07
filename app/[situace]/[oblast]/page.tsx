import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DiagnosisList from "@/components/DiagnosisList";
import Container from "@/components/Container";
import ReferencePageHero from "@/components/ReferencePageHero";
import ShareButton from "@/components/ShareButton";
import { isEmailConfigured } from "@/lib/site-paths";
import Tips from "@/components/Tips";
import { pageMetadata } from "@/lib/seo";
import {
  BODY_PARTS,
  SITUATIONS,
  UNKNOWN_PART,
  getBodyPart,
  getDiagnoses,
  getSituation,
  getTips,
} from "@/content/data";

type Props = { params: Promise<{ situace: string; oblast: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SITUATIONS.flatMap((s) =>
    [...BODY_PARTS, UNKNOWN_PART].map((p) => ({ situace: s.slug, oblast: p.slug })),
  );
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

  // "Nevím" → general tips + diagnoses from every body part, grouped.
  const parts = part.slug === UNKNOWN_PART.slug ? BODY_PARTS : BODY_PARTS.filter((p) => p.slug === part.slug);
  const tips = [
    ...getTips(situation.slug, "vse"),
    ...parts.flatMap((p) => getTips(situation.slug, p.slug)),
  ];
  // Put the highlighted "Mám obtíže" box first.
  tips.sort((a, b) => Number(!!b.important) - Number(!!a.important));

  return (
    <Container>
      <ReferencePageHero
        crumbs={[{ label: situation.title, href: `/${situation.slug}` }, { label: part.title }]}
        title={`${situation.title} · ${part.title}`}
        description={situation.question}
      />
      <div className="flex justify-end pt-6">
        <ShareButton
          path={`/${situation.slug}/${part.slug}`}
          title={`${situation.title} · ${part.title}`}
          emailEnabled={isEmailConfigured}
        />
      </div>

      {tips.length > 0 && (
        <section className="py-10">
          <h2 className="mb-6 text-2xl font-extrabold tracking-tight">Doporučení</h2>
          <Tips tips={tips} />
        </section>
      )}

      <section className="border-t border-[#dfe9e8] py-10">
        <h2 className="text-2xl font-extrabold tracking-tight">Diagnózy</h2>
        <p className="mt-2 text-sm text-[#5d7380]">Přesnou diagnózu stanoví lékař po vyšetření.</p>
        {parts.map((p) => (
          <div key={p.slug} className="mt-6">
            {parts.length > 1 && <h3 className="mb-3 text-lg font-bold text-[#117c84]">{p.title}</h3>}
            <DiagnosisList diagnoses={getDiagnoses(situation.slug, p.slug)} />
          </div>
        ))}
      </section>
    </Container>
  );
}
