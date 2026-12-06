import type { Metadata } from "next";
import Link from "next/link";
import PageContainer from "@/components/PageContainer";
import ReferencePageHero from "@/components/ReferencePageHero";
import { ARTICLES_QUERY } from "@/sanity/lib/queries";
import { isSanityConfigured, sanityClient } from "@/sanity/lib/client";
import { ArticleSummary } from "@/sanity/lib/types";
import { ARTICLE_BODY_PARTS } from "@/sanity/lib/article-taxonomy";
import { getSanityContentCacheTags } from "@/sanity/lib/cache-tags";

export const metadata: Metadata = {
  title: "Články | Miloš Barna",
  description:
    "Srozumitelné informace o častých obtížích a možnostech léčby, přehledně podle oblasti těla.",
};

export const revalidate = 300;

type ArticleGroup = {
  key: string;
  label: string;
  articles: ArticleSummary[];
};

export default async function ArticlesPage() {
  const articles =
    sanityClient &&
    (await sanityClient.fetch<ArticleSummary[]>(
      ARTICLES_QUERY,
      {},
      { next: { revalidate, tags: getSanityContentCacheTags("article") } },
    ));
  const articleGroups = Array.isArray(articles)
    ? groupArticlesByBodyPart(articles)
    : [];

  return (
    <PageContainer>
      <ReferencePageHero label="Články" title="Informace pro pacienty" description="Srozumitelné informace o častých obtížích a možnostech léčby." />
      <section className="pt-8">
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Srozumitelné informace o častých obtížích a možnostech léčby,
          přehledně podle oblasti těla. Každý zveřejněný článek prošel lékařskou
          kontrolou.
        </p>

        {!isSanityConfigured ? (
          <p className="mt-8 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950">
            články budou dostupná po připojení Sanity CMS.
          </p>
        ) : articleGroups.length ? (
          <div className="mt-10 space-y-10">
            {articleGroups.map((group) => (
              <section
                key={group.key}
                aria-labelledby={`body-part-${group.key}`}
              >
                <div className="mb-4 flex items-end justify-between gap-4">
                  <h2
                    id={`body-part-${group.key}`}
                    className="font-serif-display text-2xl text-slate-800"
                  >
                    {group.label}{" "}
                    <span className="text-blue-600 italic font-light">
                      ({group.articles.length})
                    </span>
                  </h2>
                </div>
                <ul className="grid gap-4 md:grid-cols-2">
                  {group.articles.map((article) => (
                    <li key={article._id}>
                      <Link
                        href={`/clanky/${article.slug}`}
                        className="group block h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all  hover:border-blue-600 hover:shadow-md"
                      >
                        <p className="text-xs font-semibold text-blue-700">
                          {new Date(article.publishedAt).toLocaleDateString(
                            "cs-CZ",
                          )}
                        </p>
                        <h3 className="font-serif-display mt-2 text-2xl leading-tight text-slate-800 group-hover:text-blue-800 group-hover:underline">
                          {article.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600">
                          {article.excerpt}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        ) : (
          <p className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
            Zatím zde nejsou zveřejněné žádné články.
          </p>
        )}
      </section>
    </PageContainer>
  );
}

function groupArticlesByBodyPart(articles: ArticleSummary[]) {
  const groups: ArticleGroup[] = ARTICLE_BODY_PARTS.map(({ value, label }) => ({
    key: value,
    label,
    articles: articles.filter((article) => article.bodyPart === value),
  })).filter((group) => group.articles.length > 0);

  const knownBodyParts = new Set(ARTICLE_BODY_PARTS.map(({ value }) => value));
  const unassignedArticles = articles.filter(
    (article) => !article.bodyPart || !knownBodyParts.has(article.bodyPart),
  );

  if (unassignedArticles.length > 0) {
    groups.push({
      key: "other",
      label: "Další články",
      articles: unassignedArticles,
    });
  }

  return groups;
}

function formatArticleCount(count: number) {
  const noun = count === 1 ? "článek" : count < 5 ? "články" : "článků";
  return `${count} ${noun}`;
}
