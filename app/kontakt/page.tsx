import type { Metadata } from "next";
import PageContainer from "@/components/PageContainer";
import ReferencePageHero from "@/components/ReferencePageHero";

export const metadata: Metadata = {
  title: "Kontakt | Miloš Barna",
  description: "Jak se se mnou spojit.",
};

const contactDetails = [
  { label: "Adresa", value: "[Doplnit]" },
  { label: "Telefon", value: "[Doplnit]" },
  { label: "E-mail", value: "[Doplnit]" },
  {
    label: "Další odkazy",
    value: "[Doplnit]",
  },
];

export default function ContactPage() {
  return (
    <PageContainer>
      <ReferencePageHero label="Kontakt" title="Kde mě najdete a jak se spojit" description="Kontaktní informace a možnosti, jak se na mě obrátit." />
      <section className="py-10">
        <header>
          <p className="reference-eyebrow">Kontaktní informace</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight">Spojte se se mnou</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
            Potřebujete se na něco zeptat?
          </p>

          <dl className="mt-8 grid gap-3 sm:grid-cols-2">
            {contactDetails.map((item) => (
              <div
                key={item.label}
                className="reference-card p-6"
              >
                <dt className="text-sm font-bold text-slate-800">
                  {item.label}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </header>
      </section>
    </PageContainer>
  );
}
