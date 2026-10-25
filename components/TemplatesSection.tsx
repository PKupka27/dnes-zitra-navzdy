import { ExternalLink } from 'lucide-react';

const ALBUM_URL = 'https://album.dneszitranavzdy.cz/album';

export default function TemplatesSection() {
  return (
    <section
      id="sablony"
      aria-labelledby="templates-heading"
      className="py-24 px-6 bg-cream-dark"
    >
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-wine text-xs tracking-[0.2em] uppercase font-medium mb-3">
          Ukázky šablon
        </p>
        <h2
          id="templates-heading"
          className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal mb-6"
        >
          Šablony svatebního alba:{' '}
          <em className="italic text-wine">vyberte si svůj styl</em>
        </h2>
        <p className="text-charcoal/55 text-base max-w-xl mx-auto mb-10 leading-relaxed">
          Živé album s ukázkovými fotkami — přímo v prohlížeči, bez instalace.
          Přepínejte mezi šablonami a najděte svůj styl.
        </p>

        <a
          href={ALBUM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Prohlédnout ukázky šablon na album.dneszitranavzdy.cz"
          className="group inline-flex items-center gap-3 bg-charcoal text-cream px-8 py-4 text-sm font-medium tracking-wide hover:bg-wine transition-all duration-300 rounded-sm shadow-md"
        >
          Prohlédnout ukázky šablon
          <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" aria-hidden="true" />
        </a>

        <p className="mt-6 text-charcoal/35 text-xs">
          album.dneszitranavzdy.cz
        </p>
      </div>
    </section>
  );
}
