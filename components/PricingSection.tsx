import Link from 'next/link';
import { Check, Clock, ExternalLink, X } from 'lucide-react';
import {
  COMPARE_ROWS,
  DOMAIN_NOTE,
  PRICING_ADDONS,
  PRICING_PLANS,
  formatPrice,
} from '@/data/pricing';
import type { CompareRow, CompareValue, PricingPlan } from '@/data/pricing';
import { ALBUM_DEMO_URL } from '@/data/templates';
import { PRICE_NOTE } from '@/lib/hosting';
import BundleOffer from '@/components/BundleOffer';

/** Prezentační údaje úvodní stránky; obsah (ceny, funkce, srovnání, doplňky) pochází z data/pricing.ts. */
interface PlanStyle {
  badge: string;
  badgeClassName: string;
  cta: string;
  ctaClassName: string;
}

const planStyles: Record<PricingPlan['id'], PlanStyle> = {
  basic: {
    badge: 'Základní',
    badgeClassName: 'bg-charcoal/10 text-charcoal/60',
    cta: 'Mám zájem',
    ctaClassName:
      'border border-charcoal/25 text-charcoal hover:border-wine hover:text-wine transition-colors duration-300',
  },
  standard: {
    badge: 'Bestseller',
    badgeClassName: 'bg-wine text-cream',
    cta: 'Nezávazná objednávka',
    ctaClassName: 'bg-charcoal text-cream hover:bg-wine transition-colors duration-300',
  },
  premium: {
    badge: 'Prémiové řešení',
    badgeClassName: 'border border-charcoal/15 text-charcoal/60',
    cta: 'Nezávazná objednávka',
    ctaClassName:
      'border border-charcoal/25 text-charcoal hover:border-wine hover:text-wine transition-colors duration-300',
  },
};

const tableRows: CompareRow[] = [
  { feature: 'Cena', basic: formatPrice(PRICING_PLANS[0].price), standard: formatPrice(PRICING_PLANS[1].price), premium: formatPrice(PRICING_PLANS[2].price) },
  ...COMPARE_ROWS,
];

function Cell({ value, highlighted }: { value: CompareValue; highlighted?: boolean }) {
  if (value === true)
    return <Check className="w-4 h-4 text-wine mx-auto" aria-label="Ano" />;
  if (value === false)
    return <X className="w-3.5 h-3.5 text-charcoal/25 mx-auto" aria-label="Ne" />;
  if (value === 'soon')
    return <span className="text-xs text-wine font-medium">připravujeme</span>;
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
            Ceník digitálního svatebního alba:{' '}
            <em className="italic text-wine">transparentní ceny</em>
          </h2>
          <p className="text-charcoal/55 mt-4 max-w-xl mx-auto text-base">
            Žádné skryté poplatky. Jednorázová platba za galerii — hosting po dobu dle balíčku, sdílení a funkce v ceně.
          </p>
        </div>

        {/* Plan cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {PRICING_PLANS.map((plan) => {
            const style = planStyles[plan.id];
            return (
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
                className={`inline-block self-start text-xs font-medium px-3 py-1 rounded-full mb-5 ${style.badgeClassName}`}
              >
                {style.badge}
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
                  {plan.price.toLocaleString('cs-CZ').replace(/\s/g, ' ')}
                </span>
                <span className="text-charcoal/55 text-sm mb-1">Kč</span>
              </div>

              <p className="text-charcoal/55 text-sm mb-6 leading-relaxed">{plan.description}</p>

              <ul className="space-y-3 mb-8 flex-1" role="list">
                {plan.features.map((feature) => (
                  <li key={feature.text} className="flex items-start gap-2.5 text-sm text-charcoal/70">
                    {feature.soon ? (
                      <Clock className="w-4 h-4 mt-0.5 flex-shrink-0 text-gold-dark" aria-hidden="true" />
                    ) : (
                      <Check
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                          plan.highlighted ? 'text-wine' : 'text-charcoal/35'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    <span>
                      {feature.text}
                      {feature.soon && (
                        <span className="ml-2 inline-block rounded-full bg-gold-light/40 px-2 py-0.5 text-[11px] font-medium text-gold-dark">
                          připravujeme
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/?balicek=${plan.id}#kontakt`}
                aria-label={`${style.cta} — balíček ${plan.name}, cena ${formatPrice(plan.price)}`}
                className={`block text-center py-3.5 px-6 text-sm font-medium rounded-sm ${style.ctaClassName}`}
              >
                {style.cta}
              </Link>
              <a
                href={ALBUM_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center justify-center gap-1.5 text-sm text-wine underline underline-offset-2 hover:text-wine/70 transition-colors"
              >
                Prohlédnout ukázku
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </article>
            );
          })}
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
          {PRICE_NOTE} Platba bankovním převodem na základě faktury, kterou vám pošleme e-mailem. Přístup (PIN) vám předáme až po připsání platby.
        </p>
        <p className="text-center text-charcoal/38 text-xs mt-2 max-w-lg mx-auto">{DOMAIN_NOTE}</p>

        <BundleOffer />

        {/* Volitelné doplňky */}
        <div className="mt-16 max-w-3xl mx-auto">
          <h3 className="font-serif text-2xl text-charcoal text-center mb-6">Volitelné doplňky</h3>
          {PRICING_ADDONS.map((addon) => (
            <div
              key={addon.id}
              className="rounded-2xl border border-wine/15 bg-cream/60 p-6 md:p-8 text-center"
            >
              <span className="inline-block rounded-full bg-champagne/60 px-3 py-1 text-xs font-medium text-wine mb-3">
                doplněk k jakémukoli balíčku
              </span>
              <h4 className="font-serif text-xl text-charcoal mb-3">{addon.name}</h4>
              <p className="text-charcoal/65 text-sm leading-relaxed mb-3">{addon.description}</p>
              <p className="text-charcoal font-medium text-sm mb-4">{addon.priceNote}.</p>
              <a
                href="#kontakt"
                className="text-wine underline underline-offset-2 hover:text-wine/70 transition-colors text-sm"
              >
                Zeptat se na nabídku
              </a>
            </div>
          ))}
        </div>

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
