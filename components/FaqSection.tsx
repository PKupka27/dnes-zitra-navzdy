import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';
import { FAQ_ITEMS, FAQ_TEASER_COUNT } from '@/data/faq';

/** Teaser FAQ na úvodní stránce: první otázky ze sdíleného zdroje (data/faq.ts), zbytek na /faq. */
export default function FaqSection() {
  const teaser = FAQ_ITEMS.slice(0, FAQ_TEASER_COUNT);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-24 px-6 bg-cream"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-wine text-xs tracking-[0.2em] uppercase font-medium mb-3">
            Časté dotazy
          </p>
          <h2
            id="faq-heading"
            className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal"
          >
            Časté otázky o digitálním albu:{' '}
            <em className="italic text-wine">máme odpovědi</em>
          </h2>
        </div>

        <FaqAccordion items={teaser} idPrefix="faq" />

        <p className="text-center mt-10">
          <Link
            href="/faq"
            className="inline-flex border border-charcoal/25 text-charcoal text-sm px-6 py-3 rounded-sm font-medium hover:border-wine hover:text-wine transition-colors duration-300"
          >
            Všechny časté dotazy ({FAQ_ITEMS.length})
          </Link>
        </p>

        <p className="text-center mt-6 text-charcoal/45 text-sm">
          Nenašli jste odpověď?{' '}
          <a
            href="#kontakt"
            className="text-wine underline underline-offset-4 decoration-wine/40 hover:text-wine-dark transition-colors duration-200"
          >
            Napište nám
          </a>
          .
        </p>
      </div>
    </section>
  );
}
