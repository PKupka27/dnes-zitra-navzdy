import type { Metadata } from 'next';
import { Playfair_Display, Inter, Great_Vibes } from 'next/font/google';
import './globals.css';
import { HOSTING_SUMMARY } from '@/lib/hosting';

const playfair = Playfair_Display({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
});

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
});

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  variable: '--font-great-vibes',
  weight: '400',
  display: 'swap',
});

const siteUrl = 'https://dneszitranavzdy.cz';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Digitální svatební album online | od 1 490 Kč',
  description:
    'Digitální svatební album online: galerie, vzkazník a sdílení jedním odkazem. Hotovo do 3 dnů. BASIC 1 490 Kč, STANDARD 2 490 Kč, PREMIUM 4 990 Kč.',
  keywords: [
    'digitální svatební album',
    'živá fotokniha',
    'online svatební galerie',
    'digitální fotokniha na klíč',
    'svatební web na klíč',
    'sdílení svatebních fotek',
    'interaktivní svatební album',
    'digitální vzpomínky ze svatby',
    'online album pro hosty',
    'svatební fotokniha cena',
    'digitální fotokniha česko',
    'svatební web s galerií',
  ],
  authors: [{ name: 'Dnes. Zítra. Navždy.', url: siteUrl }],
  creator: 'Dnes. Zítra. Navždy.',
  publisher: 'Dnes. Zítra. Navždy.',
  category: 'Svatební služby',
  openGraph: {
    type: 'website',
    locale: 'cs_CZ',
    url: siteUrl,
    siteName: 'Živá fotokniha – Dnes. Zítra. Navždy.',
    title: 'Digitální svatební album online | od 1 490 Kč',
    description:
      `Digitální album pro vaši svatbu. Galerie, vzkazník hostů, sdílení jedním odkazem. Hotovo do 3 dnů, ${HOSTING_SUMMARY}.`,
    images: [
      {
        url: '/logo-dzn.jpeg',
        width: 1200,
        height: 1200,
        alt: 'Živá fotokniha — Dnes. Zítra. Navždy. Digitální svatební album.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digitální svatební album online | od 1 490 Kč',
    description:
      `Digitální album pro vaši svatbu. Galerie, vzkazník hostů, sdílení jedním odkazem. Hotovo do 3 dnů, ${HOSTING_SUMMARY}.`,
    images: ['/logo-dzn.jpeg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
  other: {
    'geo.region': 'CZ',
    'geo.placename': 'Česká republika',
    'content-language': 'cs',
  },
};

/**
 * Schema.org structured data — kompletní graf pro SEO + AEO.
 * Zde jen WebSite + Organization (platí pro celý web). Service s nabídkou balíčků a HowTo jsou na úvodní stránce
 * (app/page.tsx), Product/Offer na /cenik, FAQPage na /faq a v článcích, Article a BreadcrumbList na podstránkách.
 */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    // ── WebSite ──────────────────────────────────────────────────────────────
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Živá fotokniha — Dnes. Zítra. Navždy.',
      description: 'Digitální svatební album s galerií, vzkazníkem a sdílením přes odkaz. Na klíč do 3 dnů.',
      inLanguage: 'cs',
    },

    // ── Organization ─────────────────────────────────────────────────────────
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'Dnes. Zítra. Navždy.',
      alternateName: 'Živá fotokniha',
      url: siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo-dzn.jpeg`,
        width: 512,
        height: 512,
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+420-732-579-117',
        email: 'info@dneszitranavzdy.cz',
        contactType: 'customer service',
        availableLanguage: 'Czech',
      },
      areaServed: { '@type': 'Country', name: 'Česká republika' },
      sameAs: [`${siteUrl}`],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="cs" className={`${playfair.variable} ${inter.variable} ${greatVibes.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
