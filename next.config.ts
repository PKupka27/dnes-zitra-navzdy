import type { NextConfig } from 'next';

/**
 * Multi-zone host: dneszitranavzdy.cz je hlavní appka.
 * Všechny cesty které nepatří sem (= /{slug}) se přepisují na wedding-project.
 *
 * Pořadí v Next.js:
 *   1. beforeFiles rewrites (před stránkami)
 *   2. Stránky (pages / app routes)
 *   3. fallback rewrites ← sem patří slug catch-all
 *
 * Local dev:  WEDDING_APP_URL=http://localhost:3333
 * Production: WEDDING_APP_URL=https://album.dneszitranavzdy.cz
 */
const WEDDING_APP_URL = process.env.WEDDING_APP_URL ?? 'http://localhost:3333';

const NOINDEX = [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }];

const nextConfig: NextConfig = {
  /**
   * www → apex (301). Cesta i query string se zachovají (Next přenáší query automaticky).
   * Redirecty běží před headers/rewrites, apex (bez www) tím není dotčen.
   */
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.dneszitranavzdy.cz' }],
        destination: 'https://dneszitranavzdy.cz/:path*',
        statusCode: 301,
      },
      // Krátká adresa partnerského programu
      { source: '/partneri', destination: '/pro-fotografy', permanent: false },
    ];
  },
  async headers() {
    return [
      // Ukázkové album v této appce
      { source: '/petr-bara', headers: NOINDEX },
      { source: '/petr-bara/:path*', headers: NOINDEX },
      // Pokud by tato appka obsluhovala i album host
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'album.dneszitranavzdy.cz' }],
        headers: NOINDEX,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      /**
       * fallback: spustí se jen když žádná stránka ani soubor v /public neodpovídá.
       * Tedy /cenik, /o-nas atd. obslouží tato appka normálně.
       * Neznámý /{slug} jde do wedding-project.
       */
      fallback: [
        {
          source: '/:slug',
          destination: `${WEDDING_APP_URL}/:slug`,
        },
        {
          // podstránky alba, např. /{slug}/sprava (Edit Mode)
          source: '/:slug/:path*',
          destination: `${WEDDING_APP_URL}/:slug/:path*`,
        },
      ],
    };
  },
};

export default nextConfig;
