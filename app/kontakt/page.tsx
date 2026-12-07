import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/Container";
import ReferencePageHero from "@/components/ReferencePageHero";
import { BOOKING_URL } from "@/content/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Kontakt | MUDr. Miloš Barna",
  "Kontakt a online objednání k ortopedovi MUDr. Miloši Barnovi, Ph.D.",
);

const contactDetails = [
  { label: "Adresa", value: "[Doplnit]" },
  { label: "Telefon", value: "[Doplnit]" },
  { label: "E-mail", value: "[Doplnit]" },
];

export default function ContactPage() {
  return (
    <Container>
      <ReferencePageHero crumbs={[{ label: "Kontakt" }]} title="Kontakt a objednání" />
      <section className="py-10">
        <div className="reference-card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold">Objednání online</h2>
            <p className="mt-1 text-sm text-[#5d7380]">Termín si vyberete přes portál Návštěva lékaře.</p>
          </div>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary shrink-0">
            Objednat se <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
        <dl className="mt-4 grid gap-3 sm:grid-cols-3">
          {contactDetails.map((item) => (
            <div key={item.label} className="reference-card p-6">
              <dt className="text-sm font-bold">{item.label}</dt>
              <dd className="mt-2 text-sm text-[#5d7380]">{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </Container>
  );
}
