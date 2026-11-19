import { Upload, Wand2, Share2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Step {
  number: string;
  Icon: LucideIcon;
  title: string;
  description: string;
  detail: string;
}

const steps: Step[] = [
  {
    number: '01',
    Icon: Upload,
    title: 'Vyberte styl a předejte fotky',
    description:
      'Zvolíte si styl a barevnou paletu. Pak si album nakonfigurujete sami v online editoru — nebo nám fotky jednoduše pošlete přes Google Drive, Úschovna.cz, případně stačí dát kontakt na fotografa a my si je vyžádáme sami.',
    detail: 'Online editor · Google Drive · Úschovna · kontakt na fotografa',
  },
  {
    number: '02',
    Icon: Wand2,
    title: 'My postavíme váš web na klíč',
    description:
      'Náš tým sestaví krásný interaktivní příběh vašeho dne — časová osa, galerie, váš příběh. Do 3 pracovních dnů od připsání platby a doručení fotek máte výsledek ke schválení.',
    detail: '≤ 3 pracovní dny od připsání platby · 1 kolo korektur zdarma',
  },
  {
    number: '03',
    Icon: Share2,
    title: 'Sdílejte s rodinou a přáteli',
    description:
      'Obdržíte unikátní odkaz. Jeden klik — a celý příběh vašeho dne se otevře komukoliv na světě. Bez instalace, bez registrace, na jakémkoliv zařízení.',
    detail: 'Jeden odkaz · Jakýkoliv kanál · Bez registrace',
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="jak-to-funguje"
      aria-labelledby="how-it-works-heading"
      className="py-24 px-6 bg-cream"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-wine text-xs tracking-[0.2em] uppercase font-medium mb-3">
            Jak to funguje
          </p>
          <h2
            id="how-it-works-heading"
            className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal"
          >
            Jak objednat digitální svatební album:{' '}
            <em className="italic text-wine">tři kroky</em>
          </h2>
          <p className="text-charcoal/55 mt-4 max-w-lg mx-auto text-base md:text-lg">
            Žádná technická znalost. Jen vaše fotky a příběh — o zbytek se postaráme my.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map(({ number, Icon, title, description, detail }, index) => (
            <article
              key={number}
              aria-labelledby={`step-${number}-title`}
              className="group flex flex-col items-start"
            >
              {/* Icon circle with step number badge */}
              <div className="relative mb-6">
                <div className="w-16 h-16 rounded-full bg-champagne border border-wine/20 group-hover:border-wine/60 transition-colors duration-300 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-wine" aria-hidden="true" />
                </div>
                <span
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-charcoal text-cream text-xs font-semibold flex items-center justify-center"
                  aria-label={`Krok číslo ${index + 1}`}
                >
                  {index + 1}
                </span>
              </div>

              {/* Step number label */}
              <span className="text-wine/50 text-xs font-medium tracking-[0.2em] uppercase mb-2">
                Krok {number}
              </span>

              <h3
                id={`step-${number}-title`}
                className="font-serif text-xl text-charcoal mb-3 font-medium"
              >
                {title}
              </h3>

              <p className="text-charcoal/60 text-sm md:text-base leading-relaxed mb-4 flex-1">
                {description}
              </p>

              <p className="text-wine text-xs font-medium tracking-wide">{detail}</p>
            </article>
          ))}
        </div>

        {/* Edit mode note */}
        <div className="mt-12 mx-auto max-w-2xl bg-champagne-light border border-wine/20 rounded-sm px-6 py-4 flex items-start gap-4">
          <span className="text-wine text-lg mt-0.5" aria-hidden="true">✦</span>
          <p className="text-charcoal/70 text-sm leading-relaxed">
            <strong className="font-medium text-charcoal">Úpravy kdykoliv.</strong>{' '}
            Po předání dostanete přístup do edit módu — texty, fotky i hudbu můžete upravit sami nebo nás požádat o změny. Album je vaše, ne naše.
          </p>
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <a
            href="#kontakt"
            aria-label="Zahájit nezávaznou objednávku digitální fotoknihy"
            className="group inline-flex items-center gap-2 bg-charcoal text-cream px-8 py-4 text-sm font-medium tracking-wide hover:bg-wine transition-all duration-300 rounded-sm shadow-md"
          >
            Nezávazná objednávka
          </a>
        </div>
      </div>
    </section>
  );
}
