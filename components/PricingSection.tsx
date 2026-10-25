import Link from 'next/link';
import { Check, X } from 'lucide-react';
import { HOSTING, PRICE_NOTE } from '@/lib/hosting';

interface Plan {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  currency: string;
  badge: string;
  badgeClassName: string;
  description: string;
  features: string[];
  cta: string;
  ctaHref: string;
  ctaClassName: string;
  highlighted: boolean;
}

const plans: Plan[] = [
  {
    id: 'basic',
    name: 'BASIC',
    subtitle: 'Komorní akce',
    price: '1 490',
    currency: 'Kč',
    badge: 'Základní',
    badgeClassName: 'bg-charcoal/10 text-charcoal/60',
    description: 'Menší rodinné oslavy, komorní obřady nebo portrétní fotosezení.',
    features: [
      'Až 200 fotek (max. 3 MB / fotka)',
      `Hosting ${HOSTING.basic}`,
      'Kategorizace fotek do záložek',
      'Lajkování fotek srdíčky',
      'Textový vzkazník pro hosty',
      'Sdílení přes volně přístupný odkaz',
    ],
    cta: 'Mám zájem',
    ctaHref: '#kontakt',
    ctaClassName:
      'border border-charcoal/25 text-charcoal hover:border-wine hover:text-wine transition-colors duration-300',
    highlighted: false,
  },
  {
    id: 'standard',
    name: 'STANDARD',
    subtitle: 'Zlatý střed',
    price: '2 490',
    currency: 'Kč',
    badge: 'Bestseller',
    badgeClassName: 'bg-wine text-cream',
    description: 'Standardní svatby, rodinná setkání a běžné firemní akce.',
    features: [
      'Až 300 fotek (max. 3 MB / fotka)',
      `Hosting ${HOSTING.standard}`,
      'Ochrana galerie heslem',
      'Vzkazník s možností přiložit fotku',
      'Lajkování fotek',
      'White-label — bez loga platformy',
      'Výběr ze všech šablon a barev',
    ],
    cta: 'Nezávazná objednávka',
    ctaHref: '#kontakt',
    ctaClassName: 'bg-charcoal text-cream hover:bg-wine transition-colors duration-300',
    highlighted: true,
  },
  {
    id: 'premium',
    name: 'PREMIUM',
    subtitle: 'All-Inclusive',
    price: '4 990',
    currency: 'Kč',
    badge: 'Prémiové řešení',
    badgeClassName: 'border border-charcoal/15 text-charcoal/60',
    description: 'Velké celodenní svatby, konference a náročné akce s velkým množstvím hostů.',
    features: [
      'Až 500 fotek (max. 3 MB / fotka)',
      `Hosting ${HOSTING.premium}`,
      'Tisk fyzické fotoknihy',
      'Vlastní doména 2. řádu (jana-a-petr.cz)',
      'Harmonogram / časová osa akce',
      'Nahrávání fotek od hostů ve vzkazníku',
      'Ochrana galerie heslem',
      'Kombinace šablon na míru (mix designů)',
      'Prioritní zákaznická podpora',
    ],
    cta: 'Nezávazná objednávka',
    ctaHref: '#kontakt',
    ctaClassName:
      'border border-charcoal/25 text-charcoal hover:border-wine hover:text-wine transition-colors duration-300',
    highlighted: false,
  },
];

type CellValue = string | boolean;

interface TableRow {
  feature: string;
  basic: CellValue;
  standard: CellValue;
  premium: CellValue;
}

const tableRows: TableRow[] = [
  { feature: 'Cena', basic: '1 490 Kč', standard: '2 490 Kč', premium: '4 990 Kč' },
  { feature: 'Max. počet fotek', basic: '200', standard: '300', premium: '500' },
  { feature: 'Max. velikost fotky', basic: '3 MB', standard: '3 MB', premium: '3 MB' },
  { feature: 'Kategorizace (záložky)', basic: true, standard: true, premium: true },
  { feature: 'Odkaz na web / fotograf', basic: true, standard: true, premium: true },
  { feature: 'Lajkování fotek', basic: true, standard: true, premium: true },
  { feature: 'Vzkazník', basic: 'Jen text', standard: 'Text + foto', premium: 'Text + foto' },
  { feature: 'Ochrana heslem', basic: false, standard: true, premium: true },
  { feature: 'White-label (bez loga)', basic: false, standard: true, premium: true },
  { feature: 'Vlastní doména (.cz)', basic: false, standard: false, premium: true },
  { feature: 'Tisk fyzické fotoknihy', basic: false, standard: false, premium: true },
  { feature: 'Kombinace šablon na míru', basic: false, standard: false, premium: true },
  { feature: 'Prioritní support', basic: false, standard: false, premium: true },
];

function Cell({ value, highlighted }: { value: CellValue; highlighted?: boolean }) {
  if (value === true)
    return <Check className="w-4 h-4 text-wine mx-auto" aria-label="Ano" />;
  if (value === false)
    return <X className="w-3.5 h-3.5 text-charcoal/25 mx-auto" aria-label="Ne" />;
  return (
    <span className={`text-sm ${highlighted ? 'font-semibold text-charcoal' : 'text-charcoal/65'}`}>
      {value}
    </span>
  );
}

