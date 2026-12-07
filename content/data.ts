/**
 * Veškerý obsah webu na jednom místě.
 *
 * - Texty tipů (`text`) jsou v Markdownu (## nadpis, **tučně**, - odrážka).
 * - Dlouhý text diagnózy patří do `content/diagnozy/<page>.md`; diagnóza
 *   s vyplněným `page` dostane vlastní stránku /diagnozy/<page>.
 * - PDF soubory dejte do `public/dokumenty/`. Tlačítko ke stažení se zobrazí,
 *   jen když soubor existuje.
 */

/** Public address of the site – used for the sitemap, social previews and search engines. */
export const SITE_URL = "https://mudrbarna.cz";

export const BOOKING_URL =
  "https://www.navstevalekare.cz/lekari/ortoped-ortopedie-s51015/praha-kraj-k313/praha-4-o580/krc-m11161/mudr-milos-barna-d40379.html";

// ---------------------------------------------------------------------------
// Krok 1: situace pacienta

export const SITUATIONS = [
  {
    slug: "mam-diagnozu",
    title: "Mám diagnózu",
    question: "Co znamená moje diagnóza a je nutná operace?",
  },
  {
    slug: "pred-operaci",
    title: "Čeká mě operace",
    question: "Co zařídit, kdy nastoupit a jaké pomůcky budu potřebovat?",
  },
  {
    slug: "po-operaci",
    title: "Jsem po operaci",
    question: "Hledám informace o zotavení nebo mám obtíže.",
  },
] as const;

export type SituationSlug = (typeof SITUATIONS)[number]["slug"];

// ---------------------------------------------------------------------------
// Krok 2: část těla ("nevim" = diagnózy ze všech částí)

export const BODY_PARTS = [
  { slug: "koleno", title: "Koleno" },
  { slug: "kycel", title: "Kyčel" },
  { slug: "rameno", title: "Rameno" },
] as const;

export type BodyPartSlug = (typeof BODY_PARTS)[number]["slug"];
export const UNKNOWN_PART = { slug: "nevim", title: "Nevím přesně" } as const;

// ---------------------------------------------------------------------------
// Nemocnice: kdy volají ohledně nástupu k operaci

export const HOSPITALS: {
  name: string;
  callsDaysBefore: string;
  phone?: string;
}[] = [
  { name: "FN Motol", callsDaysBefore: "[doplnit]" },
  { name: "ISCARE", callsDaysBefore: "14 dní", phone: "+420 234 770 100" },
  { name: "Nemocnice Brandýs", callsDaysBefore: "3 dny" },
];

// ---------------------------------------------------------------------------
// Diagnózy

export type Diagnosis = {
  title: string;
  bodyPart: BodyPartSlug;
  summary: string;
  /** Název souboru v content/diagnozy/ (bez .md) → vlastní stránka. */
  page?: string;
  /** Stav po operaci – zobrazí se jen v situaci „Jsem po operaci“. */
  afterSurgery?: true;
};

