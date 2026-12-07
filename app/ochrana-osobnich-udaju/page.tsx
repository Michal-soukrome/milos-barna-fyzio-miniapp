import type { Metadata } from "next";
import PageContainer from "@/components/PageContainer";
import ReferencePageHero from "@/components/ReferencePageHero";

export const metadata: Metadata = { title: "Ochrana osobních údajů | MUDr. Miloš Barna" };

export default function PrivacyPage() {
  return (
    <PageContainer>
      <ReferencePageHero crumbs={[{ label: "Ochrana osobních údajů" }]} title="Ochrana osobních údajů" />
      <article className="md mx-auto max-w-3xl py-10">
        <h2>Správce</h2>
        <p>Správcem je MUDr. Miloš Barna, Ph.D. Adresa: [Doplnit]. E-mail: [Doplnit].</p>

        <h2>Jaké údaje zpracováváme</h2>
        <p>
          Web je informační. Nevyžaduje registraci a nepoužívá analytické ani reklamní cookies.
        </p>
        <p>
          Při návštěvě mohou být v technických záznamech poskytovatele hostingu (Vercel) krátkodobě zpracovány
          údaje potřebné k doručení stránky a ochraně služby, například IP adresa, čas požadavku a informace
          o prohlížeči. Právním základem je oprávněný zájem na provozu a zabezpečení webu.
        </p>
        <p>
          Pokud si necháte poslat odkaz na stránku e-mailem, zpracujeme zadanou e-mailovou adresu jen za
          účelem doručení zprávy. E-mail doručuje služba Resend; adresu neukládáme a nepoužíváme ji
          k ničemu jinému. Právním základem je vyřízení vaší žádosti.
        </p>
        <p>
          Objednání probíhá na externím portálu Návštěva lékaře, který zpracovává údaje podle vlastních
          podmínek.
        </p>

        <h2>Vaše práva</h2>
        <p>
          Máte právo na přístup ke svým údajům, jejich opravu nebo výmaz, omezení zpracování a vznesení
          námitky. Obrátit se můžete na správce nebo podat stížnost u{" "}
          <a href="https://uoou.gov.cz/" target="_blank" rel="noopener noreferrer">
            Úřadu pro ochranu osobních údajů
          </a>
          .
        </p>
      </article>
    </PageContainer>
  );
}
