# Osobní web MUDr. Miloše Barny, Ph.D. — prototyp v1.6

## Spuštění
1. Rozbalte ZIP.
2. Otevřete `index.html` v prohlížeči (bez serveru, bez instalace).
3. Pro publikování lze složku umístit na libovolný statický hosting. Při přechodu do produkce doporučujeme CMS nebo jiný systém správy obsahu.

## Co funguje
- Responzivní úvodní stránka a hlavní menu.
- Podstránky O mně, Výkony, čtyři stránky výkonů, Pro pacienty, Dokumenty, FAQ a Kontakt.
- Interaktivní orientační checklist pro pacienty (bez ukládání dat).
- Tisknutelný vzor / osnova předoperačního vyšetření a checklist.
- Demo pravidlového FAQ asistenta, který pracuje **bez AI API** a bez ukládání dat.

## Před publikováním
- Jméno na webu: `MUDr. Miloš Barna, Ph.D.` – převzato ze zadání.
- Fotografie se zatím nepoužívají. Úvod obsahuje abstraktní grafiku a profil monogram MB. Případné budoucí fotografie a ilustrace musejí mít vyřešená práva k užití.
- Ověřit a schválit zaměstnavatele/pracoviště, přesné kontaktní údaje, ordinační dobu, způsob objednávání a úhrad.
- Doplnit medicínsky schválené protokoly od relevantních operačních pracovišť; v tomto prototypu jsou pouze obecná informativní sdělení.
- Zajistit kontrolu souladu s GDPR, cookies/analytikou, zabezpečení a právními/etickými pravidly zdravotnické komunikace.
- Pro skutečný AI chatbot navrhnout schvalovanou znalostní bázi, testování krizových scénářů, zásady zpracování dat a mechanismus bezpečné eskalace.
- Přidat informace o provozovateli, ochraně osobních údajů a autorských právech na finální web.

## Struktura
- `index.html`: domovská stránka
- `o-mne.html`, `vykony.html`, `pacient.html`, `dokumenty.html`, `faq.html`, `kontakt.html`
- `vykony/*.html`: čtyři konkrétní operační stránky
- `assets/style.css`: vizuální styl
- `assets/app.js`: interaktivita

## Bezpečnostní poznámka
Stránky a chatbot jsou **prototyp**. Nejedná se o poskytování individuálních lékařských doporučení a nenahrazují propouštěcí zprávu, protokol operatéra ani kontakt se zdravotníky.

## Verze 1.2 – profesní profil

Stránka `o-mne.html` je doplněna o profesní představení, vzdělání (2. LF UK, Ph.D. 2025), odborné zaměření, pracoviště, doložené vzdělávací akce (SonoSkills 2017; SonoEdu 2024; ČSOT 2024; ESSKA 2026), vědeckou činnost, 2 publikace a přednášku Menhir 2025. Nejsou uvedeny neověřené účasti, atestace ani historii jiného lékaře stejného jména. Fotografie se nepoužívá.

Před publikací potvrdit zejména aktuální objednávací kontakty a formulaci osobního ambulantního působení. Doložení kurzů pochází z osobní e-mailové korespondence a není součástí veřejného ZIP souboru.


## Verze 1.3 – finální návrh stránky Poranění menisku

- Nová stránka `vykony/poraneni-menisku.html` (navigace: Operační výkony → Artroskopie kolene → Poranění menisku).
- Propojení z `vykony.html` i `vykony/artroskopie-kolene.html`.
- Upravené styly v `assets/style.css`, původní vzhled a funkční navigace zachovány.
- Součástí stránky je původní schematické SVG znázornění menisků, srovnání metod, orientační rehabilitační informace, FAQ a odkazy na AAOS/ESSKA.
- Zdrojový text článku také v `text-poraneni-menisku.md`.
- Před zveřejněním vyžaduje odsouhlasení medicínských formulací autorem. Termíny návratu ke sportu platí orientačně, nejsou léčebným protokolem.


## Verze 1.4 – Rekonstrukce předního zkříženého vazu (LCA)

