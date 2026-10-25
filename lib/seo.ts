import type { Metadata } from 'next';

/** Základ pro SEO utility nových stránek (canonical, OG, JSON-LD). */
export const SITE_URL = 'https://dneszitranavzdy.cz';
export const SITE_NAME = 'Živá fotokniha – Dnes. Zítra. Navždy.';

/**
 * Datum poslední skutečné změny obsahu stránky (pro sitemap lastmod).
 * Při úpravě obsahu stránky aktualizujte příslušný řádek.
 */
export const PAGE_LASTMOD = {
  home: '2026-10-25',
  cenik: '2026-10-25',
  faq: '2026-10-25',
  proFotografy: '2026-10-25',
  obchodniPodminky: '2026-10-18',
  ochranaOsobnichUdaju: '2026-10-18',
} as const;

interface PageMetaInput {
  title: string;
  description: string;
  /** Cesta začínající lomítkem, např. '/faq'. */
  path: string;
}

/**
 * Kompletní metadata stránky. Next.js u openGraph/twitter nedědí po klíčích,
 * proto se vždy vyplní celé (včetně obrázku), a canonical je vždy vlastní.
 */
export function pageMetadata({ title, description, path }: PageMetaInput): Metadata {
  const url = `${SITE_URL}${path}`;
  const images = [
    {
      url: '/logo-dzn.jpeg',
      width: 1200,
      height: 1200,
      alt: 'Živá fotokniha — Dnes. Zítra. Navždy. Digitální svatební album.',
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'cs_CZ',
      url,
      siteName: SITE_NAME,
      title,
      description,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/logo-dzn.jpeg'],
    },
  };
}

export interface Crumb {
  name: string;
  /** Cesta začínající lomítkem ('/' = domů). */
  path: string;
}

/** BreadcrumbList JSON-LD (poslední položka = aktuální stránka). */
export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path === '/' ? '' : c.path}`,
    })),
  };
}
