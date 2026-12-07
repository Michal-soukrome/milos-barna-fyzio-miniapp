import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import { Timeline, type TimelineItem } from "@/components/Timeline";
import { BOOKING_URL } from "@/content/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "O mně | MUDr. Miloš Barna",
  "Jsem Miloš Barna, lékař. Přečtěte si, jak vám mohu pomoci před zákrokem i po něm.",
);

const careSections = [
  {
    title: "Před zákrokem",
    text: "Pomohu vám zorientovat se v tom, co vás čeká. Na webu najdete praktické informace a pokyny, ke kterým se můžete vrátit.",
  },
  {
    title: "Po zákroku",
    text: "Rady a tipy můžete mít po ruce i doma. Pokud se informace na webu liší od toho, co jsme probrali osobně, řiďte se naším domluveným postupem.",
  },
];

// TODO: nahraďte zástupné údaje skutečnými. Řaďte od nejnovějšího.
const timeline: TimelineItem[] = [
  {
    years: "2018–dosud",
    kind: "Praxe",
    title: "[Pozice / obor]",
    place: "[Pracoviště, město]",
    note: "[Krátký popis náplně práce, volitelné.]",
  },
  {
    years: "2016",
    kind: "Akreditace",
    title: "[Název akreditace nebo specializační zkoušky]",
    place: "[Vydávající instituce]",
  },
  {
    years: "2014",
    kind: "Certifikát",
    title: "[Název certifikátu / kurzu]",
    place: "[Vydávající instituce]",
  },
  {
    years: "2011–2014",
    kind: "Vzdělání",
    title: "Ph.D. – [studijní obor]",
    place: "[Univerzita, fakulta]",
  },
  {
    years: "2005–2011",
    kind: "Vzdělání",
    title: "MUDr. – Všeobecné lékařství",
    place: "[Univerzita, fakulta]",
  },
];

export default function AboutMePage() {
  return (
    <Container>
      <PageHero crumbs={[{ label: "O mně" }]} title="MUDr. Miloš Barna, Ph.D." description="Ortoped – koleno, kyčel, rameno. Srozumitelně před zákrokem i po něm." />

      <section className="grid gap-10 py-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div>
          <h2 className="text-3xl font-semibold sm:text-4xl">Péče a informace pro pacienty</h2>
          <p className="mt-4 max-w-2xl text-lg text-ink-soft">
            Jsem lékař a pomáhám lidem zorientovat se v péči před zákrokem i po něm. Záleží mi na tom, abyste věděli, co vás
            čeká a kam se obrátit, když potřebujete další informace.
          </p>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-cta mt-7">
            Objednat se <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>
        <div className="grid gap-4">
          {careSections.map((section) => (
            <section key={section.title} className="card border-l-[6px] border-l-brand p-6">
              <h3 className="text-xl font-semibold">{section.title}</h3>
              <p className="mt-2 text-ink-soft">{section.text}</p>
            </section>
          ))}
        </div>
      </section>

      <section className="border-t border-line pt-12">
        <h2 className="text-3xl font-semibold">Vzdělání a praxe</h2>
        <Timeline items={timeline} />
      </section>
    </Container>
  );
}
