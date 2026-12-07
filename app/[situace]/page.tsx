import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import BodyPartIllustration from "@/components/BodyPartIllustration";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import Tips from "@/components/Tips";
import { BODY_PARTS, SITUATIONS, UNKNOWN_PART, getDiagnoses, getSituation, getTips } from "@/content/data";
import { pageMetadata } from "@/lib/seo";
import { SITUATION_TONE } from "@/lib/theme";

type Props = { params: Promise<{ situace: string }> };

/** Czech plural: 1 diagnóza, 2–4 diagnózy, 5+ diagnóz. */
const diagnosesLabel = (n: number) => `${n} ${n === 1 ? "diagnóza" : n >= 2 && n <= 4 ? "diagnózy" : "diagnóz"} a doporučení pro tuto oblast`;

export const dynamicParams = false;

export function generateStaticParams() {
  return SITUATIONS.map((s) => ({ situace: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const situation = getSituation((await params).situace);
  return pageMetadata(
    `${situation?.title} | MUDr. Miloš Barna`,
    `${situation?.question} Koleno, kyčel a rameno – doporučení a přehled diagnóz.`,
  );
}

export default async function SituationPage({ params }: Props) {
  const situation = getSituation((await params).situace);
  if (!situation) notFound();

  const tone = SITUATION_TONE[situation.slug];
  const tips = getTips(situation.slug, "vse").sort((a, b) => Number(!!b.important) - Number(!!a.important));
  const parts = [
    ...BODY_PARTS.map((p) => ({ ...p, note: diagnosesLabel(getDiagnoses(situation.slug, p.slug).length) })),
    { ...UNKNOWN_PART, note: "Ukážeme diagnózy ze všech oblastí" },
  ];

  return (
    <Container>
      <PageHero
        crumbs={[{ label: situation.title }]}
        title={situation.title}
        description={situation.question}
        tone={tone}
        step={{ current: 2, situation: situation.slug }}
      />

      <section className="grid items-center gap-10 py-10 md:grid-cols-2 lg:py-14">
        <div>
          <h2 className="text-3xl font-semibold">Které části těla se to týká?</h2>
          <p className="mt-2 text-ink-soft">
            Vyberte oblast<span className="hidden md:inline"> v seznamu nebo klikněte na kloub</span>.
          </p>
          <ul className="mt-6 grid gap-3">
            {parts.map((part) => (
              <li key={part.slug}>
                <Link href={`/${situation.slug}/${part.slug}`} className="card card-link group flex min-h-20 items-center justify-between gap-4 px-6 py-4">
                  <span>
                    <span className="block font-display text-2xl font-semibold">{part.title}</span>
                    <span className="block text-sm text-ink-soft">{part.note}</span>
                  </span>
                  <span className={`grid size-11 shrink-0 place-items-center rounded-full ${tone.tint} ${tone.text} transition group-hover:translate-x-1`}>
                    <ArrowRight aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <BodyPartIllustration situationSlug={situation.slug} accent={tone.hex} />
      </section>

      {tips.length > 0 && (
        <section className="border-t border-line pt-10 pb-4">
          <h2 className="mb-6 text-3xl font-semibold">Platí pro všechny</h2>
          <Tips tips={tips} tone={tone} />
        </section>
      )}
    </Container>
  );
}
