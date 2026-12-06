import type { Metadata } from "next";
import Link from "next/link";
import PageContainer from "@/components/PageContainer";
import ReferencePageHero from "@/components/ReferencePageHero";
import { getDiagnoses } from "@/sanity/lib/diagnoses";
import { isSanityConfigured, sanityClient } from "@/sanity/lib/client";
import { ARTICLES_QUERY } from "@/sanity/lib/queries";
import { getSanityContentCacheTags } from "@/sanity/lib/cache-tags";
import type { ArticleSummary } from "@/sanity/lib/types";

export const metadata: Metadata = {
  title: "Operační výkony | Miloš Barna",
  description: "Přehled oblastí operační léčby a informace pro pacienty.",
};

const procedures = [
  { title: "Artroskopie kolene", description: "Meniskus, přední zkřížený vaz a chrupavka." },
  { title: "Artroskopie ramene", description: "Rotátorová manžeta, nestabilita a subakromiální obtíže." },
  { title: "Endoprotéza kyčle", description: "Náhrada kyčelního kloubu." },
  { title: "Endoprotéza kolene", description: "Náhrada kolenního kloubu." },
];

const areas = [
  { category: "koleno", label: "Koleno" },
  { category: "rameno", label: "Rameno" },
  { category: "kycel", label: "Kyčel" },
];

const procedureArticleSlugs = new Set([
  "predni-zkrizeny-vaz-lca",
  "poskozeni-kloubni-chrupavky-kolene",
  "artroskopie-ramene",
  "ruptura-rotatorove-manzety",
  "nestabilita-a-luxace-ramene",
  "subakromialni-bolest-a-impingement",
]);

export const revalidate = 300;

export default async function ProceduresPage() {
  const [diagnoses, articles] = await Promise.all([
    getDiagnoses(),
    sanityClient
      ? sanityClient.fetch<ArticleSummary[]>(ARTICLES_QUERY, {}, {
          next: { revalidate, tags: getSanityContentCacheTags("article") },
        })
      : Promise.resolve([]),
  ]);
  const procedureArticles = articles.filter((article) => procedureArticleSlugs.has(article.slug));

  return (
    <PageContainer>
      <ReferencePageHero label="Operační výkony" title="Operační výkony" description="Přehled oblastí operační léčby kolenního, ramenního a kyčelního kloubu." />
      <section className="py-12">
        <p className="reference-eyebrow">Oblasti léčby</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight">Přehled výkonů</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {procedures.map(({ title, description }) => (
            <article key={title} className="reference-card p-6">
              <div aria-hidden="true" className="grid h-28 place-items-center rounded-2xl bg-gradient-to-br from-[#e3efee] to-[#f5fbf9] text-4xl text-[#367c84]">✚</div>
              <h3 className="mt-5 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#5d7380]">{description}</p>
            </article>
          ))}
        </div>
        <p className="mt-7 rounded-r-xl border-l-4 border-[#117c84] bg-[#e6f3f1] p-5 text-sm leading-6 text-[#31525d]">Podrobné informace zveřejňujeme po odborné kontrole. O vhodném postupu rozhoduje ošetřující lékař podle individuální situace.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/diagnozy" className="inline-flex min-h-12 items-center rounded-xl bg-[#117c84] px-5 text-sm font-bold text-white hover:bg-[#096269]">Prohlédnout diagnózy ↗</Link>
          <Link href="/clanky" className="inline-flex min-h-12 items-center rounded-xl border border-[#ccdadd] px-5 text-sm font-bold hover:bg-[#e9f4f2]">Zveřejněné články ↗</Link>
        </div>
      </section>
      {procedureArticles.length > 0 && (
        <section className="border-t border-[#dfe9e8] py-12">
          <p className="reference-eyebrow">Pro pacienty</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight">Podrobné informace</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {procedureArticles.map((article) => (
              <li key={article._id}>
                <Link href={`/clanky/${article.slug}`} className="reference-card block h-full p-6 transition hover:border-[#99d6d2] hover:shadow-lg">
                  <h3 className="text-xl font-bold">{article.title}</h3>
                  {article.excerpt && <p className="mt-3 text-sm leading-7 text-[#5d7380]">{article.excerpt}</p>}
                  <span className="mt-5 inline-block text-sm font-bold text-[#117c84]">Přečíst článek ↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section className="border-t border-[#dfe9e8] py-12">
        <p className="reference-eyebrow">Z databáze diagnóz</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight">Informace podle oblasti</h2>
        <p className="mt-3 text-sm leading-7 text-[#5d7380]">Zveřejněné diagnózy v těchto oblastech. Ne každý uvedený stav vyžaduje operaci.</p>
        {!isSanityConfigured ? (
          <p className="mt-6 text-sm text-[#5d7380]">Knihovna diagnóz zatím není připojena k redakčnímu systému.</p>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {areas.map(({ category, label }) => {
              const matches = diagnoses.filter((diagnosis) => diagnosis.category === category);
              return (
                <div key={category} className="reference-card p-6">
                  <h3 className="text-xl font-bold">{label}</h3>
                  {matches.length ? (
                    <ul className="mt-4 space-y-3">
                      {matches.slice(0, 4).map((diagnosis) => (
                        <li key={diagnosis.slug}><Link href={`/diagnozy/${diagnosis.slug}`} className="text-sm font-semibold text-[#117c84] hover:underline">{diagnosis.title} ↗</Link></li>
                      ))}
                    </ul>
                  ) : <p className="mt-4 text-sm text-[#5d7380]">Zatím zde nejsou zveřejněné diagnózy.</p>}
                </div>
              );
            })}
          </div>
        )}
        <Link href="/diagnozy" className="mt-6 inline-block text-sm font-bold text-[#117c84] hover:underline">Všechny diagnózy ↗</Link>
      </section>
    </PageContainer>
  );
}
