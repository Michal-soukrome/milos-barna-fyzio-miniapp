import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Container from "@/components/Container";
import JsonLd from "@/components/JsonLd";
import { BOOKING_URL, SITE_URL, SITUATIONS } from "@/content/data";
import { SITUATION_TONE } from "@/lib/theme";

const HOW = [
  { title: "Vyberte situaci", text: "Máte diagnózu, čeká vás operace, nebo jste po ní?" },
  { title: "Ukažte část těla", text: "Koleno, kyčel, rameno – nebo „nevím přesně“." },
  { title: "Čtěte, co potřebujete", text: "Praktická doporučení a srozumitelné diagnózy." },
];

export default function HomePage() {
  return (
    <Container>
      <JsonLd
        data={{
          "@type": "Physician",
          name: "MUDr. Miloš Barna, Ph.D.",
          url: SITE_URL,
          medicalSpecialty: "https://schema.org/Musculoskeletal",
          description: "Ortoped – koleno, kyčel, rameno. Informace pro pacienty před operací i po ní.",
          sameAs: [BOOKING_URL],
        }}
      />

      <section className="pt-10 pb-12 sm:pt-16 sm:pb-16">
        <p className="eyebrow text-brand">Ortopedie · informace pro pacienty</p>
        <h1 className="mt-4 max-w-3xl text-[2.75rem] leading-[1.05] font-semibold sm:text-7xl">
          Co právě <em className="font-medium text-brand">řešíte?</em>
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-ink-soft sm:text-xl">
          Vyberte svou situaci. Ve třech krocích se dostanete k doporučením a diagnózám pro koleno, kyčel nebo rameno.
        </p>

        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {SITUATIONS.map(({ slug, title, question }, i) => {
            const tone = SITUATION_TONE[slug];
            const Icon = tone.icon;
            return (
              <li key={slug} className="rise" style={{ animationDelay: `${i * 80}ms` }}>
                <Link href={`/${slug}`} className="card card-link group flex h-full flex-col overflow-hidden">
                  <div className={`flex items-center justify-between px-6 pt-6 pb-10 ${tone.tint}`}>
                    <span className={`grid size-14 place-items-center rounded-full bg-surface ${tone.text} shadow-sm`}>
                      <Icon aria-hidden="true" size={28} />
                    </span>
                    <ArrowRight aria-hidden="true" className={`${tone.text} transition group-hover:translate-x-1`} />
                  </div>
                  <div className="-mt-5 flex flex-1 flex-col rounded-t-[1.25rem] bg-surface px-6 pt-5 pb-6">
                    <h2 className="text-2xl font-semibold">{title}</h2>
                    <p className="mt-2 flex-1 text-ink-soft">{question}</p>
                    <span className={`mt-5 font-bold ${tone.text} group-hover:underline`}>Pokračovat</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="how" className="full-bleed border-y border-line bg-surface">
        <Container className="py-10">
          <h2 id="how" className="sr-only">Jak to funguje</h2>
          <ol className="grid gap-6 sm:grid-cols-3">
            {HOW.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="font-display text-4xl leading-none font-semibold text-brand/30">{i + 1}</span>
                <div>
                  <p className="font-bold">{step.title}</p>
                  <p className="text-ink-soft">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="grid items-center gap-10 py-16 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[2rem] bg-ink text-paper">
          <span aria-hidden="true" className="font-display text-[9rem] leading-none font-semibold text-paper/90 italic">MB</span>
          <span aria-hidden="true" className="absolute -top-20 -right-20 size-64 rounded-full border border-paper/15" />
          <span aria-hidden="true" className="absolute -bottom-24 -left-10 size-72 rounded-full border border-paper/10" />
        </div>
        <div>
          <p className="eyebrow text-brand">O mně</p>
          <h2 className="mt-3 text-3xl leading-tight font-semibold sm:text-4xl">
            Zpátky k pohybu – s informacemi, kterým rozumíte.
          </h2>
          <p className="mt-4 max-w-xl text-lg text-ink-soft">
            Jsem ortoped MUDr. Miloš Barna, Ph.D. Věnuji se koleni, kyčli a rameni. Chci, abyste věděli, co vás čeká, a měli
            to po ruce i doma.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-cta">
              Objednat se <ArrowUpRight aria-hidden="true" size={18} />
            </a>
            <Link href="/o-mne" className="btn-secondary">Více o mně</Link>
          </div>
        </div>
      </section>
    </Container>
  );
}
