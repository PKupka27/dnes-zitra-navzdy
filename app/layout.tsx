import type { Metadata } from 'next';
import { Playfair_Display, Inter, Great_Vibes } from 'next/font/google';
import './globals.css';
import { HOSTING, HOSTING_SUMMARY } from '@/lib/hosting';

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
  title: 'Živá fotokniha | Digitální svatební album od 1 490 Kč',
  description:
    `Digitální svatební album s galerií, vzkazníkem a sdílením přes jeden odkaz. Vytvoříme za vás do 3 dnů. BASIC od 1 490 Kč, STANDARD od 2 490 Kč, PREMIUM od 4 990 Kč. ${HOSTING_SUMMARY}.`,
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
    title: 'Živá fotokniha | Digitální svatební album na klíč od 1 490 Kč',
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
    title: 'Živá fotokniha | Digitální svatební album na klíč od 1 490 Kč',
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
 * FAQPage zde záměrně není: je na stránce /faq (data/faq.ts), aby nebyla duplicitní.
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

    // ── Service ──────────────────────────────────────────────────────────────
    {
      '@type': 'Service',
      '@id': `${siteUrl}/#service`,
      name: 'Digitální svatební album — Živá fotokniha',
      serviceType: 'Digitální svatební album',
      provider: { '@id': `${siteUrl}/#organization` },
      description:
        'Vytvoříme interaktivní digitální album pro vaši svatbu. Obsahuje galerii fotek s kategoriemi, vzkazník pro hosty, lajkování fotek a sdílení přes jeden odkaz. Hotovo do 3 pracovních dnů. K jakémukoli balíčku lze volitelně přidat i fyzickou fotoknihu z digitálního alba (cena podle rozsahu a formátu, nabídka na vyžádání).',
      areaServed: { '@type': 'Country', name: 'Česká republika' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Ceník živé fotoknihy',
        itemListElement: [
          {
            '@type': 'Offer',
            name: 'BASIC — Komorní akce',
            description: `Až 200 fotek, hosting ${HOSTING.basic}, kategorizace, lajkování, textový vzkazník.`,
            price: '1490',
            priceCurrency: 'CZK',
            availability: 'https://schema.org/InStock',
            url: `${siteUrl}/#cenik`,
          },
          {
            '@type': 'Offer',
            name: 'STANDARD — Zlatý střed',
            description: `Až 300 fotek, hosting ${HOSTING.standard}, ochrana heslem, vzkazník s fotkou, white-label.`,
            price: '2490',
            priceCurrency: 'CZK',
            availability: 'https://schema.org/InStock',
            url: `${siteUrl}/#cenik`,
          },
          {
            '@type': 'Offer',
            name: 'PREMIUM — All-Inclusive',
            description: `Až 500 fotek, hosting ${HOSTING.premium}, vlastní doména 2. řádu (nastavíme na vyžádání), prioritní podpora.`,
            price: '4990',
            priceCurrency: 'CZK',
            availability: 'https://schema.org/InStock',
            url: `${siteUrl}/#cenik`,
          },
        ],
      },
    },

    // ── HowTo ────────────────────────────────────────────────────────────────
    {
      '@type': 'HowTo',
      name: 'Jak objednat digitální svatební album na klíč',
      description: 'Tři kroky k hotovému digitálnímu albu za 3 pracovní dny.',
      totalTime: 'P3D',
      supply: [{ '@type': 'HowToSupply', name: 'Fotografie ze svatby (30–500 ks)' }],
      tool: [{ '@type': 'HowToTool', name: 'Google Drive nebo Úschovna.cz pro sdílení fotek' }],
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Vyberte styl a předejte fotky',
          text: 'Vyberte si balíček a vizuální styl. Fotky nám pošlete přes Google Drive nebo Úschovna.cz — nebo si album nakonfigurujte sami v online editoru.',
          url: `${siteUrl}/#jak-to-funguje`,
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'My postavíme album na klíč',
          text: 'Náš tým sestaví interaktivní album — galerie, kategorie, vzkazník pro hosty. Do 3 pracovních dnů máte výsledek ke schválení. Jedno kolo korektur je v ceně.',
          url: `${siteUrl}/#jak-to-funguje`,
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Sdílejte s rodinou a přáteli',
          text: 'Obdržíte unikátní odkaz. Jeden klik ve WhatsApp nebo emailu a album se otevře komukoliv na světě — bez instalace, bez registrace.',
          url: `${siteUrl}/#jak-to-funguje`,
        },
      ],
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
