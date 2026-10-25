import type { Metadata } from 'next';
import Link from 'next/link';
import ArticleCards from '@/components/ArticleCards';
import Breadcrumbs from '@/components/Breadcrumbs';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import SiteHeader from '@/components/SiteHeader';
import { ARTICLES } from '@/data/articles';
import { SITE_URL, breadcrumbJsonLd, pageMetadata } from '@/lib/seo';
import type { Crumb } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Články o digitálním svatebním albu a sdílení fotek',
  description:
    'Praktické články o digitálním svatebním albu: kolik stojí, jak sdílet svatební fotky s hosty, vzkazník a QR kód, digitální vs. tištěné album a jak vybrat.',
  path: '/clanky',
});

const crumbs: Crumb[] = [
  { name: 'Domů', path: '/' },
  { name: 'Články', path: '/clanky' },
];

export default function ClankyPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/clanky#webpage`,
        url: `${SITE_URL}/clanky`,
        name: 'Články o digitálním svatebním albu',
        inLanguage: 'cs',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/clanky#seznam` },
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/clanky#seznam`,
        itemListElement: ARTICLES.map((a, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: a.title,
          url: `${SITE_URL}/clanky/${a.slug}`,
        })),
      },
      breadcrumbJsonLd(crumbs),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteHeader />
      <main id="main-content" role="main" className="bg-cream pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs crumbs={crumbs} />

          <div className="text-center mb-14">
            <p className="text-wine text-xs tracking-[0.2em] uppercase font-medium mb-3">Články</p>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal">
              Vše o{' '}
              <em className="italic text-wine">digitálním svatebním albu</em>
            </h1>
            <p className="text-charcoal/55 mt-4 max-w-xl mx-auto text-base">
              Praktické rady, jak vybrat, sdílet a používat online svatební album. Konkrétní ceny a
              podmínky najdete vždy v{' '}
              <Link
                href="/cenik"
                className="text-wine underline underline-offset-4 decoration-wine/40 hover:text-wine-dark transition-colors duration-200"
              >
                ceníku digitálního svatebního alba
              </Link>
              .
            </p>
          </div>

          <ArticleCards articles={ARTICLES} headingLevel="h2" />

          <p className="text-center mt-12 text-charcoal/55 text-sm">
            Hledáte rychlé odpovědi? Podívejte se na{' '}
            <Link
              href="/faq"
              className="text-wine underline underline-offset-4 decoration-wine/40 hover:text-wine-dark transition-colors duration-200"
            >
              časté dotazy o digitálním albu
            </Link>
            . Jste svatební fotograf? Přečtěte si o{' '}
            <Link
              href="/pro-fotografy"
              className="text-wine underline underline-offset-4 decoration-wine/40 hover:text-wine-dark transition-colors duration-200"
            >
              partnerském programu pro fotografy
            </Link>
            .
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
