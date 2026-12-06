import type { Metadata } from "next";
import Link from "next/link";
import PageContainer from "@/components/PageContainer";
import ReferencePageHero from "@/components/ReferencePageHero";
import { getPatientGuideSummaries } from "@/sanity/lib/patient-guides";
import { isSanityConfigured } from "@/sanity/lib/client";

export const metadata: Metadata = {
  title: "Po operaci | Miloš Barna",
  description: "Informace o zotavení a postup při obtížích po operaci.",
};

export const revalidate = 300;

export default async function AfterSurgeryPage() {
  const guides = (await getPatientGuideSummaries()).filter((guide) =>
    guide.contexts.includes("after-surgery"),
  );

  return (
    <PageContainer>
      <ReferencePageHero label="Po operaci" title="Jsem po operaci" description="Vyberte, zda hledáte informace o zotavení, nebo máte obtíže." />
      <aside className="mt-8 rounded-xl border border-rose-300 bg-rose-50 p-5 text-sm leading-7 text-rose-950">
        <strong>Akutní stav?</strong> Při dušnosti, bolesti na hrudi, kolapsu nebo jiném ohrožení života volejte <a className="font-bold underline" href="tel:155">155</a> nebo <a className="font-bold underline" href="tel:112">112</a>.
      </aside>
      <nav aria-label="Co potřebujete po operaci" className="mt-8 grid gap-4 sm:grid-cols-2">
        <a href="#informace" className="reference-card block p-6 transition hover:border-[#99d6d2] hover:shadow-lg">
          <h2 className="text-xl font-bold">Chci informace</h2>
          <p className="mt-3 text-sm leading-7 text-[#5d7380]">Pokyny a rady k zotavení po operaci.</p>
          <span className="mt-5 inline-block text-sm font-bold text-[#117c84]">Zobrazit informace ↓</span>
        </a>
        <a href="#potize" className="reference-card block p-6 transition hover:border-[#99d6d2] hover:shadow-lg">
          <h2 className="text-xl font-bold">Mám obtíže</h2>
          <p className="mt-3 text-sm leading-7 text-[#5d7380]">Kam se obrátit při problémech po operaci.</p>
          <span className="mt-5 inline-block text-sm font-bold text-[#117c84]">Co dělat při obtížích ↓</span>
        </a>
      </nav>
      <section id="potize" className="scroll-mt-24 py-12">
        <h2 className="text-2xl font-extrabold tracking-tight">Mám obtíže po operaci</h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[#5d7380]">Při potížích nebo podezření na komplikaci kontaktujte své operační či ošetřující pracoviště. Nespoléhejte na webové vyhledávání ani nečekejte na odpověď z webu.</p>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-[#5d7380]">Pokyny a kontakt na pracoviště najdete ve své propouštěcí zprávě. V akutním stavu volejte <a className="font-bold text-[#096269] underline" href="tel:155">155</a> nebo <a className="font-bold text-[#096269] underline" href="tel:112">112</a>.</p>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-[#5d7380]">Pro obecné informace můžete také použít <Link href="/pruvodce" className="font-bold text-[#096269] underline">průvodce obtížemi</Link>. Průvodce neposuzuje naléhavost stavu a nenahrazuje kontakt se zdravotníky.</p>
      </section>
      <section id="informace" className="scroll-mt-24 border-t border-[#dfe9e8] py-12">
        <h2 className="text-2xl font-extrabold tracking-tight">Informace o zotavení</h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[#5d7380]">Řiďte se propouštěcí zprávou a individuálními pokyny svého ošetřujícího týmu. Zde najdete zveřejněné obecné rady.</p>
        {guides.length > 0 ? (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {guides.map((guide) => (
              <li key={guide._id}>
                <Link href={`/poradna/${guide.slug}`} className="reference-card block h-full p-6 transition hover:border-[#99d6d2] hover:shadow-lg">
                  <h3 className="text-lg font-bold">{guide.title}</h3>
                  {guide.summary && <p className="mt-2 text-sm leading-7 text-[#5d7380]">{guide.summary}</p>}
                  <span className="mt-4 inline-block text-sm font-bold text-[#117c84]">Otevřít radu ↗</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p role="status" className="mt-6 text-sm leading-6 text-[#5d7380]">{isSanityConfigured ? "Zatím nejsou zveřejněné žádné rady označené pro období po operaci." : "Knihovna rad zatím není připojena k redakčnímu systému."}</p>
        )}
        <Link href="/poradna" className="mt-6 inline-block text-sm font-bold text-[#117c84] underline">Prohlédnout všechny rady a tipy ↗</Link>
      </section>
    </PageContainer>
  );
}
