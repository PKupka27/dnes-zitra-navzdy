import { HOSTING } from '@/lib/hosting';

/**
 * Data ceníku pro stránku /cenik a /llms.txt (ceny a fakta shodné s úvodní stránkou a lib/hosting.ts).
 * Funkce s `soon: true` ještě nejsou spuštěné → na webu se zobrazují jako „připravujeme“.
 */
export interface PlanFeature {
  text: string;
  /** Funkce zatím není spuštěná. */
  soon?: boolean;
}

export interface PricingPlan {
  id: 'basic' | 'standard' | 'premium';
  name: string;
  subtitle: string;
  /** Konečná cena v Kč (prodejce není plátce DPH). */
  price: number;
  maxPhotos: number;
  hosting: string;
  description: string;
  features: PlanFeature[];
  highlighted: boolean;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basic',
    name: 'BASIC',
    subtitle: 'Komorní akce',
    price: 1490,
    maxPhotos: 200,
    hosting: HOSTING.basic,
    description: 'Menší rodinné oslavy, komorní obřady nebo portrétní fotosezení.',
    features: [
      { text: 'Až 200 fotek (max. 3 MB / fotka)' },
      { text: `Hosting ${HOSTING.basic}` },
      { text: 'Kategorizace fotek do záložek' },
      { text: 'Lajkování fotek srdíčky' },
      { text: 'Textový vzkazník pro hosty' },
      { text: 'Sdílení přes volně přístupný odkaz' },
    ],
    highlighted: false,
  },
  {
    id: 'standard',
    name: 'STANDARD',
    subtitle: 'Zlatý střed',
    price: 2490,
    maxPhotos: 300,
    hosting: HOSTING.standard,
    description: 'Standardní svatby, rodinná setkání a běžné firemní akce.',
    features: [
      { text: 'Až 300 fotek (max. 3 MB / fotka)' },
      { text: `Hosting ${HOSTING.standard}` },
      { text: 'Ochrana galerie heslem' },
      { text: 'Vzkazník s možností přiložit fotku', soon: true },
      { text: 'Lajkování fotek' },
      { text: 'White-label — bez loga platformy' },
      { text: 'Výběr ze všech šablon a barev' },
    ],
    highlighted: true,
  },
  {
    id: 'premium',
    name: 'PREMIUM',
    subtitle: 'All-Inclusive',
    price: 4990,
    maxPhotos: 500,
    hosting: HOSTING.premium,
    description: 'Velké celodenní svatby, konference a náročné akce s velkým množstvím hostů.',
    features: [
      { text: 'Až 500 fotek (max. 3 MB / fotka)' },
      { text: `Hosting ${HOSTING.premium}` },
      { text: 'Vlastní doména 2. řádu (např. jana-a-petr.cz) — zařídíme ji za vás' },
      { text: 'Harmonogram / časová osa akce' },
      { text: 'Nahrávání fotek od hostů ve vzkazníku', soon: true },
      { text: 'Ochrana galerie heslem' },
      { text: 'Kombinace šablon na míru (mix designů)' },
      { text: 'Prioritní zákaznická podpora' },
    ],
    highlighted: false,
  },
];

/** Cena ve tvaru „1 490 Kč“. */
export function formatPrice(price: number): string {
  return `${price.toLocaleString('cs-CZ').replace(/\s/g, ' ')} Kč`;
}

export const PRICE_FROM = PRICING_PLANS[0].price;

/** Hodnota buňky srovnávací tabulky: true/false, 'soon' = připravujeme, nebo text. */
export type CompareValue = boolean | 'soon' | string;

export interface CompareRow {
  feature: string;
  basic: CompareValue;
  standard: CompareValue;
  premium: CompareValue;
}

export const COMPARE_ROWS: CompareRow[] = [
  { feature: 'Max. počet fotek', basic: '200', standard: '300', premium: '500' },
  { feature: 'Max. velikost fotky', basic: '3 MB', standard: '3 MB', premium: '3 MB' },
  { feature: 'Hosting', basic: HOSTING.basic, standard: HOSTING.standard, premium: HOSTING.premium },
  { feature: 'Kategorizace (záložky)', basic: true, standard: true, premium: true },
  { feature: 'Odkaz na web / fotografa', basic: true, standard: true, premium: true },
  { feature: 'Lajkování fotek', basic: true, standard: true, premium: true },
  { feature: 'Vzkazník', basic: 'Jen text', standard: 'Text + foto (připravujeme)', premium: 'Text + foto (připravujeme)' },
  { feature: 'Ochrana heslem', basic: false, standard: true, premium: true },
  { feature: 'White-label (bez loga)', basic: false, standard: true, premium: true },
  { feature: 'Kombinace šablon na míru', basic: false, standard: false, premium: true },
  { feature: 'Prioritní podpora', basic: false, standard: false, premium: true },
  { feature: 'Vlastní doména 2. řádu (.cz)', basic: false, standard: false, premium: 'Zařídíme za vás' },
  { feature: 'Fyzická fotokniha (volitelný doplněk)', basic: 'Za příplatek', standard: 'Za příplatek', premium: 'Za příplatek' },
];

/** Volitelný doplněk dostupný k jakémukoli balíčku (není součástí žádného balíčku). */
export interface PricingAddon {
  id: string;
  name: string;
  description: string;
  /** Cena zatím není stanovena – nikdy zde neuvádějte konkrétní částku, dokud ji majitel neschválí. */
  priceNote: string;
}

export const PRICING_ADDONS: PricingAddon[] = [
  {
    id: 'fyzicka-fotokniha',
    name: 'Fyzická fotokniha',
    description:
      'K jakémukoli balíčku (BASIC, STANDARD i PREMIUM) si můžete přidat možnost nechat si z našeho digitálního alba udělat i fyzickou fotoknihu. Hlavní službou zůstává digitální album, tisk je volitelný doplněk.',
    priceNote: 'Cena podle rozsahu a formátu, nabídka na vyžádání',
  },
];

/** Poznámka k vlastní doméně (PREMIUM). Neuvádět poplatky ani kdo hradí roční registraci, dokud to majitel neurčí. */
export const DOMAIN_NOTE =
  'Vlastní doménu zařídíme za vás celou — registraci, nastavení DNS i propojení s albem. Podrobnosti domluvíme při objednávce.';
