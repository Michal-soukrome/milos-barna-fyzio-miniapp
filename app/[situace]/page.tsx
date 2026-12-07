import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BodyPartIllustration from "@/components/BodyPartIllustration";
import PageContainer from "@/components/PageContainer";
import ReferencePageHero from "@/components/ReferencePageHero";
import Tips from "@/components/Tips";
import { BODY_PARTS, SITUATIONS, UNKNOWN_PART, getSituation, getTips } from "@/content/data";

type Props = { params: Promise<{ situace: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SITUATIONS.map((s) => ({ situace: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const situation = getSituation((await params).situace);
  return { title: `${situation?.title} | MUDr. Miloš Barna` };
}

export default async function SituationPage({ params }: Props) {
  const situation = getSituation((await params).situace);
  if (!situation) notFound();

  const tips = getTips(situation.slug, "vse");

  return (
    <PageContainer>
      <ReferencePageHero crumbs={[{ label: situation.title }]} title={situation.title} description={situation.question} />

      <section className="py-10">
        <h2 className="text-2xl font-extrabold tracking-tight">Které části těla se to týká?</h2>
        <div className="mt-6 grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <ul className="grid gap-3 sm:grid-cols-2">
            {[...BODY_PARTS, UNKNOWN_PART].map((part) => (
              <li key={part.slug}>
                <Link href={`/${situation.slug}/${part.slug}`} className="reference-card card-link flex min-h-20 items-center justify-between p-5 text-lg font-bold">
                  {part.title} <span aria-hidden="true" className="text-[#117c84]">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <BodyPartIllustration situationSlug={situation.slug} />
        </div>
      </section>

      {tips.length > 0 && (
        <section className="border-t border-[#dfe9e8] py-10">
          <h2 className="mb-6 text-2xl font-extrabold tracking-tight">Obecná doporučení</h2>
          <Tips tips={tips} />
        </section>
      )}
    </PageContainer>
  );
}
