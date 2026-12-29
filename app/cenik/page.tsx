import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, Clock, ExternalLink, X } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import BundleOffer from '@/components/BundleOffer';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import SiteHeader from '@/components/SiteHeader';
import {
  COMPARE_ROWS,
  DOMAIN_NOTE,
  PRICE_FROM,
  PRICING_ADDONS,
  PRICING_PLANS,
  formatPrice,
  PRICING_BUNDLES,
  INVITATIONS,
} from '@/data/pricing';
import type { CompareValue, PricingPlan } from '@/data/pricing';
import {
  HOSTING,
  HOSTING_AFTER_END,
  HOSTING_EXTENSION,
  PRICE_NOTE,
} from '@/lib/hosting';
import { ALBUM_DEMO_URL } from '@/data/templates';
import { SITE_URL, breadcrumbJsonLd, pageMetadata } from '@/lib/seo';
import type { Crumb } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: `Ceník digitálního svatebního alba od ${formatPrice(PRICE_FROM)}`,
  description: `BASIC ${formatPrice(PRICING_PLANS[0].price)}, STANDARD ${formatPrice(PRICING_PLANS[1].price)}, PREMIUM ${formatPrice(PRICING_PLANS[2].price)}. Jednorázová cena, hosting 1, 2 nebo 5 let, prodloužení ${HOSTING_EXTENSION}. Bez skrytých poplatků.`,
  path: '/cenik',
});

const crumbs: Crumb[] = [
  { name: 'Domů', path: '/' },
  { name: 'Ceník', path: '/cenik' },
];

/** Product + Offer jen z funkcí, které jsou spuštěné (bez položek „připravujeme“). */
function productJsonLd(plan: PricingPlan) {
  const live = plan.features.filter((f) => !f.soon).map((f) => f.text);
  return {
    '@type': 'Product',
    '@id': `${SITE_URL}/cenik#${plan.id}`,
    name: `Živá fotokniha ${plan.name} — ${plan.subtitle}`,
    description: `${plan.description} ${live.join(', ')}.`,
    category: 'Digitální svatební album',
    image: `${SITE_URL}/logo-dzn.jpeg`,
    brand: { '@type': 'Brand', name: 'Dnes. Zítra. Navždy.' },
    url: `${SITE_URL}/cenik#${plan.id}`,
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/cenik#${plan.id}`,
      price: String(plan.price),
      priceCurrency: 'CZK',
      availability: 'https://schema.org/InStock',
      seller: { '@id': `${SITE_URL}/#organization` },
    },
  };
}

function CompareCell({ value }: { value: CompareValue }) {
  if (value === true) return <Check className="w-4 h-4 text-wine mx-auto" aria-label="Ano" />;
  if (value === false) return <X className="w-3.5 h-3.5 text-charcoal/25 mx-auto" aria-label="Ne" />;
  if (value === 'soon') return <span className="text-xs text-wine font-medium">připravujeme</span>;
  return <span className="text-sm text-charcoal/65">{value}</span>;
}

