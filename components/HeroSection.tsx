import { ArrowRight, ExternalLink, ChevronDown } from 'lucide-react';
import LogoDZN from '@/components/LogoDZN';

export default function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-20 bg-cream overflow-hidden"
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% 40%, rgba(201,166,107,0.09) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Decorative rings */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full border border-wine/10 pointer-events-none hidden sm:block"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-wine/5 pointer-events-none hidden sm:block"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Brand badge */}
        <p className="inline-block text-wine text-xs font-medium tracking-[0.25em] uppercase mb-8 border border-wine/30 px-4 py-1.5 rounded-full">
          Živá fotokniha &nbsp;·&nbsp; Digitální svatební vzpomínky
        </p>

        {/* Logo — hlavní hero vizuál */}
        <LogoDZN className="h-56 w-56 sm:h-64 sm:w-64 md:h-72 md:w-72 mx-auto mb-10" color="#690B14" />

        {/* Main heading */}
        <h1
          id="hero-heading"
          className="font-serif text-2xl md:text-3xl text-charcoal/75 mb-6 font-normal italic"
        >
          Digitální svatební album: vaše svatba v té nejkrásnější podobě.
        </h1>

        {/* Value proposition */}
        <p className="text-charcoal/60 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Pošlete nám fotky a my vytvoříme krásný{' '}
          <strong className="font-medium text-charcoal/80">interaktivní příběh</strong> vašeho
          dne. Sdílíte jedním odkazem — rodina i přátelé
          kdekoliv na světě vidí vše okamžitě.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#kontakt"
            aria-label="Nezávazná objednávka digitální svatební fotoknihy"
            className="group inline-flex items-center justify-center gap-2 bg-charcoal text-cream px-8 py-4 text-sm font-medium tracking-wide hover:bg-wine transition-all duration-300 rounded-sm shadow-md w-full sm:w-auto"
          >
            Nezávazná objednávka
            <ArrowRight
              className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
              aria-hidden="true"
            />
          </a>
          <a
            href="https://dneszitranavzdy.cz/album"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ukázka — podívej se jak vypadá živá fotokniha"
            className="inline-flex items-center justify-center gap-2 border border-charcoal/25 text-charcoal px-8 py-4 text-sm font-medium tracking-wide hover:border-wine hover:text-wine transition-all duration-300 rounded-sm w-full sm:w-auto"
          >
            Ukázka — podívej se jak to vypadá
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <p className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-6 text-sm">
          <a href="#cim-se-lisime" className="text-wine underline underline-offset-4 hover:text-wine-dark">
            Čím se naše album liší
          </a>
          <span className="hidden sm:inline text-charcoal/30" aria-hidden="true">|</span>
          <a href="#pozvanky" className="text-wine underline underline-offset-4 hover:text-wine-dark">
            Digitální svatební pozvánky
          </a>
        </p>

        {/* Micro social proof */}
        <p className="mt-5 text-charcoal/38 text-xs tracking-wide">
          Zaváděcí cena pro prvních 10 párů &nbsp;·&nbsp; Bez technických znalostí
        </p>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-charcoal/30"
        aria-hidden="true"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase">Zjistit více</span>
        <ChevronDown className="w-4 h-4 animate-bounce-y" />
      </div>
    </section>
  );
}
