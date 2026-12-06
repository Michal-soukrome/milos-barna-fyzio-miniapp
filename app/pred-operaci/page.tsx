import type { Metadata } from "next";
import Link from "next/link";
import PageContainer from "@/components/PageContainer";
import ReferencePageHero from "@/components/ReferencePageHero";

export const metadata: Metadata = {
  title: "Před operací | Miloš Barna",
  description: "Co si ověřit před plánovanou operací.",
};

const preparations = [
  { title: "Nástup do nemocnice", text: "Ověřte si datum, čas a místo nástupu u operačního pracoviště." },
  { title: "Vyšetření a dokumenty", text: "Zjistěte, jaká vyšetření a dokumenty od vás pracoviště požaduje." },
  { title: "Berle a ortéza", text: "Zeptejte se, zda budete pomůcky potřebovat, jaké a kde je získáte." },
  { title: "Pokyny k přípravě", text: "Řiďte se pokyny svého operačního a anesteziologického týmu." },
];

export default function BeforeSurgeryPage() {
  return (
    <PageContainer>
      <ReferencePageHero label="Před operací" title="Čeká mě operace" description="Připravte si vše potřebné a ověřte si jednotlivé kroky u svého operačního pracoviště." />
      <section className="py-12">
        <h2 className="text-3xl font-extrabold tracking-tight">Co si předem ověřit</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {preparations.map(({ title, text }) => (
            <li key={title} className="reference-card p-6">
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#5d7380]">{text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 rounded-r-xl border-l-4 border-[#117c84] bg-[#e6f3f1] p-5 text-sm leading-6 text-[#31525d]">Termín, potřebná vyšetření a pomůcky se liší podle výkonu a pracoviště. Konkrétní pokyny vám poskytne váš ošetřující tým.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/dokumenty#checklist" className="inline-flex min-h-12 items-center rounded-xl bg-[#117c84] px-5 text-sm font-bold text-white hover:bg-[#096269]">Otevřít checklist ↗</Link>
          <Link href="/faq" className="inline-flex min-h-12 items-center rounded-xl border border-[#ccdadd] px-5 text-sm font-bold hover:bg-[#e9f4f2]">Časté dotazy ↗</Link>
        </div>
      </section>
    </PageContainer>
  );
}
