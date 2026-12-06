import type { Metadata } from "next";
import PageContainer from "@/components/PageContainer";
import Link from "next/link";
import ReferencePageHero from "@/components/ReferencePageHero";
import DiagnosisBrowser, {
  type BrowserGroup,
} from "@/components/DiagnosisBrowser";
import { getDiagnoses } from "@/sanity/lib/diagnoses";
import { isSanityConfigured } from "@/sanity/lib/client";
import { DIAGNOSIS_CATEGORIES } from "@/sanity/lib/diagnosis-categories";
import type { DiagnosisSummary } from "@/sanity/lib/types";

export const metadata: Metadata = {
  title: "Diagnózy | Miloš Barna",
  description:
    "Srozumitelné informace o diagnózách, typech poranění a možnostech léčby.",
};

export const revalidate = 300;

export default async function DiagnosesPage() {
  const diagnoses = await getDiagnoses();
  const groups = groupDiagnosesByCategory(diagnoses);

  return (
    <PageContainer>
      <ReferencePageHero label="Diagnózy" title="Diagnózy a možnosti léčby" description="Srozumitelné informace o diagnózách, typech poranění a možnostech léčby." />
      <section className="pt-8">
        <div className="rounded-r-xl border-l-4 border-[#117c84] bg-[#e6f3f1] p-5 text-sm leading-6 text-[#31525d]">
          <p><strong>Je operace nutná?</strong> Záleží na vašich obtížích a nálezu. O možnostech léčby a případné operaci rozhodujete s ošetřujícím lékařem.</p>
          <Link href="/vykony" className="mt-2 inline-block font-bold text-[#096269] underline">Přehled operačních výkonů ↗</Link>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Základem úspěšné léčby onemocnění a deformit nohy je správné stanovení
          diagnózy. Nejčastějším důvodem návštěvy ortopedické ambulance je
          bolest, jejíž charakter a lokalizace mohou napovědět, o jaký problém
          se jedná. Dalším častým důvodem je změna tvaru nohy (deformita) a
          obava z jejího dalšího zhoršování.
          <br />
          Na této stránce najdete přehled nejčastějších diagnóz a obtíží, se
          kterými pacienti vyhledávají lékařskou péči. Jednotlivé stavy se mohou
          vzájemně kombinovat a postižení může současně zasahovat více oblastí
          nohy. Ke stanovení přesné diagnózy je proto nezbytné klinické
          vyšetření lékařem, které může být podle potřeby doplněno zobrazovacími
          metodami, například rentgenovým vyšetřením.
        </p>

        {!isSanityConfigured ? (
          <p className="mt-8 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950">
            Knihovna diagnóz zatím není připojena k redakčnímu systému.
          </p>
        ) : groups.length > 0 ? (
          <DiagnosisBrowser groups={groups} />
        ) : (
          <p className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-relaxed text-slate-600">
            Diagnózy budou zveřejněny po odborném zpracování a lékařské
            kontrole.
          </p>
        )}
      </section>
    </PageContainer>
  );
}

// Only the fields the client needs are serialized into the page payload.
function groupDiagnosesByCategory(
  diagnoses: DiagnosisSummary[],
): BrowserGroup[] {
  return DIAGNOSIS_CATEGORIES.map(({ value, label }) => ({
    key: value,
    label,
    diagnoses: diagnoses
      .filter((diagnosis) => diagnosis.category === value)
      .map(({ _id, slug, title, summary }) => ({
        _id,
        slug,
        title,
        summary,
      })),
  })).filter((group) => group.diagnoses.length > 0);
}