export default function PricingSection() {
  return (
    <section
      id="cenik"
      aria-labelledby="pricing-heading"
      className="py-24 px-6 bg-champagne-light"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-wine text-xs tracking-[0.2em] uppercase font-medium mb-3">Ceník</p>
          <h2
            id="pricing-heading"
            className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal"
          >
            Transparentní{' '}
            <em className="italic text-wine">ceny</em>
          </h2>
          <p className="text-charcoal/55 mt-4 max-w-xl mx-auto text-base">
            Žádné skryté poplatky. Jednorázová platba za galerii — hosting po dobu dle balíčku, sdílení a funkce v ceně.
          </p>
        </div>

        {/* Plan cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {plans.map((plan) => (
            <article
              key={plan.id}
              aria-labelledby={`plan-${plan.id}-name`}
              className={[
                'relative flex flex-col rounded-2xl p-8 transition-shadow duration-300',
                plan.highlighted
                  ? 'bg-cream shadow-xl ring-2 ring-wine/35 md:-translate-y-2'
                  : 'bg-cream/70 shadow-sm hover:shadow-md',
              ].join(' ')}
            >
              <span
                className={`inline-block self-start text-xs font-medium px-3 py-1 rounded-full mb-5 ${plan.badgeClassName}`}
              >
                {plan.badge}
              </span>

              <h3
                id={`plan-${plan.id}-name`}
                className="font-serif text-2xl text-charcoal mb-0.5"
              >
                {plan.name}
              </h3>
              <p className="text-charcoal/45 text-xs tracking-wide uppercase mb-4">{plan.subtitle}</p>

              <div className="flex items-end gap-1.5 mb-4">
                <span className="font-serif text-4xl font-semibold text-charcoal leading-none">
                  {plan.price}
                </span>
                <span className="text-charcoal/55 text-sm mb-1">{plan.currency}</span>
              </div>

              <p className="text-charcoal/55 text-sm mb-6 leading-relaxed">{plan.description}</p>

              <ul className="space-y-3 mb-8 flex-1" role="list">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-charcoal/70">
                    <Check
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                        plan.highlighted ? 'text-wine' : 'text-charcoal/35'
                      }`}
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={plan.ctaHref}
                aria-label={`${plan.cta} — balíček ${plan.name}, cena ${plan.price} Kč`}
                className={`block text-center py-3.5 px-6 text-sm font-medium rounded-sm ${plan.ctaClassName}`}
              >
                {plan.cta}
              </a>
            </article>
          ))}
        </div>

        {/* Comparison table */}
        <div className="mt-20">
          <h3 className="font-serif text-2xl text-charcoal text-center mb-8">
            Srovnání balíčků
          </h3>
          <div className="overflow-x-auto rounded-2xl border border-wine/15 bg-cream/60">
            <table className="w-full min-w-[540px] text-sm">
              <thead>
                <tr className="border-b border-wine/15">
                  <th className="text-left px-5 py-4 text-charcoal/45 text-xs font-medium uppercase tracking-wide w-1/2">
                    Funkce / Parametr
                  </th>
                  <th className="px-4 py-4 text-center font-serif text-base text-charcoal font-semibold">
                    BASIC
                  </th>
                  <th className="px-4 py-4 text-center font-serif text-base text-wine font-semibold bg-champagne/40">
                    STANDARD
                  </th>
                  <th className="px-4 py-4 text-center font-serif text-base text-charcoal font-semibold">
                    PREMIUM
                  </th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={`border-b border-wine/10 last:border-0 ${i % 2 === 0 ? '' : 'bg-cream/40'}`}
                  >
                    <td className="px-5 py-3.5 text-charcoal/70">{row.feature}</td>
                    <td className="px-4 py-3.5 text-center">
                      <Cell value={row.basic} />
                    </td>
                    <td className="px-4 py-3.5 text-center bg-champagne/30">
                      <Cell value={row.standard} highlighted />
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <Cell value={row.premium} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-center text-charcoal/38 text-xs mt-8 max-w-lg mx-auto">
          {PRICE_NOTE} Platba převodem nebo kartou.
        </p>

        <p className="mt-4 text-center text-sm">
          <Link
            href="/cenik"
            className="text-wine underline underline-offset-2 hover:text-wine/70 transition-colors"
          >
            Podrobný ceník a hosting
          </Link>
        </p>

        {/* Custom model note */}
        <div className="mt-6 text-center">
          <p className="text-charcoal/55 text-sm max-w-xl mx-auto leading-relaxed">
            Potřebujete něco jiného?{' '}
            <strong className="font-medium text-charcoal/75">Individuální řešení na míru</strong>{' '}
            — stačí nám napsat, co potřebujete, a cenu spočítáme.{' '}
            <a href="#kontakt" className="text-wine underline underline-offset-2 hover:text-wine/70 transition-colors">
              Nezávazně se zeptejte
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
