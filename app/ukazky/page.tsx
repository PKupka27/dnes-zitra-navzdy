import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import SiteHeader from '@/components/SiteHeader';
import { ALBUM_APP_URL, ALBUM_TEMPLATES } from '@/data/templates';
import { SITE_URL, breadcrumbJsonLd, pageMetadata } from '@/lib/seo';
import type { Crumb } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: `Ukázky šablon digitálního svatebního alba (${ALBUM_TEMPLATES.length} šablon)`,
  description:
    'Prohlédněte si všech ' +
    ALBUM_TEMPLATES.length +
    ' šablon digitálního svatebního alba – fotokniha, časová osa, editorial, vzkazník a další. Každá má živé demo, vyberte si a nezávazně objednejte.',
  path: '/ukazky',
});

const crumbs: Crumb[] = [
  { name: 'Domů', path: '/' },
  { name: 'Ukázky', path: '/ukazky' },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    breadcrumbJsonLd(crumbs),
    {
      '@type': 'ItemList',
      name: 'Šablony digitálního svatebního alba',
      url: `${SITE_URL}/ukazky`,
      itemListElement: ALBUM_TEMPLATES.map((t, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: t.label,
        url: `${ALBUM_APP_URL}${t.demo}`,
      })),
    },
  ],
};

export default function UkazkyPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteHeader />
      <main id="main-content" role="main" className="bg-champagne-light pt-32 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <Breadcrumbs crumbs={crumbs} />

          <div className="text-center mb-14">
            <h1 className="font-serif text-4xl md:text-5xl text-charcoal mb-4">Ukázky šablon</h1>
            <p className="text-charcoal/65 max-w-2xl mx-auto">
              {ALBUM_TEMPLATES.length} šablon, jedno album. Otevřete si živé demo, proklikejte ho na mobilu i počítači
              a tu, která se vám líbí, rovnou vyberte v nezávazné objednávce. Šablonu můžete později v administraci
              alba kdykoli změnit.
            </p>
          </div>

          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3" role="list">
            {ALBUM_TEMPLATES.map((t) => {
              const demoUrl = `${ALBUM_APP_URL}${t.demo}`;
              return (
                <li key={t.id} id={t.id} className="flex flex-col overflow-hidden rounded-sm bg-cream shadow-sm border border-wine/10">
                  <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="block aspect-[16/10] overflow-hidden bg-charcoal/5"
                    aria-label={`Otevřít ukázku šablony ${t.label}`}>
                    <Image src={`/ukazky/${t.id}.webp`} alt={`Náhled šablony ${t.label}`} width={800} height={500}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105" />
                  </a>
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="font-serif text-2xl text-charcoal">{t.label}</h2>
                    <p className="mt-1 flex-1 text-sm text-charcoal/65">{t.description}</p>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <Link href={`/?sablona=${encodeURIComponent(t.id)}#kontakt`}
                        className="inline-flex bg-charcoal text-cream text-sm px-4 py-2 hover:bg-wine transition-colors duration-300 rounded-sm font-medium">
                        Chci tuhle
                      </Link>
                      <a href={demoUrl} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-wine hover:underline">
                        Prohlédnout demo <ExternalLink className="w-3.5 h-3.5" aria-hidden />
                      </a>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="mt-14 text-center text-sm text-charcoal/60">
            Nevíte si rady? V objednávce zvolte „Poraďte mi“ a šablonu vybereme spolu.{' '}
            <Link href="/?sablona=poradte#kontakt" className="text-wine underline">Nezávazná objednávka</Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
