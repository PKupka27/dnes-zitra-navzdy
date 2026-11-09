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
  cenik: '2026-11-09',
  ukazky: '2026-10-29',
  faq: '2026-11-09',
  proFotografy: '2026-10-25',
  digitalniPozvanka: '2026-11-09',
  navod: '2026-11-09',
  obchodniPodminky: '2026-10-18',
  ochranaOsobnichUdaju: '2026-10-18',
  /** Index sekce /clanky (u jednotlivých článků se použije dateModified z data/articles.ts). */
  clanky: '2026-10-25',
} as const;

interface PageMetaInput {
  title: string;
  description: string;
  /** Cesta začínající lomítkem, např. '/faq'. */
  path: string;
  /** Typ stránky pro Open Graph (výchozí 'website'; články 'article'). */
  type?: 'website' | 'article';
  /** ISO datum publikace (jen pro type 'article'). */
  publishedTime?: string;
  /** ISO datum poslední změny (jen pro type 'article'). */
  modifiedTime?: string;
}

/**
 * Kompletní metadata stránky. Next.js u openGraph/twitter nedědí po klíčích,
 * proto se vždy vyplní celé (včetně obrázku), a canonical je vždy vlastní.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = 'website',
  publishedTime,
  modifiedTime,
}: PageMetaInput): Metadata {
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
      type,
      locale: 'cs_CZ',
      url,
      siteName: SITE_NAME,
      title,
      description,
      images,
      ...(type === 'article' ? { publishedTime, modifiedTime } : {}),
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

/** Odstraní markup odkazů [text](/cesta) → text (pro JSON-LD a počítání slov). */
export function stripLinks(text: string): string {
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');
}
