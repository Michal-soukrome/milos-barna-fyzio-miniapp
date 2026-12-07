/**
 * Site assistant: matches a free-text question against the site's own content
 * (content/data.ts) and answers with fixed phrases + links. Runs entirely in
 * the browser – the question never leaves the visitor's device.
 *
 * To switch to a smarter matcher later (e.g. Cloudflare embeddings), replace
 * `answer()` – the UI only depends on its return type.
 */
import { BODY_PARTS, DIAGNOSES, SITUATIONS, TIPS, type BodyPartSlug, type SituationSlug } from "../content/data.ts";

export type AssistantLink = { title: string; subtitle: string; href: string };
export type AssistantAnswer =
  | { kind: "results"; text: string; links: AssistantLink[] }
  | { kind: "none"; text: string };

// ---------------------------------------------------------------------------
// Text helpers

export function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

export function slugify(text: string) {
  return normalize(text).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const STOPWORDS = new Set(
  ("ale ani asi bez bude budu byl byla bych jak jake jaky jako jeho jej jen jeste jsem jsi jsme jsou kde kdy kdyz "
    + "ktera ktere ktery mam mame mate mel mela mne moc moje muj muze muzu nebo neco nejak nemam nevim pak pro proc "
    + "prosim pri sem sve tak take tam ted tedy tento tim toho tom tak uz vam vas vice vsak zda chci potrebuji dobry "
    + "den dekuji hodne trochu stale porad porade mi me se si je to na po pred v ve a i s z ze do co u o k "
    + "kolik kolika stoji cena cenu kde kdo kam").split(" "),
);

/** Very rough Czech stemming: drop the ending so "kolene"/"kolenu" both become "kole". */
const stem = (token: string) => token.slice(0, Math.max(3, token.length - 2));

function tokenize(text: string) {
  return normalize(text)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 3 && !STOPWORDS.has(t))
    .map(stem);
}

/** Same stem, or one is a prefix of the other with at least 4 shared letters ("kol" ≠ "kole"). */
const stemsMatch = (a: string, b: string) => {
  if (a === b) return true;
  const n = Math.min(a.length, b.length);
  return n >= 4 && a.slice(0, n) === b.slice(0, n);
};

// ---------------------------------------------------------------------------
// Vocabulary: lay words → words used on the site (matched as substrings of the normalized question)

const SYNONYMS: [triggers: string[], adds: string][] = [
  [["vyklou", "vyskoc", "vypadl", "vyhoz"], "luxace nestabilita"],
  [["zlom", "prask"], "zlomenina"],
  [["krizov", "zkrizen", "acl", "lca"], "predniho zkrizeneho vazu lca"],
  [["menisk"], "menisku"],
  [["cesk", "patel"], "cesky"],
  [["nahrad", "endoprot", "umely kloub", "tep "], "endoproteza"],
  [["artroskop"], "artroskopie"],
  [["rotator", "manzet"], "rotatorove manzety"],
  [["nad hlavu", "zvedat ruk", "zvednout ruk", "zvedani ruk", "upnut"], "subakromialni impingement elevaci"],
  [["zamrz", "ztuhl", "nehybn"], "ztuhlost kapsulitida"],
  [["artroz", "opotreb", "degener"], "artroza"],
  [["chrupav"], "chrupavky"],
  [["schod", "drep"], "schodu drepu"],
  [["bezec", "behu", "beham", "bezim"], "bezcu"],
  [["nevolal", "nezavolal", "nikdo nevol", "nastup", "termin operac"], "nikdo nevolal nastupu"],
  [["predoperac", "vysetreni pred", "krev", "ekg", "praktick"], "predoperacni vysetreni"],
  [["berl", "orte", "pomuck"], "berle orteza"],
  [["led", "chlad"], "ledovani"],
  [["horeck", "zarudl", "hnis", "rana", "jizv", "otok", "oteklo", "lytk", "komplikac", "problem", "obtiz"], "obtize"],
  [["checklist", "co si vzit", "co zaridit", "priprav"], "checklist"],
];

