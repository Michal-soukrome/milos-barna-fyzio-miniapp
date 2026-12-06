import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, ClipboardList, HeartPulse, Stethoscope } from "lucide-react";
import PageContainer from "@/components/PageContainer";

export const metadata: Metadata = {
  title: "Miloš Barna | Srozumitelně před zákrokem i po něm",
  description: "Srozumitelné informace a praktické pokyny před zákrokem i po něm.",
};

const destinations = [
  { href: "/diagnozy", title: "Mám diagnózu", description: "Co znamená moje diagnóza a kdy se zvažuje operace?", action: "Najít diagnózu", icon: HeartPulse },
  { href: "/pred-operaci", title: "Čeká mě operace", description: "Co zařídit, kdy nastoupit a jaké pomůcky budu potřebovat?", action: "Připravit se na operaci", icon: ClipboardList },
  { href: "/po-operaci", title: "Jsem po operaci", description: "Hledám informace o zotavení nebo mám obtíže.", action: "Informace po operaci", icon: BookOpen },
];

export default function HomePage() {
  return (
    <PageContainer>
      <section className="pb-12 pt-4 sm:pb-16 sm:pt-8">
        <p className="reference-eyebrow">Informace pro pacienty</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Co právě řešíte?</h1>
        <p className="mt-3 text-base leading-7 text-[#5d7380]">Vyberte situaci, která vám nejlépe odpovídá.</p>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {destinations.map(({ href, title, description, action, icon: Icon }) => (
            <li key={href}>
              <Link href={href} className="reference-card group flex h-full flex-col p-7 transition hover:-translate-y-1 hover:border-[#99d6d2] hover:shadow-lg">
                <span className="grid h-13 w-13 place-items-center rounded-2xl bg-[#e6f4f2] text-[#117c84]"><Icon aria-hidden="true" /></span>
                <h2 className="mt-5 text-xl font-bold">{title}</h2>
                <p className="mt-3 flex-1 text-sm leading-7 text-[#5d7380]">{description}</p>
                <span className="mt-6 text-sm font-bold text-[#117c84] group-hover:underline">{action} ↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid items-center gap-10 py-4 sm:py-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="reference-eyebrow">Informace pro pacienty</p>
          <h2 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-[-0.05em] text-[#172d3d] sm:text-6xl">
            Zpátky k pohybu.<br /><span className="text-[#117c84]">S informacemi, kterým rozumíte.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-[#5d7380] sm:text-lg">
            Jsem lékař Miloš Barna. Pomáhám pacientům zorientovat se před zákrokem i po něm. Najdete zde srozumitelné informace a praktické pokyny.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/kontakt" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#117c84] px-5 py-3 text-sm font-bold text-white hover:bg-[#096269]">Kontakt <ArrowUpRight aria-hidden="true" size={16} /></Link>
            <Link href="/pruvodce" className="inline-flex min-h-12 items-center rounded-xl border border-[#ccdadd] px-5 py-3 text-sm font-bold hover:bg-[#e9f4f2]">Průvodce pro pacienty</Link>
          </div>
          <div className="mt-9 flex items-center gap-3 border-t border-[#dfe9e8] pt-5 text-sm text-[#5d7380]">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#e6f4f2] text-[#117c84]"><Stethoscope aria-hidden="true" size={20} /></span>
            Srozumitelně před zákrokem i po něm
          </div>
        </div>
        <div className="relative min-h-[350px] overflow-hidden rounded-[28px] bg-gradient-to-br from-[#164258] to-[#0c273b] shadow-xl sm:min-h-[490px]">
          <Image src="/milos/milos_barna_ml.jpeg" alt="Portrét MUDr. Miloše Barny" fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover object-top" />
          <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/20 bg-[#123247]/80 p-4 text-white backdrop-blur">
            <p className="font-bold">MUDr. Miloš Barna, Ph.D.</p>
            <p className="mt-1 text-sm text-teal-100">Informace a podpora pro pacienty</p>
          </div>
        </div>
      </section>

      <section className="grid gap-8 border-t border-[#dfe9e8] py-12 md:grid-cols-2 md:items-center sm:py-16">
        <div className="grid min-h-64 place-items-center rounded-3xl bg-[#e4eeef] text-7xl font-extrabold tracking-tighter text-[#236e76]">MB</div>
        <div>
          <p className="reference-eyebrow">O mně</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Odbornost spojená s osobním přístupem.</h2>
          <p className="mt-5 leading-7 text-[#5d7380]">Záleží mi na tom, abyste věděli, co vás čeká a kam se obrátit, když potřebujete další informace.</p>
          <Link href="/o-mne" className="mt-6 inline-flex min-h-12 items-center rounded-xl border border-[#ccdadd] px-5 text-sm font-bold hover:bg-[#e9f4f2]">Více o mně ↗</Link>
        </div>
      </section>

      <section className="reference-hero flex flex-col gap-6 rounded-[28px] p-8 sm:p-12 md:flex-row md:items-center md:justify-between">
        <div><p className="reference-eyebrow !text-teal-200">Pacientské centrum</p><h2 className="mt-3 text-3xl font-extrabold tracking-tight">Vše důležité na jednom místě.</h2><p className="mt-3 max-w-xl text-sm leading-7 text-[#c7dce2]">Projděte si praktické informace, rady a tipy pro svou situaci.</p></div>
        <Link href="/poradna" className="relative inline-flex min-h-12 shrink-0 items-center justify-center rounded-xl bg-white px-5 text-sm font-bold text-[#123247] hover:bg-teal-50">Otevřít poradnu ↗</Link>
      </section>
      <p className="mt-8 text-sm leading-7 text-[#5d7380]">Informace o klinice najdete také na <a href="https://www.barnamedical.cz/?utm_source=mudrbarna.cz&utm_medium=referral&utm_campaign=homepage" target="_blank" rel="noopener noreferrer" className="font-bold text-[#117c84] underline">webu Barna Medical ↗</a>.</p>
    </PageContainer>
  );
}
