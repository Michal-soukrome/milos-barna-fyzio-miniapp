import type { Metadata } from "next";
import Link from "next/link";
import PageContainer from "@/components/PageContainer";
import ReferencePageHero from "@/components/ReferencePageHero";

export const metadata: Metadata = {
  title: "Časté dotazy | Miloš Barna",
  description: "Kde najít informace a pokyny pro pacienty.",
};

const questions = [
  { question: "Kde najdu informace o své diagnóze?", text: "Zveřejněné informace najdete v přehledu diagnóz.", href: "/diagnozy", link: "Prohlédnout diagnózy" },
  { question: "Kde najdu rady před zákrokem a po něm?", text: "Praktické rady a cvičení najdete v poradně. Individuální pokyny vašeho ošetřujícího týmu mají vždy přednost.", href: "/poradna", link: "Otevřít poradnu" },
  { question: "Jak najdu informace pro svou situaci?", text: "Průvodce vám pomůže vyhledat zveřejněné rady podle oblasti a příznaků.", href: "/pruvodce", link: "Otevřít průvodce" },
  { question: "Kde najdu kontakt?", text: "Kontaktní informace najdete na stránce Kontakt.", href: "/kontakt", link: "Přejít na kontakt" },
];

export default function FaqPage() {
  return (
    <PageContainer>
      <ReferencePageHero label="Časté dotazy" title="Odpovědi na otázky pacientů" description="Rychlá orientace v informacích a pokynech na tomto webu." />
      <section className="mx-auto max-w-4xl py-12">
        <p className="reference-eyebrow">Rychlé informace</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight">Nejčastější otázky</h2>
        <div className="mt-8 grid gap-3">
          {questions.map(({ question, text, href, link }) => (
            <details key={question} className="reference-card group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-bold [&::-webkit-details-marker]:hidden">
                {question}<span aria-hidden="true" className="text-xl text-[#117c84] group-open:hidden">+</span><span aria-hidden="true" className="hidden text-xl text-[#117c84] group-open:block">−</span>
              </summary>
              <div className="px-5 pb-5 text-sm leading-7 text-[#5d7380]"><p>{text}</p><Link className="mt-2 inline-block font-bold text-[#117c84] hover:underline" href={href}>{link} ↗</Link></div>
            </details>
          ))}
        </div>
        <p className="mt-6 rounded-r-xl border-l-4 border-[#117c84] bg-[#e6f3f1] p-5 text-sm leading-6 text-[#31525d]">Informace na webu nenahrazují individuální pokyny ošetřujícího lékaře.</p>
      </section>
    </PageContainer>
  );
}
