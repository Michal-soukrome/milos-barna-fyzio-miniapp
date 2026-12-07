// Regression tests for the site assistant (lib/assistant.ts).
// Run: npm test. When you tune SYNONYMS, add the question that prompted it here.
import { test } from "node:test";
import assert from "node:assert/strict";
import { answer } from "../lib/assistant.ts";

/** First link of a results answer, or the answer kind. */
function top(question: string) {
  const a = answer(question);
  return a.kind === "results" ? a.links[0].href : a.kind;
}
const hrefs = (question: string) => {
  const a = answer(question);
  return a.kind === "results" ? a.links.map((l) => l.href) : [];
};

const expectations: [question: string, firstLink: string][] = [
  ["vykloubené rameno", "/diagnozy/nestabilita-a-luxace-ramene"],
  ["přetržený křížový vaz", "/diagnozy/leze-predniho-zkrizeneho-vazu-lca"],
  ["nemůžu zvednout ruku nad hlavu", "/diagnozy/subakromialni-bolestivy-syndrom-impingement"],
  ["zlomená kyčel", "/mam-diagnozu/kycel#zlomenina-krcku-femuru"],
  ["menisk musí se operovat?", "/diagnozy/leze-menisku-medialniho-lateralniho"],
  ["nikdo mi nevolal kdy nastoupit", "/pred-operaci#zatim-mi-nikdo-nevolal-ohledne-nastupu"],
  ["co potřebuji před operací kolena", "/pred-operaci/koleno"],
  ["jsem po operaci kolena a mám otok", "/po-operaci#mam-obtize"],
  ["ledování", "/po-operaci#ledovani"],
  ["koleno", "/mam-diagnozu/koleno"],
  ["co si připravit před operací", "/pred-operaci#checklist-pred-operaci"],
  ["checklist", "/pred-operaci#checklist-pred-operaci"],
];

for (const [question, firstLink] of expectations) {
  test(`„${question}“ → ${firstLink}`, () => assert.equal(top(question), firstLink));
}

test("contact intents answer with contact, not 'no answer'", () => {
  for (const q of ["chtěl bych vám zavolat", "jak se objednat", "kde ordinujete", "kolik stojí vyšetření"]) {
    const a = answer(q);
    assert.equal(a.kind, "none", q);
    assert.match(a.text, /Kontakt/, q);
  }
});

test("out-of-scope body parts say so instead of guessing", () => {
  for (const q of ["bolí mě záda", "podvrtnutý kotník", "bolí mě loket"]) {
    assert.match(answer(q).text, /koleni, kyčli a rameni/, q);
  }
});

test("unrelated questions fall back to contact", () => {
  assert.equal(answer("jaké je dnes počasí").kind, "none");
});

test("before-surgery questions don't offer after-surgery pages", () => {
  assert.ok(hrefs("co potřebuji před operací kolena").every((h) => !h.startsWith("/po-operaci")));
});

test("'Stav po…' diagnoses appear only after surgery", () => {
  assert.ok(!hrefs("menisk").some((h) => h.includes("stav-po")));
});

test("greeting gets a greeting", () => {
  assert.match(answer("Dobrý den").text, /^Dobrý den/);
});
