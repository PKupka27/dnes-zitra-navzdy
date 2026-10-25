import { PRICING_ADDONS } from '@/data/pricing';
import { HOSTING, HOSTING_AFTER_END } from '@/lib/hosting';

/**
 * JEDINÝ zdroj pravdy pro časté dotazy.
 * Používá je stránka /faq (celý seznam + FAQPage JSON-LD), teaser na úvodní stránce a /llms.txt.
 */
export interface FaqItem {
  question: string;
  answer: string;
  /** Zařadit do výběru v /llms.txt (cena je tam samostatně v sekci Balíčky). */
  llms?: boolean;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Co je živá fotokniha a jak se liší od tištěné?',
    llms: true,
    answer:
      'Živá fotokniha je interaktivní digitální album dostupné přes webový odkaz — kdekoliv na světě, okamžitě. Obsahuje galerii fotek v kategoriích, vzkazník pro hosty, lajkování fotek a sdílení jedním odkazem. Tištěná fotokniha leží na polici, digitální žije s vámi.',
  },
  {
    question: 'Kolik stojí digitální svatební album?',
    answer: `Ceny jsou jednorázové: BASIC 1 490 Kč (až 200 fotek, hosting ${HOSTING.basic}), STANDARD 2 490 Kč (až 300 fotek, hosting ${HOSTING.standard}, ochrana heslem), PREMIUM 4 990 Kč (až 500 fotek, hosting ${HOSTING.premium}, vlastní doména 2. řádu — nastavíme ji na vyžádání, prioritní podpora). Hosting po uvedenou dobu, funkce i sdílení jsou v ceně — žádné skryté poplatky. Volitelně si k jakémukoli balíčku můžete přidat fyzickou fotoknihu (${PRICING_ADDONS[0].priceNote.toLowerCase()}) a u vlastní domény hradíte registrační poplatek registrátorovi.`,
  },
  {
    question: 'Jak dlouho trvá vytvoření digitálního alba?',
    llms: true,
    answer:
      'Do 3 pracovních dnů od doručení fotek. Stačí nám poslat odkaz na Google Drive nebo Úschovna.cz — nebo dejte kontakt na fotografa a my si fotky vyžádáme sami. Po dokončení dostanete album ke schválení a jedno kolo korektur je v ceně.',
  },
  {
    question: 'Jak dlouho bude album online?',
    answer: `Doba hostingu od spuštění alba: BASIC ${HOSTING.basic}, STANDARD ${HOSTING.standard}, PREMIUM ${HOSTING.premium}.`,
  },
  {
    question: 'Co se stane po skončení hostingu?',
    answer: HOSTING_AFTER_END,
  },
  {
    question: 'Kdo uvidí naše fotky?',
    llms: true,
    answer:
      'Pouze ten, komu odkaz sami pošlete. Album není indexované ve vyhledávačích — Google ho nenajde. STANDARD a PREMIUM lze navíc chránit heslem.',
  },
  {
    question: 'Mohou hosté zanechat vzkazy a fotky?',
    answer:
      'Ano. Všechny balíčky mají vzkazník pod galerií pro textová přání. STANDARD a PREMIUM navíc umožňují hostům přiložit vlastní fotku z mobilu — momentky z vaší svatby přímo od vašich hostů.',
  },
  {
    question: 'Jak probíhá platba?',
    llms: true,
    answer:
      'Po potvrzení objednávky zašleme zálohovou fakturu na 50 % ceny. Po schválení finální verze doplatíte zbývajících 50 %. Přijímáme bankovní převod i platbu kartou.',
  },
  {
    question: 'Lze objednat i tisk fyzické fotoknihy?',
    llms: true,
    answer: `Ano, k jakémukoli balíčku (BASIC, STANDARD i PREMIUM) si můžete přidat možnost nechat si z našeho digitálního alba udělat i fyzickou fotoknihu. Hlavní službou zůstává digitální album, fyzická fotokniha je volitelný doplněk mimo cenu balíčku. ${PRICING_ADDONS[0].priceNote}. Stačí nám napsat přes kontaktní formulář.`,
  },
  {
    question: 'Mohu mít album na vlastní doméně?',
    llms: true,
    answer:
      'Ano, vlastní doména 2. řádu (např. jana-a-petr.cz) je součástí balíčku PREMIUM. Nastavíme vám ji na vyžádání. Poplatek za registraci domény u registrátora hradí novomanželé.',
  },
];

/** Kolik prvních otázek se zobrazí jako teaser na úvodní stránce. */
export const FAQ_TEASER_COUNT = 4;

/** FAQPage JSON-LD vytvořené ze stejných dat. */
export function faqPageJsonLd(items: FaqItem[] = FAQ_ITEMS) {
  return {
    '@type': 'FAQPage',
    inLanguage: 'cs',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
