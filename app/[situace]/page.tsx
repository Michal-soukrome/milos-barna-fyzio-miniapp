import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BodyPartIllustration from "@/components/BodyPartIllustration";
import Container from "@/components/Container";
import ReferencePageHero from "@/components/ReferencePageHero";
import Tips from "@/components/Tips";
import { pageMetadata } from "@/lib/seo";
import { BODY_PARTS, SITUATIONS, UNKNOWN_PART, getSituation, getTips } from "@/content/data";

type Props = { params: Promise<{ situace: string }> };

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

  const tips = getTips(situation.slug, "vse");

  return (
    <Container>
      <ReferencePageHero crumbs={[{ label: situation.title }]} title={situation.title} description={situation.question} />

      <section className="full-bleed bg-[#e6f4f2]">
        <Container className="grid items-start gap-10 py-10 md:grid-cols-2 lg:py-14">
          <div className="md:self-center">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Které části těla se to týká?</h2>
            <p className="mt-2 text-[#49616e]">Vyberte oblast<span className="hidden md:inline"> v seznamu nebo klikněte na kloub</span>.</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
              {[...BODY_PARTS, UNKNOWN_PART].map((part) => (
                <li key={part.slug}>
                  <Link href={`/${situation.slug}/${part.slug}`} className="reference-card card-link flex min-h-20 items-center justify-between p-5 text-lg font-bold">
                    {part.title} <span aria-hidden="true" className="text-[#117c84]">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <BodyPartIllustration situationSlug={situation.slug} />
        </Container>
      </section>

      {tips.length > 0 && (
        <section className="pt-12 pb-10">
          <h2 className="mb-6 text-2xl font-extrabold tracking-tight">Obecná doporučení</h2>
          <Tips tips={tips} />
        </section>
      )}
    </Container>
  );
}