export const DIAGNOSES: Diagnosis[] = [
  // Koleno
  {
    bodyPart: "koleno",
    title: "Artróza kolenního kloubu (gonartróza)",
    summary:
      "Degenerativní onemocnění chrupavky a kloubu s bolestí při zátěži, ztuhlostí a omezením pohybu.",
  },
  {
    bodyPart: "koleno",
    title: "Bakerova cysta",
    summary:
      "Výchlipka kloubního pouzdra v podkolení, tlak a bolest při plné flexi.",
  },
  {
    bodyPart: "koleno",
    title: "Bursitida kolene",
    summary:
      "Zánět burzy (prepatelární, infrapatelární, pes anserinus) s lokálním otokem a bolestí.",
  },
  {
    bodyPart: "koleno",
    title: "Chondromalacie čéšky",
    summary: "Změkčení a poškození chrupavky na zadní ploše čéšky.",
  },
  {
    bodyPart: "koleno",
    title: "Femoropatelární bolestivý syndrom",
    summary:
      "Bolest v přední části kolene při dřepu, chůzi do schodů a delším sedu.",
  },
  {
    bodyPart: "koleno",
    title: "Luxace čéšky / patelofemorální nestabilita",
    summary: "Opakované vyskočení čéšky ze žlábku, často u mladých žen.",
  },
  {
    bodyPart: "koleno",
    title: "Léze laterálního kolaterálního vazu",
    summary:
      "Poranění při varózním stresu, často v kombinaci s poraněním zadního rohu kloubního pouzdra.",
  },
  {
    bodyPart: "koleno",
    title: "Léze mediálního kolaterálního vazu",
    summary: "Poranění při valgózním stresu, bolest na vnitřní straně kolene.",
  },
  {
    bodyPart: "koleno",
    title: "Léze menisku (mediálního / laterálního)",
    summary:
      "Bolest v kloubní štěrbině, zaklesávání, výpotek, často po rotačním traumatu.",
    page: "leze-menisku-medialniho-lateralniho",
  },
  {
    bodyPart: "koleno",
    title: "Léze předního zkříženého vazu (LCA)",
    summary:
      "Nejčastěji sportovní úraz s pocitem nestability a „podklesávání“ kolene.",
    page: "leze-predniho-zkrizeneho-vazu-lca",
  },
  {
    bodyPart: "koleno",
    title: "Léze zadního zkříženého vazu (LCP)",
    summary:
      "Vzniká nárazem na přední stranu bérce při flexi kolene, bolest a zadní nestabilita.",
  },
  {
    bodyPart: "koleno",
    title: "Osgood-Schlatterova choroba",
    summary: "Bolestivá apofyzitida tuberositas tibiae v období růstu.",
  },
  {
    bodyPart: "koleno",
    title: "Osteonekróza kolene",
    summary: "Porucha prokrvení kosti s náhlou, noční bolestí.",
  },
  {
    bodyPart: "koleno",
    title: "Postižení chrupavky kolene (chondropatie, osteochondrální léze)",
    summary: "Lokální poškození chrupavky s bolestí při zátěži a výpotky.",
    page: "postizeni-chrupavky-kolene-chondropatie-osteochondralni-leze",
  },
  {
    bodyPart: "koleno",
    title: "Syndrom iliotibiálního traktu (runner’s knee)",
    summary: "Bolest zevní strany kolene u běžců a cyklistů.",
  },
  {
    bodyPart: "koleno",
    title: "Syndrom tukového tělesa (Hoffova choroba)",
    summary: "Zduření a útlak Hoffova tělesa s bolestí při extenzi.",
  },
  {
    bodyPart: "koleno",
    title: "Tendinopatie patelární šlachy (jumper’s knee)",
    summary: "Přetížení šlachy pod čéškou, typické u skokanských sportů.",
  },
  {
    bodyPart: "koleno",
    title: "Zlomeniny kolenní oblasti",
    summary: "Zlomeniny čéšky, tibiálního plató nebo distálního femuru.",
  },
  {
    bodyPart: "koleno",
    afterSurgery: true,
    title: "Stav po operaci menisku",
    summary:
      "Rehabilitace po resekci nebo sutuře, odlišná zátěžová omezení podle typu zákroku.",
    page: "leze-menisku-medialniho-lateralniho",
  },
  {
    bodyPart: "koleno",
    afterSurgery: true,
    title: "Stav po rekonstrukci LCA",
    summary:
      "Postupná progrese od mobility a kontroly otoku k plné zátěži a návratu ke sportu.",
    page: "leze-predniho-zkrizeneho-vazu-lca",
  },
  {
    bodyPart: "koleno",
    afterSurgery: true,
    title: "Stav po endoprotéze kolene",
    summary:
      "Rehabilitace po náhradě kloubu, režimová opatření, obnova hybnosti a síly.",
  },

  // Kyčel
  {
    bodyPart: "kycel",
    title: "Artróza kyčelního kloubu (koxartróza)",
    summary:
      "Degenerace chrupavky s bolestí v třísle, omezenou vnitřní rotací a ztuhlostí.",
  },
  {
    bodyPart: "kycel",
    title: "Avaskulární nekróza hlavice femuru",
    summary: "Odumírání kosti hlavice s progresí do kolapsu a artrózy.",
  },
  {
    bodyPart: "kycel",
    title: "Dysplazie kyčle",
    summary:
      "Nedostatečné krytí hlavice jamkou, předčasná artróza a nestabilita.",
  },
  {
    bodyPart: "kycel",
    title: "Epifyzeolýza hlavice femuru",
    summary: "Posun růstové štěrbiny u adolescentů, urgentní ortopedický stav.",
  },
  {
    bodyPart: "kycel",
    title: "Femoroacetabulární impingement (FAI)",
    summary:
      "Abnormální tvar hlavice nebo jamky způsobující střet kostí a bolest při flexi a rotaci.",
  },
  {
    bodyPart: "kycel",
    title: "Léze labra acetabula",
    summary: "Roztržení labra s bolestí, lupáním nebo zaklesáváním v kyčli.",
  },
  {
    bodyPart: "kycel",
    title: "Perthesova choroba",
    summary:
      "Dětská avaskulární nekróza hlavice femuru, kulhání a bolest kyčle či kolene.",
  },
  {
    bodyPart: "kycel",
    title: "Syndrom lupavé kyčle (coxa saltans)",
    summary:
      "Slyšitelné či hmatné přeskakování šlach (iliotibiální trakt, iliopsoas).",
  },
  {
    bodyPart: "kycel",
    title: "Syndrom piriformis",
    summary:
      "Tlak m. piriformis na n. ischiadicus s bolestí hýždě a propagací do dolní končetiny.",
  },
  {
    bodyPart: "kycel",
    title: "Tendinopatie adduktorů",
    summary:
      "Bolest na vnitřní straně stehna a v třísle při zátěži a sprintech.",
  },
  {
    bodyPart: "kycel",
    title: "Tendinopatie hamstringů (proximální)",
    summary: "Bolest u sedací kosti při sedu, předklonu a běhu.",
  },
  {
    bodyPart: "kycel",
    title: "Trochanterická bolestivá burzitida / gluteální tendinopatie",
    summary: "Bolest zevní strany kyčle, zhoršená ležením na boku.",
  },
  {
    bodyPart: "kycel",
    title: "Zlomenina krčku femuru",
    summary:
      "Častá zlomenina seniorů po pádu, bolest v třísle a nemožnost zátěže.",
  },
  {
    bodyPart: "kycel",
    afterSurgery: true,
    title: "Stav po endoprotéze kyčle",
    summary: "Pooperační rehabilitace, režimová opatření a zátěžová progrese.",
  },

  // Rameno
  {
    bodyPart: "rameno",
    title: "Adhezivní kapsulitida (frozen shoulder)",
    summary:
      "Postupná ztuhlost a bolest kloubního pouzdra s omezením zejména zevní rotace.",
  },
  {
    bodyPart: "rameno",
    title: "Artróza akromioklavikulárního kloubu",
    summary:
      "Bolest na vrcholu ramene, zhoršená horizontální addukcí a zvedáním.",
  },
  {
    bodyPart: "rameno",
    title: "Artróza ramenního kloubu",
    summary:
      "Degenerace glenohumerálního kloubu s bolestí, ztuhlostí a krepitací.",
  },
  {
    bodyPart: "rameno",
    title: "Kalcifikující tendinitida",
    summary:
      "Ložiska kalcifikace ve šlachách manžety s akutní, velmi silnou bolestí.",
  },
  {
    bodyPart: "rameno",
    title: "Léze labra (SLAP, Bankart)",
    summary: "Poranění labra glenoidu s bolestí, lupáním a nestabilitou.",
  },
  {
    bodyPart: "rameno",
    title: "Nestabilita a luxace ramene",
    summary:
      "Opakované vykloubení nebo pocit nejistoty, nejčastěji předně-dolní směr.",
    page: "nestabilita-a-luxace-ramene",
  },
  {
    bodyPart: "rameno",
    title: "Poranění AC kloubu (luxace)",
    summary:
      "Poranění vazů akromioklavikulárního skloubení po pádu na rameno, prominence klavikuly.",
  },
  {
    bodyPart: "rameno",
    title: "Ruptura rotátorové manžety",
    summary:
      "Parciální nebo kompletní přetržení šlach s oslabením a omezenou elevací.",
    page: "ruptura-rotatorove-manzety",
  },
  {
    bodyPart: "rameno",
    title: "Skapulární dyskineze",
    summary:
      "Porucha pohybu a kontroly lopatky, často příčina přetížení ramene.",
  },
  {
    bodyPart: "rameno",
    title: "Subakromiální bolestivý syndrom (impingement)",
    summary:
      "Bolest při elevaci paže a zvedání nad hlavu z útlaku měkkých tkání pod akromionem.",
    page: "subakromialni-bolestivy-syndrom-impingement",
  },
  {
    bodyPart: "rameno",
    title: "Tendinopatie dlouhé hlavy bicepsu",
    summary: "Bolest v přední části ramene, zhoršená předpažením a zvedáním.",
  },
  {
    bodyPart: "rameno",
    title: "Tendinopatie rotátorové manžety",
    summary:
      "Přetížení šlach, nejčastěji supraspinatu, s bolestí při abdukci a v noci.",
  },
  {
    bodyPart: "rameno",
    title: "Zlomenina klíční kosti",
    summary:
      "Častá úrazová zlomenina s bolestí, deformitou a omezením pohybu paže.",
  },
  {
    bodyPart: "rameno",
    title: "Zlomenina proximálního humeru",
    summary:
      "Typická u starších osob po pádu, otok a hematom v oblasti ramene.",
  },
  {
    bodyPart: "rameno",
    afterSurgery: true,
    title: "Stav po operaci rotátorové manžety",
    summary: "Ochrana sutury, pasivní až aktivní mobilizace a posilování.",
    page: "ruptura-rotatorove-manzety",
  },
  {
    bodyPart: "rameno",
    afterSurgery: true,
    title: "Stav po endoprotéze ramene",
    summary:
      "Pooperační rehabilitace s postupnou mobilizací a režimovými omezeními.",
  },
];

