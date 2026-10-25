import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import FaqAccordion from '@/components/FaqAccordion';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import SiteHeader from '@/components/SiteHeader';
import { FAQ_ITEMS, faqPageJsonLd } from '@/data/faq';
import { SITE_URL, breadcrumbJsonLd, pageMetadata } from '@/lib/seo';
import type { Crumb } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Časté dotazy – digitální svatební album | Živá fotokniha',
  description:
    'Odpovědi o digitálním svatebním albu: cena, doba výroby, hosting, soukromí fotek, vzkazy hostů, platba, vlastní doména a volitelný tisk fotoknihy.',
  path: '/faq',
});

const crumbs: Crumb[] = [
  { name: 'Domů', path: '/' },
  { name: 'Časté dotazy', path: '/faq' },
];

export default function FaqPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { ...faqPageJsonLd(), '@id': `${SITE_URL}/faq#faq`, url: `${SITE_URL}/faq` },
      breadcrumbJsonLd(crumbs),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteHeader />
      <main id="main-content" role="main" className="bg-cream pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <Breadcrumbs crumbs={crumbs} />

          <div className="text-center mb-14">
            <p className="text-wine text-xs tracking-[0.2em] uppercase font-medium mb-3">
              Časté dotazy
            </p>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal">
              Máte otázky?{' '}
              <em className="italic text-wine">Máme odpovědi.</em>
            </h1>
            <p className="text-charcoal/55 mt-4 max-w-xl mx-auto text-base">
              Vše o digitálním svatebním albu Živá fotokniha: cena, hosting, soukromí fotek, vzkazy od
              hostů i platba.
            </p>
          </div>

          <FaqAccordion items={FAQ_ITEMS} idPrefix="faq" />

          <div className="text-center mt-12 text-charcoal/55 text-sm space-y-2">
            <p>
              Nenašli jste odpověď?{' '}
              <Link
                href="/#kontakt"
                className="text-wine underline underline-offset-4 decoration-wine/40 hover:text-wine-dark transition-colors duration-200"
              >
                Napište nám
              </Link>
              .
            </p>
            <p>
              Ceny a balíčky najdete v{' '}
              <Link
                href="/cenik"
                className="text-wine underline underline-offset-4 decoration-wine/40 hover:text-wine-dark transition-colors duration-200"
              >
                ceníku digitálního svatebního alba
              </Link>
              . Praktické rady najdete v{' '}
              <Link
                href="/clanky"
                className="text-wine underline underline-offset-4 decoration-wine/40 hover:text-wine-dark transition-colors duration-200"
              >
                článcích o svatebním albu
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
