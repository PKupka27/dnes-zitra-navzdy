import { X, Check } from 'lucide-react';

const problems = [
  'Leží na poličce — vidíte ji jen doma',
  'Poškodí se vodou, teplem nebo prostě časem',
  'Těžká na přenášení, sdílení je nemožné',
  'Rodina v zahraničí ji nikdy neuvidí',
  'Žádný zvuk, žádný pohyb — jen statické stránky',
  'Tisk zabere týdny, korekce jsou drahé',
];

const solutions = [
  'Zaváděcí cena 1 990 Kč, hosting 2 roky v ceně',
  'Uloženo bezpečně v cloudu — trvá navždy',
  'Sdílíte jedním odkazem — WhatsApp, Messenger, email nebo cokoliv',
  'Okamžitý přístup pro rodinu po celém světě',
  'Hudební podkres, časová osa, interaktivní galerie',
  'Hotovo do 3 pracovních dnů, korektura zdarma',
];

export default function ProblemSolutionSection() {
  return (
    <section
      id="proc-digitalni"
      aria-labelledby="problem-solution-heading"
      className="py-24 px-6 bg-champagne-light"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-wine text-xs tracking-[0.2em] uppercase font-medium mb-3">
            Proč digitální?
          </p>
          <h2
            id="problem-solution-heading"
            className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal text-balance"
          >
            Tištěná kniha vs.{' '}
            <em className="italic text-wine">Živá fotokniha</em>
          </h2>
          <p className="text-charcoal/55 mt-4 max-w-xl mx-auto text-base">
            Tištěné fotoknihy byly skvělé. Digitální jsou navždy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 overflow-hidden rounded-2xl shadow-sm border border-wine/10">
          {/* ─── Problems column ──────────────────────────────────────── */}
          <div className="bg-cream p-8 md:p-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-9 h-9 rounded-full bg-charcoal/8 flex items-center justify-center flex-shrink-0">
                <X className="w-4 h-4 text-charcoal/40" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-lg font-medium text-charcoal/55">
                Tištěná fotokniha
              </h3>
            </div>
            <ul className="space-y-4" role="list">
              {problems.map((problem, i) => (
                <li key={i} className="flex items-start gap-3">
                  <X
                    className="w-4 h-4 text-charcoal/25 mt-0.5 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-sm md:text-base text-charcoal/55 leading-relaxed">
                    {problem}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* ─── Solutions column ─────────────────────────────────────── */}
          <div className="bg-champagne-light p-8 md:p-12 border-t md:border-t-0 md:border-l border-wine/10">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-9 h-9 rounded-full bg-wine/15 flex items-center justify-center flex-shrink-0">
                <Check className="w-4 h-4 text-wine-dark" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-lg font-medium text-charcoal">
                Živá fotokniha
              </h3>
            </div>
            <ul className="space-y-4" role="list">
              {solutions.map((solution, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check
                    className="w-4 h-4 text-wine mt-0.5 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-sm md:text-base text-charcoal/80 leading-relaxed">
                    {solution}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center mt-12">
          <a
            href="#kontakt"
            aria-label="Objednat digitální fotoknihu na klíč"
            className="inline-flex items-center gap-1 text-wine text-sm font-medium hover:text-wine-dark transition-colors duration-200 underline underline-offset-4 decoration-wine/40"
          >
            Chci digitální fotoknihu →
          </a>
        </div>
      </div>
    </section>
  );
}
