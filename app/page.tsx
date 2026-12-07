import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, ClipboardList, HeartPulse } from "lucide-react";
import PageContainer from "@/components/PageContainer";
import { BOOKING_URL, SITUATIONS } from "@/content/data";

const icons = { "mam-diagnozu": HeartPulse, "pred-operaci": ClipboardList, "po-operaci": BookOpen };

export default function HomePage() {
  return (
    <PageContainer>
      <section className="pb-12 pt-4 sm:pb-16 sm:pt-8">
        <p className="reference-eyebrow">Informace pro pacienty</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Co právě řešíte?</h1>
        <p className="mt-3 text-base leading-7 text-[#5d7380]">Vyberte situaci, která vám nejlépe odpovídá.</p>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {SITUATIONS.map(({ slug, title, question }) => {
            const Icon = icons[slug];
            return (
              <li key={slug}>
                <Link href={`/${slug}`} className="reference-card card-link group flex h-full flex-col p-7">
                  <span className="grid h-13 w-13 place-items-center rounded-2xl bg-[#e6f4f2] text-[#117c84]"><Icon aria-hidden="true" /></span>
                  <h2 className="mt-5 text-xl font-bold">{title}</h2>
                  <p className="mt-3 flex-1 text-sm leading-7 text-[#5d7380]">{question}</p>
                  <span className="mt-6 text-sm font-bold text-[#117c84] group-hover:underline">Pokračovat →</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="grid items-center gap-10 border-t border-[#dfe9e8] py-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="reference-eyebrow">O mně</p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Zpátky k pohybu.<br /><span className="text-[#117c84]">S informacemi, kterým rozumíte.</span>
          </h2>
          <p className="mt-5 max-w-xl leading-7 text-[#5d7380]">
            Jsem ortoped MUDr. Miloš Barna, Ph.D. Věnuji se koleni, kyčli a rameni. Na webu najdete srozumitelné informace před zákrokem i po něm.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">Objednat se <ArrowUpRight aria-hidden="true" size={16} /></a>
            <Link href="/o-mne" className="btn-secondary">Více o mně</Link>
          </div>
        </div>
        <div className="relative min-h-[350px] overflow-hidden rounded-[28px] bg-gradient-to-br from-[#164258] to-[#0c273b] shadow-xl sm:min-h-115">
          <Image src="/milos/milos_barna_ml.jpeg" alt="Portrét MUDr. Miloše Barny" fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover object-top" />
        </div>
      </section>
    </PageContainer>
  );
}
