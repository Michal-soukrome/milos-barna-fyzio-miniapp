import type { Metadata } from "next";
import { ArrowUpRight, CalendarCheck, Mail, MapPin, Phone } from "lucide-react";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import { BOOKING_URL } from "@/content/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Kontakt | MUDr. Miloš Barna",
  "Kontakt a online objednání k ortopedovi MUDr. Miloši Barnovi, Ph.D.",
);

const contactDetails = [
  { label: "Adresa", value: "[Doplnit]", icon: MapPin },
  { label: "Telefon", value: "[Doplnit]", icon: Phone },
  { label: "E-mail", value: "[Doplnit]", icon: Mail },
];

export default function ContactPage() {
  return (
    <Container>
      <PageHero crumbs={[{ label: "Kontakt" }]} title="Kontakt a objednání" description="Nejrychleji se objednáte online – termín si vyberete sami." />
      <section className="grid gap-4 py-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="flex flex-col justify-between gap-8 rounded-[1.5rem] bg-ink p-8 text-paper sm:p-10">
          <div>
            <CalendarCheck aria-hidden="true" size={36} className="text-paper/60" />
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Objednání online</h2>
            <p className="mt-3 max-w-md text-paper/75">Volné termíny najdete na portálu Návštěva lékaře. Rezervace zabere pár minut.</p>
          </div>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-cta self-start">
            Vybrat termín <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>
        <dl className="grid gap-4">
          {contactDetails.map(({ label, value, icon: Icon }) => (
            // dl > div > dt + dd only (screen readers); the icon lives inside dt.
            <div key={label} className="card relative flex min-h-22 flex-col justify-center py-4 pr-5 pl-[5.25rem]">
              <dt className="text-sm text-ink-soft">
                <span aria-hidden="true" className="absolute top-1/2 left-5 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-brand-tint text-brand">
                  <Icon size={22} />
                </span>
                {label}
              </dt>
              <dd className="font-bold">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </Container>
  );
}
