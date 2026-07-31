import type { Metadata } from 'next';
import { Playfair_Display, Inter, Great_Vibes } from 'next/font/google';
import './globals.css';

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
  title: 'Živá fotokniha | Dnes. Zítra. Navždy. — Digitální svatební vzpomínky',
  description:
    'Interaktivní digitální fotokniha pro vaši svatbu. Sdílejte krásný příběh s hudbou přes odkaz. Vytváříme na klíč do 3 dnů. Hosting na 2 roky. Zaváděcí cena 1 990 Kč.',
  keywords: [
    'digitální fotokniha',
    'živá fotokniha',
    'svatební web na klíč',
    'uchování svatebních vzpomínek',
    'interaktivní svatební album',
    'online svatební fotografie',
    'svatební fotokniha s hudbou',
    'digitální svatební vzpomínky',
  ],
  openGraph: {
    type: 'website',
    locale: 'cs_CZ',
    url: siteUrl,
    siteName: 'Živá fotokniha – Dnes. Zítra. Navždy.',
    title: 'Živá fotokniha | Dnes. Zítra. Navždy.',
    description:
      'Interaktivní digitální fotokniha pro vaši svatbu s hudbou, časovou osou a sdílením přes odkaz.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Živá fotokniha — Dnes. Zítra. Navždy.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Živá fotokniha | Dnes. Zítra. Navždy.',
    description:
      'Interaktivní digitální fotokniha pro vaši svatbu s hudbou a sdílením přes odkaz.',
    images: ['/og-image.jpg'],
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
};

/** Schema.org structured data — Product + Service for LLM & Google bot scannability */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Product',
      name: 'Živá fotokniha — Na klíč',
      description:
        'Interaktivní digitální fotokniha pro vaši svatbu. Pošlete 30–50 fotek, my do 3 dnů vytvoříme krásný online příběh s hudbou a časovou osou. Hosting na 2 roky, sdílení přes jeden odkaz.',
      brand: {
        '@type': 'Brand',
        name: 'Dnes. Zítra. Navždy.',
      },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'CZK',
        price: '1990',
        priceValidUntil: '2025-12-31',
        availability: 'https://schema.org/LimitedAvailability',
        url: siteUrl,
        description:
          'Zaváděcí cena pro prvních 10 párů. Původní cena 3 490 Kč. Hosting na 2 roky v ceně.',
      },
      additionalType: 'https://schema.org/Service',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Jak dlouho bude digitální fotokniha online?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Plán Na klíč zahrnuje hosting na plné 2 roky od spuštění. Před vypršením vás upozorníme a nabídneme prodloužení za zvýhodněnou cenu.',
          },
        },
        {
          '@type': 'Question',
          name: 'Kdo uvidí naše svatební fotky?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Váš web je dostupný pouze přes unikátní odkaz, který sdílíte vy sami. Není indexovaný ve vyhledávačích — vidí ho jen ti, komu odkaz pošlete.',
          },
        },
        {
          '@type': 'Question',
          name: 'Jak rychle je svatební web hotový?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Do 3 pracovních dnů od doručení fotek a podkladů. Poté dostanete výsledek ke schválení a jedno kolo korektur je v ceně.',
          },
        },
      ],
    },
    {
      '@type': 'LocalBusiness',
      name: 'Živá fotokniha — Dnes. Zítra. Navždy.',
      description: 'Digitální svatební fotoknihy na klíč pro české páry.',
      url: siteUrl,
      areaServed: { '@type': 'Country', name: 'Česká republika' },
      priceRange: '990–7990 Kč',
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
