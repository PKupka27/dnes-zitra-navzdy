import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { ALBUM_DEMO_URL } from '@/data/templates';

const previews = [
  {
    src: '/preview-3.png',
    alt: 'Galerie fotek — přehledná mřížka snímků z celého dne',
    label: 'Galerie fotek',
  },
  {
    src: '/preview-4.png',
    alt: 'Fotokniha — tmavý elegantní motiv s otáčením stránek',
    label: 'Motiv Kniha',
  },
  {
    src: '/preview-1.png',
    alt: 'Nástěnka vzkazů — hosté zanechávají přání přímo v albu',
    label: 'Vzkazník hostů',
  },
  {
    src: '/preview-2.png',
    alt: 'Poděkování za dary — novomanželé přidají vzkaz ke každému dárku',
    label: 'Poděkování za dary',
  },
];

export default function PreviewSection() {
  return (
    <section
      aria-labelledby="preview-heading"
      className="py-20 px-6 bg-cream"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-wine text-xs tracking-[0.2em] uppercase font-medium mb-3">Ukázka</p>
          <h2
            id="preview-heading"
            className="font-serif text-3xl md:text-4xl text-charcoal"
          >
            Ukázka digitálního svatebního alba:{' '}
            <em className="italic text-wine">jak to vypadá</em>
          </h2>
          <p className="text-charcoal/55 mt-4 max-w-lg mx-auto text-base">
            Skutečné snímky z živé fotoknihy — galerie, motivy, vzkazník i poděkování.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
          {previews.map((preview) => (
            <div
              key={preview.src}
              className="group relative overflow-hidden rounded-xl border border-wine/10 shadow-md hover:shadow-xl transition-shadow duration-300 bg-charcoal/5"
            >
              <Image
                src={preview.src}
                alt={preview.alt}
                width={1200}
                height={750}
                className="w-full h-auto block"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
              <div className="absolute bottom-0 inset-x-0 px-4 py-2.5 bg-gradient-to-t from-charcoal/70 to-transparent">
                <span className="text-cream text-xs font-medium tracking-wide">{preview.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href={ALBUM_DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-charcoal text-cream px-8 py-4 text-sm font-medium tracking-wide hover:bg-wine transition-all duration-300 rounded-sm shadow-md"
          >
            Prohlédnout živé demo
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
