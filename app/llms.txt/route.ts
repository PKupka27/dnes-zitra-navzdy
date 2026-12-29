import { ARTICLES } from '@/data/articles';
import { FAQ_ITEMS } from '@/data/faq';
import { DOMAIN_NOTE, PRICING_ADDONS, PRICING_PLANS, formatPrice } from '@/data/pricing';
import { HOSTING, HOSTING_AFTER_END, HOSTING_EXTENSION, SELLER } from '@/lib/hosting';
import { SITE_URL, stripLinks } from '@/lib/seo';

/** /llms.txt — stručný popis služby pro jazykové modely (konvence llmstxt.org). Generováno při buildu ze sdílených dat. */
export const dynamic = 'force-static';

function buildLlmsTxt(): string {
  const plans = PRICING_PLANS.map(
    (p) =>
      `- **${p.name}** (${p.subtitle}): ${formatPrice(p.price)}, až ${p.maxPhotos} fotek v albu, hosting ${p.hosting}.`,
  ).join('\n');

  const addons = PRICING_ADDONS.map((a) => `- **${a.name}** (volitelný doplněk): ${a.description} ${a.priceNote}.`).join('\n');

  const articles = ARTICLES.map(
    (a) => `- [${a.title}](${SITE_URL}/clanky/${a.slug}): ${stripLinks(a.answer.split('. ')[0])}.`,
  ).join('\n');

  const faq = FAQ_ITEMS.filter((f) => f.llms)
    .map((f) => `- **${f.question}** ${stripLinks(f.answer)}`)
    .join('\n');

  return `# Živá fotokniha — Dnes. Zítra. Navždy.

> Živá fotokniha je digitální svatební album na klíč: interaktivní galerie fotek ze svatby v kategoriích, vzkazník pro hosty, lajkování fotek a sdílení jedním odkazem. Objednávka je nezávazná; po potvrzení posíláme fakturu na celou částku se splatností 7 dní, platí se bankovním převodem. Přístup (PIN ke správě alba, webu pro hosty nebo pozvánek) předáme až po připsání platby. Album sestavíme do 3 pracovních dnů od připsání platby a doručení fotek. Služba je určena českým párům, web je v češtině.

## Balíčky a ceny

Ceny jsou jednorázové a konečné, prodejce není plátce DPH.

${plans}

Limit fotek platí pro fotky v albu. Fotky, které hosté přiloží ve vzkazníku, se do limitu nepočítají.

Vlastní doména 2. řádu (např. jana-a-petr.cz) je součástí balíčku PREMIUM. ${DOMAIN_NOTE}

### Volitelné doplňky (k jakémukoli balíčku)

${addons}

Vzkazník s možností přiložit fotky (až 3 ke vzkazu) je spuštěný u všech balíčků včetně BASIC. Funkce označené na webu jako „připravujeme“ ještě nejsou spuštěné.

Výročí svatby: hosté mohou už ke svatbě vložit skrytý vzkaz (s fotkou), který zůstává zapečetěný až do 1. výročí. Novomanželé mohou ve správě přidat novinky pro hosty (kroniku), které se v den výročí zobrazí na stránce výročí a přijdou přihlášeným hostům e-mailem. Během 30 dnů pak hosté přidávají vzkazy a fotky (soukromé jen pro pár, veřejné po schválení párem). Po 14 dnech dostane pár souhrn a po skončení okna dostanou přihlášení hosté výběr schválených veřejných příspěvků. Funguje pro 1., 2. i 5. výročí podle délky hostingu; u balíčku BASIC je potřeba hosting prodloužit.

Svatební web před svatbou s digitálními pozvánkami stojí jednorázově 690 Kč, do 31. 3. 2027 platí zaváděcí cena 490 Kč. Běží až do 1 měsíce po svatbě a po svatbě se z něj může stát digitální svatební album.

Balíčky album + pozvánky (web před svatbou a po svatbě album na stejné adrese): BASIC + pozvánky 1 890 Kč, STANDARD + pozvánky 2 790 Kč, PREMIUM 4 990 Kč (pozvánky už v ceně).

Páry, které mají web před svatbou, dostanou na album slevu 15 % (nabídka platí od 7 dní před svatbou do 14 dní po ní). Slevy se nesčítají nad 22 % z ceny.

## Hosting

- Doba hostingu v ceně: BASIC ${HOSTING.basic}, STANDARD ${HOSTING.standard}, PREMIUM ${HOSTING.premium}.
- Prodloužení hostingu: ${HOSTING_EXTENSION}.
- ${HOSTING_AFTER_END}
- Alba nejsou indexovaná ve vyhledávačích, vidí je jen ten, komu pár pošle odkaz.

## Digitální svatební pozvánky a web před svatbou

- Každý host nebo domácnost dostane vlastní pozvánku s oslovením, které pár napíše (např. „Honza s rodinou“, „Kuba +1“), a s nastaveným maximálním počtem osob.
- Host na pozvánce potvrdí účast, počet osob a může připsat vzkaz. Pár vidí přehled odpovědí ve správě a stáhne si ho jako CSV.
- Pozvánka odkazuje na samostatný web pro hosty: program s časy a místy, odkazy na mapu, ubytování, doprava, parkování, dress code, kontakty.
- 12 šablon pozvánek, optimalizováno pro mobil, odkazy se posílají např. přes WhatsApp nebo SMS.
- Pozvánky jsou součástí svatebního webu před svatbou za 690 Kč jednorázově (zaváděcí cena 490 Kč do 31. 3. 2027). V balíčku s albem: BASIC + pozvánky 1 890 Kč, STANDARD + pozvánky 2 790 Kč, u PREMIUM jsou v ceně. Po svatbě se na stejné adrese může zobrazit digitální svatební album.
- Podrobnosti: [Digitální svatební pozvánka](${SITE_URL}/digitalni-svatebni-pozvanka), ukázka animované pozvánky v obálce s pečetí: [${SITE_URL}/pozvanka-ukazka](${SITE_URL}/pozvanka-ukazka), ukázka animované pozvánky ve starožitné skříni: [${SITE_URL}/pozvanka-ukazka-skrin](${SITE_URL}/pozvanka-ukazka-skrin), ukázky šablon: [${SITE_URL}/pozvanky-ukazka](${SITE_URL}/pozvanky-ukazka), ukázkový web pro hosty (smyšlený pár): [${SITE_URL}/web-ukazka](${SITE_URL}/web-ukazka), ukázková osobní pozvánka: [${SITE_URL}/web-ukazka/pozvanka](${SITE_URL}/web-ukazka/pozvanka)
- Návod ke správě alba, webu pro hosty a pozvánek: [${SITE_URL}/navod](${SITE_URL}/navod)

## Časté dotazy (výběr)

${faq}

## Stránky

- [Úvodní stránka](${SITE_URL}/): popis služby, ukázka alba, postup objednávky
- [Ceník](${SITE_URL}/cenik): balíčky BASIC, STANDARD, PREMIUM, hosting a srovnání
- [Časté dotazy](${SITE_URL}/faq): všechny odpovědi na otázky o ceně, hostingu, soukromí a platbě
- [Digitální svatební pozvánka](${SITE_URL}/digitalni-svatebni-pozvanka): online svatební oznámení a pozvánky s potvrzením účasti pro každého hosta zvlášť
- [Návod](${SITE_URL}/navod): jak spravovat album, web pro hosty a pozvánky krok za krokem (přihlášení PINem, nahrání fotek, zveřejnění alba, rozeslání pozvánek)
- [Pro fotografy](${SITE_URL}/pro-fotografy): partnerský program pro svatební fotografy a místa konání (spuštěný, přihláška na stránce)
- [Články](${SITE_URL}/clanky): praktické články o digitálním svatebním albu (cena, sdílení fotek s hosty, vzkazník a QR kód, digitální vs. tištěné album, jak vybrat)

### Články

${articles}

## Právní informace

- [Obchodní podmínky](${SITE_URL}/obchodni-podminky)
- [Ochrana osobních údajů](${SITE_URL}/ochrana-osobnich-udaju)

## Kontakt

- E-mail: ${SELLER.email}
- Telefon: ${SELLER.phone}
- Kontaktní formulář: [${SITE_URL}/#kontakt](${SITE_URL}/#kontakt)
- Provozovatel: ${SELLER.name}, IČO ${SELLER.ico}, neplátce DPH.

## Optional

- [Mapa stránek](${SITE_URL}/sitemap.xml)
`;
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
