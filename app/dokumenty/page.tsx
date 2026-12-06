import type { Metadata } from "next";
import PageContainer from "@/components/PageContainer";
import PrintButton from "@/components/PrintButton";
import ReferencePageHero from "@/components/ReferencePageHero";

export const metadata: Metadata = {
  title: "Dokumenty a checklist | Miloš Barna",
  description: "Organizační checklist před plánovanou operací.",
};

const items = [
  "Mám potvrzený termín, čas a místo nástupu do nemocnice.",
  "Mám dokumenty a vyšetření požadovaná operačním pracovištěm.",
  "Probral(a) jsem s ošetřujícím týmem užívané léky a alergie.",
  "Znám pokyny k přípravě v den výkonu.",
  "Vím, zda budu potřebovat berle nebo ortézu a kde je získám.",
  "Mám přichystané předepsané pomůcky a osobní potřeby.",
  "Vím, komu oznámit změnu zdravotního stavu před operací.",
  "Mám zajištěnou pomoc či doprovod po propuštění, pokud jsou potřeba.",
];

export default function DocumentsPage() {
  return (
    <PageContainer>
      <ReferencePageHero label="Dokumenty" title="Dokumenty a checklisty" description="Organizační pomůcka pro přípravu na plánovanou operaci." />
      <section className="py-12">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div><p className="reference-eyebrow">Pro pacienty</p><h2 className="mt-3 text-3xl font-extrabold tracking-tight">Tisknutelné materiály</h2></div>
          <PrintButton />
        </div>
        <p className="mt-6 rounded-r-xl border-l-4 border-[#117c84] bg-[#e6f3f1] p-5 text-sm leading-6 text-[#31525d]">Checklist je pouze organizační pomůckou. Potřebné dokumenty a konkrétní pokyny stanovuje vaše operační pracoviště.</p>
        <div id="checklist" className="reference-card mt-7 p-6 sm:p-8">
          <span className="inline-block rounded-full bg-[#e4f2ef] px-3 py-1 text-xs font-bold text-[#1c797e]">PRO PACIENTA · ORGANIZAČNÍ POMŮCKA</span>
          <h2 className="mt-5 text-2xl font-bold">Checklist před plánovanou operací</h2>
          <ul className="mt-6 grid gap-2">
            {items.map((item) => <li key={item}><label className="flex cursor-pointer items-start gap-3 rounded-xl bg-[#f4f8f7] p-4 text-sm leading-6 text-[#385360]"><input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[#117c84]" /><span>{item}</span></label></li>)}
          </ul>
        </div>
      </section>
    </PageContainer>
  );
}