const BODY_PART_TRIGGERS: Record<BodyPartSlug, string[]> = {
  koleno: ["kolen", "cesk", "patel", "menisk", "krizov", "zkrizen", "lca", "acl", "podkoleni"],
  kycel: ["kycl", "kycel", "kycli", "trisl", "femur", "krcku", "hyzd"],
  rameno: ["ramen", "paze", "rotator", "manzet", "klicn", "lopatk", "ruku nad", "nad hlavu"],
};

const SITUATION_TRIGGERS: Record<SituationSlug, string[]> = {
  "pred-operaci": ["pred operac", "budu operov", "cekam na operac", "ceka me operac", "jdu na operac", "nastup", "predoperac", "nevolal", "nezavolal"],
  "po-operaci": ["po operac", "jsem operov", "byl jsem operov", "byla jsem operov", "pooperac", "po artroskop", "po endoprot", "po nahrad"],
  "mam-diagnozu": ["diagnoz", "nutna operac", "musim na operac", "musi se operov", "je potreba operac", "potrebuji operac"],
};

const GENITIVE: Record<BodyPartSlug, string> = { koleno: "kolene", kycel: "kyčle", rameno: "ramene" };

/** Word beginnings (normalized) of body parts this site does not cover. */
const OUT_OF_SCOPE = ["zad", "pater", "kotnik", "chodid", "noh", "prst", "loket", "lokt", "zapest", "ruk", "krk", "hlav"];

// ---------------------------------------------------------------------------
// Index of everything the assistant can point to

type Entry = AssistantLink & {
  kind: "diagnosis" | "tip" | "page";
  titleStems: string[];
  textStems: string[];
  bodyPart?: BodyPartSlug;
  situation?: SituationSlug;
  afterSurgery?: boolean;
};

const partTitle = (slug: BodyPartSlug) => BODY_PARTS.find((p) => p.slug === slug)!.title;
const situationTitle = (slug: SituationSlug) => SITUATIONS.find((s) => s.slug === slug)!.title;