// ---------------------------------------------------------------------------
// Obecná doporučení podle situace a části těla ("vse" = pro všechny části)

export type Tip = {
  situation: SituationSlug;
  bodyPart: BodyPartSlug | "vse";
  title: string;
  text: string;
  /** Cesta k PDF v /public, např. "/dokumenty/soubor.pdf". */
  pdf?: string;
  /** Zvýrazněný rámeček (např. co dělat při obtížích). */
  important?: true;
  /** Body k odškrtnutí – zobrazí se jako interaktivní checklist pod textem. */
  checklist?: string[];
};

const hospitalTable = [
  "| Pracoviště | Volá před nástupem | Telefon |",
  "|---|---|---|",
  ...HOSPITALS.map(
    (h) => `| ${h.name} | ${h.callsDaysBefore} | ${h.phone ?? "[doplnit]"} |`,
  ),
].join("\n");

export const TIPS: Tip[] = [
  // Mám diagnózu
  {
    situation: "mam-diagnozu",
    bodyPart: "vse",
    title: "Je operace nutná?",
    text: `Záleží na vašich obtížích a nálezu. Samotný nález na rentgenu nebo magnetické rezonanci ještě neznamená, že je operace nutná. O možnostech léčby a případné operaci rozhodujete společně s lékařem po vyšetření.

U vybraných diagnóz níže najdete podrobný text, kdy stačí rehabilitace a kdy se zvažuje operace.`,
  },

  // Před operací
  {
    situation: "pred-operaci",
    bodyPart: "vse",
    title: "Zatím mi nikdo nevolal ohledně nástupu",
    text: `Operační pracoviště vám zavolá s termínem nástupu. Každé volá s jiným předstihem:

${hospitalTable}

Pokud vám do té doby nikdo nezavolá, [doplnit: co má pacient udělat].`,
  },
  {
    situation: "pred-operaci",
    bodyPart: "vse",
    title: "Předoperační vyšetření",
    pdf: "/dokumenty/zadost-o-predoperacni-vysetreni.pdf",
    text: `Před plánovanou operací potřebujete předoperační vyšetření u svého praktického lékaře nebo internisty. Stáhněte si žádost, vytiskněte ji a vezměte ji k lékaři s sebou.

Žádost obsahuje:

- **Laboratoř:** sodík, draslík, chlor, urea, kreatinin, celková bílkovina, jaterní testy, glykémie, CRP, kyselina močová, krevní obraz, INR a aPTT, sedimentace, moč chemicky a sediment
- **EKG**
- **Interní předoperační vyšetření se závěrem**
- **RTG plic a srdce** povinně u pacientů nad 50 let a kuřáků (snímek nesmí být starší než 1 rok)`,
  },
  {
    situation: "pred-operaci",
    bodyPart: "vse",
    title: "Checklist před operací",
    text: `Odškrtejte, co už máte zařízené. Váš postup si prohlížeč zapamatuje, takže se k seznamu můžete vrátit i za pár dní.`,
    checklist: [
      "Mám potvrzený termín, čas a místo nástupu do nemocnice.",
      "Mám předoperační vyšetření a dokumenty požadované pracovištěm.",
      "Probral(a) jsem s lékařem užívané léky a alergie.",
      "Znám pokyny k přípravě v den výkonu.",
      "Vím, zda budu potřebovat berle nebo ortézu, a kde je získám.",
      "Vím, komu oznámit změnu zdravotního stavu před operací.",
      "Mám zajištěnou pomoc či doprovod po propuštění.",
    ],
  },
  {
    situation: "pred-operaci",
    bodyPart: "koleno",
    title: "Artroskopie a endoprotéza kolene",
    text: `**Artroskopie** umožňuje vyšetřit a ošetřit vybrané struktury kolene (menisky, vazy, chrupavku) pomocí kamery a nástrojů zavedených malými vstupy. Pooperační režim se liší podle výkonu – například po sešití menisku platí jiná omezení zátěže než po odstranění jeho části.

**Endoprotéza** nahrazuje poškozené kloubní plochy implantátem, typicky při pokročilé artróze. Rehabilitace se zaměřuje na bezpečnou mobilizaci a obnovení pohybu a síly.

Berle: [doplnit]. Ortéza: [doplnit].`,
  },
  {
    situation: "pred-operaci",
    bodyPart: "kycel",
    title: "Endoprotéza kyčle",
    text: `Totální endoprotéza nahrazuje poškozené kloubní plochy implantátem, nejčastěji při pokročilé koxartróze. Pooperační režim, mobilizace, prevence trombózy a fyzioterapie se řídí pokyny pracoviště a vaším zdravotním stavem.

Berle: [doplnit].`,
  },
  {
    situation: "pred-operaci",
    bodyPart: "rameno",
    title: "Artroskopie ramene",
    text: `Artroskopie je miniinvazivní metoda: přes malé kožní vstupy se do kloubu zavede kamera a nástroje, kterými lze ošetřit šlachy rotátorové manžety, labrum, biceps a další struktury. Operace probíhá podle typu výkonu v celkové anestezii, často s doplňkovým znecitlivěním.

**Ortéza:** po sešití šlachy nebo stabilizaci ramene se nosí ortéza po dobu 6 týdnů, poté následuje postupný návrat pohybů a posilování. Po jednodušších výkonech (rozšíření subakromiálního prostoru) ortéza není nutná. Přesný režim určuje operační protokol.`,
  },

  // Po operaci
  {
    situation: "po-operaci",
    bodyPart: "vse",
    important: true,
    title: "Mám obtíže",
    text: `Při potížích nebo podezření na komplikaci kontaktujte své operační pracoviště – kontakt najdete v propouštěcí zprávě. Nečekejte na odpověď z webu.

Při horečce se zhoršující se bolestí a zarudnutím rány nebo při výrazném jednostranném otoku lýtka kontaktujte zdravotníky bez odkladu. **Při dušnosti, bolesti na hrudi nebo kolapsu volejte [155](tel:155) nebo [112](tel:112).**`,
  },
  {
    situation: "po-operaci",
    bodyPart: "vse",
    title: "Ledování",
    text: `[Doplnit: jak často, jak dlouho a jak ledovat po operaci.]`,
  },
  {
    situation: "po-operaci",
    bodyPart: "vse",
    title: "Propouštěcí zpráva má přednost",
    text: `Pooperační režim se liší podle výkonu. Vždy se řiďte propouštěcí zprávou a pokyny svého operatéra – informace na tomto webu jsou obecné.`,
  },
];

// ---------------------------------------------------------------------------
// Pomocné funkce

export function getSituation(slug: string) {
  return SITUATIONS.find((s) => s.slug === slug);
}

export function getBodyPart(slug: string) {
  return slug === UNKNOWN_PART.slug
    ? UNKNOWN_PART
    : BODY_PARTS.find((p) => p.slug === slug);
}

export function getTips(
  situation: SituationSlug,
  bodyPart: BodyPartSlug | "vse",
) {
  return TIPS.filter(
    (t) => t.situation === situation && t.bodyPart === bodyPart,
  );
}

/** Diagnózy pro danou situaci a část těla; stavy po operaci jen po operaci a nahoře. */
export function getDiagnoses(situation: SituationSlug, bodyPart: BodyPartSlug) {
  return DIAGNOSES.filter(
    (d) =>
      d.bodyPart === bodyPart &&
      (!d.afterSurgery || situation === "po-operaci"),
  ).sort((a, b) => Number(!!b.afterSurgery) - Number(!!a.afterSurgery));
}
