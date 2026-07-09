import { ExternalLink } from 'lucide-react';

interface Template {
  id: string;
  name: string;
  description: string;
  href: string;
  badge?: string;
}

const ALBUM_BASE = 'https://album.dneszitranavzdy.cz';

const templates: Template[] = [
  {
    id: 'tm-svetlo',
    name: 'Světlo',
    description: 'Vzdušná světlá šablona s jemnými tóny — elegance bez přehnanosti.',
    href: `${ALBUM_BASE}/album/tm176`,
    badge: 'Nejoblíbenější',
  },
  {
    id: 'tm-zlato',
    name: 'Zlato',
    description: 'Zlaté akcenty a teplé tóny. Ideální pro romantické letní svatby.',
    href: `${ALBUM_BASE}/album/tm100`,
  },
  {
    id: 'tm-louka',
    name: 'Louka',
    description: 'Přírodní, svěží paleta pro zahradní a venkovní obřady.',
    href: `${ALBUM_BASE}/album/tm50`,
  },
  {
    id: 'klasicky',
    name: 'Klasický',
    description: 'Nadčasová kompozice se zlatou a sépiovou paletou.',
    href: `${ALBUM_BASE}/?theme=klasicky`,
  },
  {
    id: 'moderni',
    name: 'Moderní',
    description: 'Tmavé pozadí, čistá typografie — moderní a výrazný styl.',
    href: `${ALBUM_BASE}/?theme=moderni`,
  },
  {
    id: 'kniha',
    name: 'Kniha',
    description: 'Interaktivní listování stránkami jako v tištěné fotografické knize.',
    href: `${ALBUM_BASE}/?theme=kniha`,
  },
];

export default function TemplatesSection() {
  return (
    <section
      id="sablony"
      aria-labelledby="templates-heading"
      className="py-24 px-6 bg-cream-dark"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold text-xs tracking-[0.2em] uppercase font-medium mb-3">
            Ukázky šablon
          </p>
          <h2
            id="templates-heading"
            className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal"
          >
            Podívejte se, jak{' '}
            <em className="italic text-gold">vypadá váš den</em>
          </h2>
          <p className="text-charcoal/55 mt-4 max-w-xl mx-auto text-base">
            Každá šablona je živé album s ukázkovými fotkami. Klikněte a prohlédněte si to na vlastní oči.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map(({ id, name, description, href, badge }) => (
            <a
              key={id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Otevřít ukázku šablony ${name}`}
              className="group flex flex-col rounded-2xl border border-gold/15 bg-cream overflow-hidden hover:border-gold/50 hover:shadow-lg transition-all duration-300"
            >
              {/* Placeholder vizuál */}
              <div className="relative h-40 bg-champagne flex items-center justify-center overflow-hidden">
                <span className="font-serif text-4xl text-gold/30 select-none">{name}</span>
                {badge && (
                  <span className="absolute top-3 left-3 bg-gold text-cream text-[10px] font-semibold px-2.5 py-1 rounded-full tracking-wide">
                    {badge}
                  </span>
                )}
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/5 transition-colors duration-300" />
              </div>

              <div className="flex flex-col gap-2 p-5 flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg text-charcoal font-medium">{name}</h3>
                  <ExternalLink
                    className="w-4 h-4 text-charcoal/30 group-hover:text-gold transition-colors duration-200"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-charcoal/55 text-sm leading-relaxed">{description}</p>
              </div>
            </a>
          ))}
        </div>

        <p className="text-center mt-10 text-charcoal/40 text-xs">
          Ukázky jsou dostupné na{' '}
          <a
            href={ALBUM_BASE}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold underline underline-offset-4 decoration-gold/40 hover:text-gold-dark transition-colors duration-200"
          >
            album.dneszitranavzdy.cz
          </a>
        </p>
      </div>
    </section>
  );
}
