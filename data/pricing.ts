import { HOSTING } from '@/lib/hosting';

/**
 * Data ceníku pro stránku /cenik a /llms.txt (ceny a fakta shodné s úvodní stránkou a lib/hosting.ts).
 * Limit fotek (maxPhotos) = fotky alba, shodně s wedding-be PackageType (200 / 300 / 500).
 * Fotky, které hosté přiloží ve vzkazníku, se do limitu nepočítají.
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
      { text: 'Až 200 fotek v albu (max. 3 MB / fotka)' },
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
      { text: 'Až 300 fotek v albu (max. 3 MB / fotka)' },
      { text: `Hosting ${HOSTING.standard}` },
      { text: 'Ochrana galerie heslem' },
      { text: 'Vzkazník s možností přiložit fotku' },
      { text: 'Lajkování fotek' },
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
      { text: 'Až 500 fotek v albu (max. 3 MB / fotka)' },
      { text: `Hosting ${HOSTING.premium}` },
      { text: 'Vlastní doména 2. řádu (např. jana-a-petr.cz) — zařídíme ji za vás' },
      { text: 'Harmonogram / časová osa akce' },
      { text: 'Nahrávání fotek od hostů ve vzkazníku' },
      { text: 'Ochrana galerie heslem' },
      { text: 'Kombinace šablon na míru (mix designů)' },
      { text: 'Prioritní zákaznická podpora' },
      { text: 'Digitální pozvánky a web před svatbou v ceně' },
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
  { feature: 'Max. počet fotek v albu', basic: '200', standard: '300', premium: '500' },
  { feature: 'Fotky od hostů ve vzkazníku', basic: false, standard: 'Navíc, mimo limit', premium: 'Navíc, mimo limit' },
  { feature: 'Max. velikost fotky', basic: '3 MB', standard: '3 MB', premium: '3 MB' },
  { feature: 'Hosting', basic: HOSTING.basic, standard: HOSTING.standard, premium: HOSTING.premium },
  { feature: 'Kategorizace (záložky)', basic: true, standard: true, premium: true },
  { feature: 'Odkaz na web / fotografa', basic: true, standard: true, premium: true },
  { feature: 'Lajkování fotek', basic: true, standard: true, premium: true },
  { feature: 'Vzkazník', basic: 'Jen text', standard: 'Text + foto', premium: 'Text + foto' },
  { feature: 'Ochrana heslem', basic: false, standard: true, premium: true },
  { feature: 'Kombinace šablon na míru', basic: false, standard: false, premium: true },
  { feature: 'Prioritní podpora', basic: false, standard: false, premium: true },
  { feature: 'Vlastní doména 2. řádu (.cz)', basic: false, standard: false, premium: 'Zařídíme za vás' },
  { feature: 'Digitální pozvánky + web před svatbou', basic: '+ 400 Kč (balíček)', standard: '+ 300 Kč (balíček)', premium: 'V ceně' },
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

/**
 * Digitální pozvánky + svatební web před svatbou (BE Pricing.WEB_PLAN).
 * Běžná cena 690 Kč, zaváděcí cena 490 Kč do 31. 3. 2027 včetně.
 */
export const INVITATIONS = {
  id: 'web-pred-svatbou',
  name: 'Pozvánky + web před svatbou',
  regularPrice: 690,
  launchPrice: 490,
  /** Poslední den zaváděcí ceny (ISO, včetně). */
  launchUntil: '2027-03-31',
  launchUntilText: '31. 3. 2027',
} as const;

/** Aktuální cena pozvánek k danému dni (zaváděcí do 31. 3. 2027 včetně). */
export function invitationsPrice(now: Date = new Date()): number {
  const today = now.toLocaleDateString('sv-SE', { timeZone: 'Europe/Prague' });
  return today <= INVITATIONS.launchUntil ? INVITATIONS.launchPrice : INVITATIONS.regularPrice;
}

export function isInvitationsLaunch(now: Date = new Date()): boolean {
  return invitationsPrice(now) === INVITATIONS.launchPrice;
}

/** Balíčky album + pozvánky (PREMIUM má pozvánky už v ceně). */
export interface PricingBundle {
  id: 'basic-pozvanky' | 'standard-pozvanky' | 'premium';
  name: string;
  price: number;
  /** Cena alba samotného (pro srovnání). */
  albumPrice: number;
  note?: string;
}

export const PRICING_BUNDLES: PricingBundle[] = [
  { id: 'basic-pozvanky', name: 'BASIC + pozvánky', price: 1890, albumPrice: 1490 },
  { id: 'standard-pozvanky', name: 'STANDARD + pozvánky', price: 2790, albumPrice: 2490 },
  { id: 'premium', name: 'PREMIUM', price: 4990, albumPrice: 4990, note: 'pozvánky v ceně' },
];

/** Sleva na album pro páry, které mají web před svatbou (od 7 dní před do 14 dní po svatbě). */
export const CROSS_SELL_DISCOUNT_PERCENT = 15;
/** Strop celkové slevy (slevové kódy se nesčítají nad tuto hranici). */
export const MAX_TOTAL_DISCOUNT_PERCENT = 22;

/** Položky výběru v objednávkovém formuláři (id musí znát BE Pricing). */
export interface OrderOption { id: string; label: string; price: number }

export function orderOptions(now: Date = new Date()): OrderOption[] {
  return [
    ...PRICING_PLANS.map((p) => ({
      id: p.id,
      label: p.id === 'premium' ? `${p.name} (pozvánky v ceně)` : p.name,
      price: p.price,
    })),
    ...PRICING_BUNDLES.filter((b) => b.id !== 'premium').map((b) => ({ id: b.id, label: b.name, price: b.price })),
    { id: INVITATIONS.id, label: INVITATIONS.name, price: invitationsPrice(now) },
  ];
}
