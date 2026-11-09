import type { MetadataRoute } from 'next';
import { ARTICLES } from '@/data/articles';
import { PAGE_LASTMOD, SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: PAGE_LASTMOD.home,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/cenik`,
      lastModified: PAGE_LASTMOD.cenik,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/ukazky`,
      lastModified: PAGE_LASTMOD.ukazky,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/faq`,
      lastModified: PAGE_LASTMOD.faq,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/digitalni-svatebni-pozvanka`,
      lastModified: PAGE_LASTMOD.digitalniPozvanka,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/navod`,
      lastModified: PAGE_LASTMOD.navod,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/pro-fotografy`,
      lastModified: PAGE_LASTMOD.proFotografy,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/clanky`,
      lastModified: PAGE_LASTMOD.clanky,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    ...ARTICLES.map((article) => ({
      url: `${SITE_URL}/clanky/${article.slug}`,
      lastModified: article.dateModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    {
      url: `${SITE_URL}/obchodni-podminky`,
      lastModified: PAGE_LASTMOD.obchodniPodminky,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/ochrana-osobnich-udaju`,
      lastModified: PAGE_LASTMOD.ochranaOsobnichUdaju,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