const INDEX: Entry[] = [
  ...DIAGNOSES.map((d) => {
    const listPage = `/${d.afterSurgery ? "po-operaci" : "mam-diagnozu"}/${d.bodyPart}`;
    return {
      kind: "diagnosis" as const,
      title: d.title,
      subtitle: d.page ? `${partTitle(d.bodyPart)} · podrobný text` : partTitle(d.bodyPart),
      href: d.page ? `/diagnozy/${d.page}` : `${listPage}#${slugify(d.title)}`,
      titleStems: tokenize(d.title),
      textStems: tokenize(d.summary),
      bodyPart: d.bodyPart,
      situation: d.afterSurgery ? ("po-operaci" as const) : undefined,
      afterSurgery: d.afterSurgery,
    };
  }),
  ...TIPS.map((t) => ({
    kind: "tip" as const,
    title: t.title,
    subtitle: situationTitle(t.situation) + (t.bodyPart === "vse" ? "" : ` · ${partTitle(t.bodyPart)}`),
    href: `${t.bodyPart === "vse" ? `/${t.situation}` : `/${t.situation}/${t.bodyPart}`}#${slugify(t.title)}`,
    titleStems: tokenize(t.title),
    textStems: tokenize(`${t.text} ${t.checklist?.join(" ") ?? ""}`.replace(/[#*|[\]()_-]/g, " ")),
    bodyPart: t.bodyPart === "vse" ? undefined : t.bodyPart,
    situation: t.situation,
  })),
  ...SITUATIONS.flatMap((s) =>
    BODY_PARTS.map((p) => ({
      kind: "page" as const,
      title: `${s.title} · ${p.title}`,
      subtitle: "Doporučení a diagnózy",
      href: `/${s.slug}/${p.slug}`,
      titleStems: tokenize(p.title),
      textStems: tokenize(`${s.title} ${s.question}`),
      bodyPart: p.slug,
      situation: s.slug,
    })),
  ),
];

// ---------------------------------------------------------------------------
// Matching

const toLink = ({ title, subtitle, href }: Entry): AssistantLink => ({ title, subtitle, href });

const detect = <K extends string>(q: string, triggers: Record<K, string[]>) =>
  (Object.keys(triggers) as K[]).find((key) => triggers[key].some((t) => q.includes(t)));

const GREETINGS = /^(ahoj|dobry den|dobry vecer|zdravim|cau|hello|hi)\b/;

/** Wants to reach the clinic (call, book, address, price…) rather than read about a condition. */
const CONTACT = ["zavolat", "zavolam", "telefon", "cislo na", "kontakt", "objednat", "objednam", "objednani", "termin",
  "adres", "kde ordin", "ordinac", "ordinuj", "email", "e-mail", "napsat", "napisu", "cena", "cenik", "kolik stoji",
  "zaplat", "pojistov", "parkov"];

export function answer(question: string): AssistantAnswer {
  const q = ` ${normalize(question).trim()} `;

  if (GREETINGS.test(q.trim()) && tokenize(q).length <= 2) {
    return { kind: "none", text: "Dobrý den! Napište, co vás trápí – například „bolí mě koleno do schodů“ nebo „co potřebuji před operací“." };
  }

  const bodyPart = detect(q, BODY_PART_TRIGGERS);
  const situation = detect(q, SITUATION_TRIGGERS);
  const words = normalize(question).split(/[^a-z0-9]+/);

  if (!bodyPart && !situation && CONTACT.some((t) => q.includes(t))) {
    return { kind: "none", text: "Rádi se vám ozveme. Kontakt a možnost objednání najdete tady:" };
  }

  // A body part we don't cover (and none we do) → say so instead of guessing.
  if (!bodyPart && words.some((w) => OUT_OF_SCOPE.some((o) => w.startsWith(o)))) {
    return { kind: "none", text: "Na webu se věnujeme koleni, kyčli a rameni, k tomuto tématu tu informace nemám. Rád vám ale pomohu osobně." };
  }

  // Just a body part ("koleno") → offer its pages for each situation.
  const partStems = bodyPart ? tokenize(BODY_PART_TRIGGERS[bodyPart].join(" ") + " " + partTitle(bodyPart)) : [];
  const contentStems = tokenize(q).filter((s) => !partStems.some((p) => stemsMatch(s, p)));
  if (bodyPart && !situation && contentStems.length === 0) {
    return {
      kind: "results",
      text: `Co u ${GENITIVE[bodyPart]} právě řešíte?`,
      links: INDEX.filter((e) => e.kind === "page" && e.bodyPart === bodyPart).map(toLink),
    };
  }

  const expanded = q + SYNONYMS.filter(([triggers]) => triggers.some((t) => q.includes(t))).map(([, adds]) => adds).join(" ");
  const queryStems = [...new Set(tokenize(expanded))];

  const scored = INDEX.map((entry) => {
    let score = 0;
    for (const qs of queryStems) {
      if (entry.titleStems.some((s) => stemsMatch(qs, s))) score += 3;
      else if (entry.textStems.some((s) => stemsMatch(qs, s))) score += entry.kind === "tip" ? 2 : 1;
    }
    if (score === 0) return { entry, score };
    if (bodyPart && entry.bodyPart) score += entry.bodyPart === bodyPart ? 2 : -4;
    if (situation && entry.situation) score += entry.situation === situation ? 2 : -4;
    if (entry.afterSurgery && situation !== "po-operaci") score -= 3;
    // Asking about surgery logistics → practical pages before diagnoses.
    if (entry.kind === "diagnosis" && !entry.afterSurgery && (situation === "pred-operaci" || situation === "po-operaci")) score -= 2;
    return { entry, score };
  })
    .filter((s) => s.score >= 3)
    .sort((a, b) => b.score - a.score);

  const seen = new Set<string>();
  const top = scored
    .map((s) => s.entry)
    .filter((e) => !seen.has(e.href) && seen.add(e.href))
    .slice(0, 4);
  const links = top.map(toLink);

  if (links.length === 0) {
    return { kind: "none", text: "K tomu bohužel na webu nemám odpověď. Ozvěte se nám prosím, rádi poradíme osobně." };
  }

  const text = situation === "po-operaci"
    ? "Po operaci se vždy řiďte propouštěcí zprávou. Tady je, co k tomu na webu mám:"
    : situation === "pred-operaci"
      ? "K přípravě na operaci jsem našel tohle:"
      : top[0].kind === "diagnosis"
        ? "Tohle by vás mohlo zajímat. Přesnou diagnózu ale stanoví až lékař po vyšetření."
        : "Tohle by vám mohlo pomoci:";
  return { kind: "results", text, links };
}