- Nová pacientská stránka `vykony/rekonstrukce-lca.html` s originálním schematickým SVG (bez fotografie).
- Kdy je vhodná operace, prehabilitace, operační postup, srovnání HT/BTB/QT, rehabilitační fáze, rizika, FAQ a odborné zdroje.
- Odkazy ze stránek Operační výkony, Artroskopie kolene i Poranění menisku.
- Nové styly doplňující stávající CSS, bez nových závislostí.
- Text článku také jako `text-rekonstrukce-lca.md`.
- POZOR: Pooperační zatěžování a ortéza jsou záměrně popsány obecně, nikoli jako individuální protokol. Před publikací musí operatér potvrdit formulace a doplnit schválené instrukce pracoviště.


## Revize LCA, 3. 12. 2026
Text stránky `vykony/rekonstrukce-lca.html` upraven podle dokumentu `Přední zkřížený vaz.docx` od autora webu. Zahrnuty změny prehabilitace, fixace, štěpů, rehabilitačního režimu, návratu k běhu a souběžného poranění menisku. Před publikací musí být obsah odsouhlasen operatérem.


## Verze 1.6 – Poškození kloubní chrupavky kolene (3. 12. 2026)
- Nový pacientský průvodce `vykony/poskozeni-chrupavky-kolene.html` s originálním SVG řezem chrupavkou.
- Vysvětlení rozdílu mezi fokálním defektem chrupavky a artrózou, ICRS I–IV, diagnostiky, konzervativní a operační léčby (chondroplastika, mikrofraktury, AMIC, OAT/OATS, OCA, ACI/MACI).
- Rehabilitace a návrat ke sportu jsou popsány bez univerzálních časů či došlapových omezení; ty vždy vycházejí z pokynů operatéra.
- Propojení z přehledu výkonů i stránky Artroskopie kolene, FAQ, bibliografie, základní SEO metadata.
- Upravitelný text `text-poskozeni-chrupavky-kolene.md`.
- Před publikací musí text odborně schválit MUDr. Miloš Barna, Ph.D. a potvrdit dostupnost operačních technik na příslušném pracovišti.

## Verze 1.7 – revize textu o chrupavce (4. 12. 2026)
- Text stránky a zdrojové Markdown verze nahrazeny podle uživatelem upraveného dokumentu `text-poskozeni-chrupavky-kolene (1).docx`.
- Mezi operační metody zařazen AutoCart™, odstraněny metody AMIC, OCA a ACI/MACI, které v revidovaném dokumentu nejsou uvedeny.
- Odstraněna přehledová tabulka ICRS a nevybrané otázky FAQ. Zkráceno šest otázek přesně podle autorského podkladu.
- Před zveřejněním věnovat pozornost formulaci o 6 týdnech bez došlapu: jde o konkrétní možné doporučení, které se musí vztahovat ke správnému výkonu, nikoli obecně ke všem chondrálním operacím.
- Původní grafika, navigace a ostatní stránky zůstaly zachovány.


## v1.9 – Artroskopie ramene (4. 12. 2026)
- Kompletně přepsána `vykony/artroskopie-ramene.html` s anatomickou schematickou ilustrací a rozcestníkem.
- Přidány tři samostatné odborně podložené pacientské články: `ruptura-rotatorove-manzety.html`, `nestabilita-ramene.html`, `subakromialni-bolest-impingement.html`.
- U každého článku je upravitelný Markdown soubor v kořeni webu.
- Zachován obsah v1.7 včetně upravených pacientských článků o koleni a osobního profilu.
- Konkrétní operační nabídka, pooperační režimy a schválení všech textů příslušným lékařem jsou stále potřeba před veřejným publikováním.
- Web není publikován na doméně, objednávání a chatbot jsou nadále prototypové.


## Aktualizace ramene – v1.9 (4. 12. 2026)

Čtyři stránky artroskopie ramene byly nahrazeny revidovanými texty z Word dokumentu `Artroskopie-ramene-komplet-v1.8(1).docx`. Zahrnuje protokol 6 týdnů v ortéze po rekonstrukčních výkonech a úpravy návratu do práce či ke sportu. Samostatná podsekce dekomprese na stránce impingementu byla odstraněna, protože ve Wordu není. Je vhodné zrevidovat formulaci k indikaci operace v FAQ impingementu (viz poznámka v odpovědi).
