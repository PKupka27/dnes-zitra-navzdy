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
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full border border-gold/10 pointer-events-none hidden sm:block"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-gold/5 pointer-events-none hidden sm:block"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Logo */}
        <LogoDZN className="h-36 w-36 mx-auto mb-6" color="#7B1535" />

        {/* Brand badge */}
        <p className="inline-block text-gold text-xs font-medium tracking-[0.25em] uppercase mb-8 border border-gold/30 px-4 py-1.5 rounded-full">
          Živá fotokniha &nbsp;·&nbsp; Digitální svatební vzpomínky
        </p>

        {/* Main heading */}
        <h1
          id="hero-heading"
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-charcoal leading-[1.05] tracking-tight mb-5"
        >
          Dnes. Zítra.
          <br />
          <em className="text-gold not-italic font-semibold">Navždy.</em>
        </h1>

        {/* Sub-heading — also an H2 for semantic hierarchy */}
        <h2 className="font-serif text-xl md:text-2xl text-charcoal/65 mb-6 font-normal italic">
          Vaše svatba v té nejkrásnější digitální podobě.
        </h2>

        {/* Value proposition */}
        <p className="text-charcoal/60 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Pošlete nám fotky a my vytvoříme krásný{' '}
          <strong className="font-medium text-charcoal/80">interaktivní příběh</strong> vašeho
          dne. Sdílíte jedním odkazem přes WhatsApp — rodina i přátelé
          kdekoliv na světě vidí vše okamžitě.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#kontakt"
            aria-label="Nezávazná objednávka digitální svatební fotoknihy"
            className="group inline-flex items-center justify-center gap-2 bg-charcoal text-cream px-8 py-4 text-sm font-medium tracking-wide hover:bg-gold transition-all duration-300 rounded-sm shadow-md w-full sm:w-auto"
          >
            Nezávazná objednávka
            <ArrowRight
              className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
              aria-hidden="true"
            />
          </a>
          <a
            href="https://album.dneszitranavzdy.cz/album"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ukázka — podívej se jak vypadá živá fotokniha"
            className="inline-flex items-center justify-center gap-2 border border-charcoal/25 text-charcoal px-8 py-4 text-sm font-medium tracking-wide hover:border-gold hover:text-gold transition-all duration-300 rounded-sm w-full sm:w-auto"
          >
            Ukázka — podívej se jak to vypadá
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Micro social proof */}
        <p className="mt-10 text-charcoal/38 text-xs tracking-wide">
          Zaváděcí cena pro prvních 10 párů &nbsp;·&nbsp; Hosting na 2 roky v ceně &nbsp;·&nbsp;
          Bez technických znalostí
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
