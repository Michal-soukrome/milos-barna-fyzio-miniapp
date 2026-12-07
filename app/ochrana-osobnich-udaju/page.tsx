import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Ochrana osobních údajů | MUDr. Miloš Barna",
  "Jak web zpracovává osobní údaje: hosting, odeslání odkazu e-mailem a asistent, který dotazy nikam neposílá.",
);

export default function PrivacyPage() {
  return (
    <Container>
      <PageHero crumbs={[{ label: "Ochrana osobních údajů" }]} title="Ochrana osobních údajů" />
      <Container as="article" size="reading" className="md py-10">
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
          Asistent v pravém dolním rohu vyhledává odpověď přímo ve vašem prohlížeči. Text dotazu se
          nikam neodesílá ani neukládá.
        </p>
        <p>
          Checklist před operací si odškrtnuté body pamatuje jen ve vašem prohlížeči (úložiště localStorage),
          abyste se k němu mohli vrátit. Nic se neodesílá; záznam smažete tlačítkem „Začít znovu“ nebo vymazáním
          dat prohlížeče.
        </p>

        <h2>Odeslání odkazu e-mailem</h2>
        <p>
          Pokud si necháte poslat odkaz na stránku e-mailem, zpracujeme zadanou e-mailovou adresu a odkaz na
          vybranou stránku. E-mail doručuje služba Resend (Resend, Inc., USA). Odkaz obsahuje adresu stránky,
          ze které může být patrné téma, například název diagnózy nebo „po operaci kolene“. Resend tak může
          zjistit, že na danou e-mailovou adresu byl zaslán odkaz na určité zdravotní téma.
        </p>
        <p>
          My adresu ani odkaz neukládáme a nepoužíváme k ničemu jinému. Resend může vést záznamy o odeslaných
          zprávách (adresát, čas, obsah) po dobu a za podmínek stanovených v jeho smluvních podmínkách; může
          přitom docházet k předání údajů mimo Evropský hospodářský prostor. Zadáním adresy a odesláním
          s tímto zpracováním souhlasíte. Pokud si to nepřejete, použijte místo e-mailu QR kód, který se
          zpracovává jen ve vašem zařízení.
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
      </Container>
    </Container>
  );
}