export default function CenikPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/cenik#webpage`,
        url: `${SITE_URL}/cenik`,
        name: 'Ceník živé fotoknihy',
        inLanguage: 'cs',
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      {
        '@type': 'ItemList',
        name: 'Balíčky Živé fotoknihy',
        itemListElement: PRICING_PLANS.map((plan, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: productJsonLd(plan),
        })),
      },
      ...PRICING_BUNDLES.filter((b) => b.id !== 'premium').map((b) => ({
        '@type': 'Product',
        '@id': `${SITE_URL}/cenik#${b.id}`,
        name: `${b.name} (digitální album + svatební web s pozvánkami)`,
        category: 'Digitální svatební album',
        brand: { '@type': 'Brand', name: 'Dnes. Zítra. Navždy.' },
        offers: {
          '@type': 'Offer',
          url: `${SITE_URL}/cenik#bundles-heading`,
          price: String(b.price),
          priceCurrency: 'CZK',
          availability: 'https://schema.org/InStock',
          seller: { '@id': `${SITE_URL}/#organization` },
        },
      })),
      {
        '@type': 'Product',
        '@id': `${SITE_URL}/cenik#${INVITATIONS.id}`,
        name: `${INVITATIONS.name} (digitální svatební pozvánky)`,
        brand: { '@type': 'Brand', name: 'Dnes. Zítra. Navždy.' },
        offers: {
          '@type': 'Offer',
          url: `${SITE_URL}/digitalni-svatebni-pozvanka`,
          price: String(INVITATIONS.launchPrice),
          priceValidUntil: INVITATIONS.launchUntil,
          priceCurrency: 'CZK',
          availability: 'https://schema.org/InStock',
          seller: { '@id': `${SITE_URL}/#organization` },
        },
      },
      ...PRICING_ADDONS.map((addon) => ({
        '@type': 'Service',
        '@id': `${SITE_URL}/cenik#${addon.id}`,
        name: `Živá fotokniha — ${addon.name} (volitelný doplněk)`,
        description: `${addon.description} ${addon.priceNote}.`,
        serviceType: 'Tisk fyzické fotoknihy z digitálního alba',
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: { '@type': 'Country', name: 'Česká republika' },
      })),
      breadcrumbJsonLd(crumbs),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteHeader />
      <main id="main-content" role="main" className="bg-champagne-light pt-32 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <Breadcrumbs crumbs={crumbs} />

          <div className="text-center mb-16">
            <p className="text-wine text-xs tracking-[0.2em] uppercase font-medium mb-3">Ceník</p>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal">
              Transparentní <em className="italic text-wine">ceny</em>
            </h1>
            <p className="text-charcoal/55 mt-4 max-w-xl mx-auto text-base">
              Žádné skryté poplatky. Jednorázová platba za album — hosting po dobu dle balíčku,
              sdílení a funkce v ceně.
            </p>
          </div>

          {/* Balíčky */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-start">
            {PRICING_PLANS.map((plan) => (
              <article
                key={plan.id}
                id={plan.id}
                aria-labelledby={`plan-${plan.id}-name`}
                className={[
                  'relative flex flex-col rounded-2xl p-8 scroll-mt-28',
                  plan.highlighted
                    ? 'bg-cream shadow-xl ring-2 ring-wine/35 md:-translate-y-2'
                    : 'bg-cream/70 shadow-sm',
                ].join(' ')}
              >
                <h2 id={`plan-${plan.id}-name`} className="font-serif text-2xl text-charcoal mb-0.5">
                  {plan.name}
                </h2>
                <p className="text-charcoal/45 text-xs tracking-wide uppercase mb-4">
                  {plan.subtitle}
                </p>

                <div className="flex items-end gap-1.5 mb-1">
                  <span className="font-serif text-4xl font-semibold text-charcoal leading-none">
                    {plan.price.toLocaleString('cs-CZ').replace(/\s/g, ' ')}
                  </span>
                  <span className="text-charcoal/55 text-sm mb-1">Kč</span>
                </div>
                <p className="text-charcoal/45 text-xs mb-4">jednorázově · hosting {plan.hosting}</p>

                <p className="text-charcoal/55 text-sm mb-6 leading-relaxed">{plan.description}</p>

                <ul className="space-y-3 mb-8 flex-1" role="list">
                  {plan.features.map((feature) => (
                    <li
                      key={feature.text}
                      className="flex items-start gap-2.5 text-sm text-charcoal/70"
                    >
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
                  aria-label={`Nezávazná objednávka — balíček ${plan.name}, cena ${formatPrice(plan.price)}`}
                  className={`block text-center py-3.5 px-6 text-sm font-medium rounded-sm transition-colors duration-300 ${
                    plan.highlighted
                      ? 'bg-charcoal text-cream hover:bg-wine'
                      : 'border border-charcoal/25 text-charcoal hover:border-wine hover:text-wine'
                  }`}
                >
                  Nezávazná objednávka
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
            ))}
          </div>

          <p className="text-center text-charcoal/65 text-sm mt-8 max-w-xl mx-auto">
            Šablony si můžete vyzkoušet v{' '}
            <a
              href={ALBUM_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-wine underline underline-offset-2 hover:text-wine/70 transition-colors"
            >
              živých ukázkách
            </a>
            .
          </p>
          <p className="text-center text-charcoal/65 text-sm mt-3 max-w-xl mx-auto">
            Web pro hosty a pozvánky:{' '}
            <a href={`${SITE_URL}/web-ukazka`} className="text-wine underline underline-offset-2 hover:text-wine/70">ukázkový web</a>
            {' · '}
            <a href={`${SITE_URL}/pozvanka-ukazka`} className="text-wine underline underline-offset-2 hover:text-wine/70">ukázka pozvánky v obálce s pečetí</a>
            {' · '}
            <a href={`${SITE_URL}/pozvanka-ukazka-skrin`} className="text-wine underline underline-offset-2 hover:text-wine/70">ukázka pozvánky ve starožitné skříni</a>
            {' · '}
            <a href={`${SITE_URL}/web-ukazka/pozvanka`} className="text-wine underline underline-offset-2 hover:text-wine/70">ukázková pozvánka</a>
            {' · '}
            <Link href="/navod" className="text-wine underline underline-offset-2 hover:text-wine/70">návod ke správě</Link>
          </p>
          <p className="text-center text-charcoal/50 text-xs mt-2 max-w-xl mx-auto">
            Limit fotek platí pro fotky v albu. Fotky, které přidají hosté ve vzkazníku, jsou navíc a do limitu se nepočítají.
          </p>
          <p className="text-center text-charcoal/50 text-xs mt-4 max-w-xl mx-auto">
            {PRICE_NOTE} Platba bankovním převodem na základě faktury, kterou vám pošleme e-mailem. Přístup (PIN) vám předáme až po připsání platby. Funkce označené „připravujeme“ ještě nejsou
            spuštěné.
          </p>
          <p className="text-center text-charcoal/50 text-xs mt-2 max-w-xl mx-auto">{DOMAIN_NOTE}</p>

          <p className="text-center text-charcoal/65 text-sm mt-4 max-w-xl mx-auto">
            Součástí alba jsou skryté vzkazy ze svatby odemčené na 1. výročí, novinky od páru pro hosty
            a výroční vzkazy se souhrnem e-mailem (pro 1., 2. i 5. výročí podle délky hostingu).
            U balíčku BASIC je k tomu potřeba prodloužit hosting.{' '}
            <Link href="/#cim-se-lisime" className="text-wine underline underline-offset-2 hover:text-wine/70">
              Čím se lišíme
            </Link>
          </p>

          <BundleOffer headingLevel="h2" />

          {/* Doplňky */}
          <section aria-labelledby="addons-heading" className="mt-20 max-w-3xl mx-auto">
            <h2 id="addons-heading" className="font-serif text-2xl md:text-3xl text-charcoal text-center mb-6">
              Volitelné doplňky
            </h2>
            {PRICING_ADDONS.map((addon) => (
              <div
                key={addon.id}
                id={addon.id}
                className="rounded-2xl border border-wine/15 bg-cream/60 p-6 md:p-8 text-center scroll-mt-28"
              >
                <span className="inline-block rounded-full bg-champagne/60 px-3 py-1 text-xs font-medium text-wine mb-3">
                  doplněk k jakémukoli balíčku
                </span>
                <h3 className="font-serif text-xl text-charcoal mb-3">{addon.name}</h3>
                <p className="text-charcoal/65 text-sm leading-relaxed mb-3">{addon.description}</p>
                <p className="text-charcoal font-medium text-sm mb-4">{addon.priceNote}.</p>
                <Link
                  href="/#kontakt"
                  className="text-wine underline underline-offset-2 hover:text-wine/70 transition-colors text-sm"
                >
                  Zeptat se na nabídku
                </Link>
              </div>
            ))}
          </section>

          {/* Hosting */}
          <section aria-labelledby="hosting-heading" className="mt-20 max-w-3xl mx-auto">
            <h2 id="hosting-heading" className="font-serif text-2xl md:text-3xl text-charcoal text-center mb-6">
              Jak dlouho bude album online
            </h2>
            <div className="rounded-2xl border border-wine/15 bg-cream/60 p-6 md:p-8">
              <ul className="grid sm:grid-cols-3 gap-4 text-center mb-6" role="list">
                {PRICING_PLANS.map((plan) => (
                  <li key={plan.id}>
                    <p className="font-serif text-lg text-charcoal">{plan.name}</p>
                    <p className="text-wine font-semibold">{HOSTING[plan.id]}</p>
                  </li>
                ))}
              </ul>
              <p className="text-charcoal/65 text-sm leading-relaxed mb-3">
                <strong className="font-medium text-charcoal/80">Prodloužení hostingu:</strong>{' '}
                {HOSTING_EXTENSION}.
              </p>
              <p className="text-charcoal/65 text-sm leading-relaxed">{HOSTING_AFTER_END}</p>
            </div>
          </section>

          {/* Srovnání */}
          <section aria-labelledby="compare-heading" className="mt-20">
            <h2 id="compare-heading" className="font-serif text-2xl md:text-3xl text-charcoal text-center mb-8">
              Srovnání balíčků
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-wine/15 bg-cream/60">
              <table className="w-full min-w-[540px] text-sm">
                <thead>
                  <tr className="border-b border-wine/15">
                    <th scope="col" className="text-left px-5 py-4 text-charcoal/45 text-xs font-medium uppercase tracking-wide w-1/3">
                      Funkce / parametr
                    </th>
                    {PRICING_PLANS.map((plan) => (
                      <th
                        key={plan.id}
                        scope="col"
                        className={`px-4 py-4 text-center font-serif text-base font-semibold ${
                          plan.highlighted ? 'text-wine bg-champagne/40' : 'text-charcoal'
                        }`}
                      >
                        {plan.name}
                        <span className="block font-sans text-xs font-normal text-charcoal/50">
                          {formatPrice(plan.price)}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_ROWS.map((row, i) => (
                    <tr
                      key={row.feature}
                      className={`border-b border-wine/10 last:border-0 ${i % 2 === 0 ? '' : 'bg-cream/40'}`}
                    >
                      <th scope="row" className="px-5 py-3.5 text-left font-normal text-charcoal/70">
                        {row.feature}
                      </th>
                      <td className="px-4 py-3.5 text-center">
                        <CompareCell value={row.basic} />
                      </td>
                      <td className="px-4 py-3.5 text-center bg-champagne/30">
                        <CompareCell value={row.standard} />
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <CompareCell value={row.premium} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Svatební web před svatbou */}
          <section aria-labelledby="web-heading" className="mt-20 max-w-3xl mx-auto">
            <div className="rounded-2xl border border-wine/20 bg-cream/60 p-6 md:p-8 text-center">
              <h2 id="web-heading" className="font-serif text-2xl text-charcoal mb-3">
                Svatební web před svatbou s digitálními pozvánkami
              </h2>
              <p className="text-charcoal/65 text-sm leading-relaxed">
                Jednorázově 690 Kč, do 31. 3. 2027 zaváděcí cena 490 Kč. Web běží až do 1 měsíce po
                svatbě a po svatbě se z něj může stát digitální svatební album.{' '}
                <Link
                  href="/digitalni-svatebni-pozvanka"
                  className="text-wine underline underline-offset-2 hover:text-wine/70 transition-colors"
                >
                  Více o digitálních pozvánkách
                </Link>
              </p>
            </div>
          </section>

          <div className="mt-12 text-center">
            <p className="text-charcoal/55 text-sm max-w-xl mx-auto leading-relaxed">
              Potřebujete něco jiného?{' '}
              <strong className="font-medium text-charcoal/75">Individuální řešení na míru</strong>{' '}
              — stačí nám napsat, co potřebujete, a cenu spočítáme.{' '}
              <Link
                href="/#kontakt"
                className="text-wine underline underline-offset-2 hover:text-wine/70 transition-colors"
              >
                Nezávazně se zeptejte
              </Link>
              . Odpovědi na další otázky najdete v{' '}
              <Link
                href="/faq"
                className="text-wine underline underline-offset-2 hover:text-wine/70 transition-colors"
              >
                častých dotazech
              </Link>
              .
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
