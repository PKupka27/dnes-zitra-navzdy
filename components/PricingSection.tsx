import { Check, Clock } from 'lucide-react';

interface Plan {
  id: string;
  name: string;
  price: string;
  pricePrefix?: string;
  originalPrice?: string;
  currency: string;
  badge: string;
  badgeClassName: string;
  description: string;
  features: string[];
  cta: string;
  ctaHref: string;
  ctaClassName: string;
  highlighted: boolean;
  disabled: boolean;
  spotsLeft?: number;
}

const plans: Plan[] = [
  {
    id: 'samoobsluha',
    name: 'Samoobsluha',
    price: '990',
    currency: 'Kč',
    badge: 'Udělejte si sami',
    badgeClassName: 'bg-charcoal/10 text-charcoal/60',
    description: 'Vytvořte si digitální fotoknihu sami v intuitivním online editoru — ve svém tempu.',
    features: [
      'Intuitivní drag & drop editor',
      'Hosting na 1 rok',
      'Libovolný počet fotek',
      'Výběr z připravených šablon',
      'Sdílení přes odkaz',
    ],
    cta: 'Mám zájem',
    ctaHref: '#kontakt',
    ctaClassName:
      'border border-charcoal/25 text-charcoal hover:border-gold hover:text-gold transition-colors duration-300',
    highlighted: false,
    disabled: false,
  },
  {
    id: 'na-klic',
    name: 'Na klíč',
    price: '1 990',
    originalPrice: '3 490',
    currency: 'Kč',
    badge: 'Nejoblíbenější · Akce pro prvních 10 párů',
    badgeClassName: 'bg-gold text-cream',
    description:
      'Pošlete fotky, my uděláme vše za vás. Hotovo do 3 dnů. Žádné technické znalosti.',
    features: [
      'Hosting na 2 roky',
      '40–50 fotek ve výběru',
      'Hudební podkres (připravujeme)',
      'Interaktivní časová osa',
      'Profesionální sestavení do 3 dnů',
      '1 kolo korektur zdarma',
      'Sdílení přes WhatsApp / email',
      'Bez technických znalostí',
    ],
    cta: 'Chci svatbu na klíč',
    ctaHref: '#kontakt',
    ctaClassName: 'bg-charcoal text-cream hover:bg-gold transition-colors duration-300',
    highlighted: true,
    disabled: false,
    spotsLeft: 7,
  },
  {
    id: 'individualni',
    name: 'Individuální',
    price: '7 990',
    pricePrefix: 'Od',
    currency: 'Kč',
    badge: 'Prémiové řešení',
    badgeClassName: 'border border-charcoal/15 text-charcoal/60',
    description: 'Unikátní design přesně podle vaší vize. Vlastní doména, vlastní příběh.',
    features: [
      'Vlastní doména (váš-den.cz)',
      'Individuální design na míru',
      'Hosting na 3 roky',
      'Neomezený počet fotek',
      'Video a příběhové sekce',
      'Prioritní podpora',
      'Dedikovaný projektový manažer',
    ],
    cta: 'Nezávazná poptávka',
    ctaHref: '#kontakt',
    ctaClassName:
      'border border-charcoal/25 text-charcoal hover:border-gold hover:text-gold transition-colors duration-300',
    highlighted: false,
    disabled: false,
  },
];

export default function PricingSection() {
  return (
    <section
      id="cenik"
      aria-labelledby="pricing-heading"
      className="py-24 px-6 bg-champagne-light"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold text-xs tracking-[0.2em] uppercase font-medium mb-3">
            Ceník
          </p>
          <h2
            id="pricing-heading"
            className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal"
          >
            Transparentní{' '}
            <em className="italic text-gold">ceny</em>
          </h2>
          <p className="text-charcoal/55 mt-4 max-w-xl mx-auto text-base">
            Žádné skryté poplatky. Cena zahrnuje sestavení, hosting i sdílení.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {plans.map((plan) => (
            <article
              key={plan.id}
              aria-labelledby={`plan-${plan.id}-name`}
              className={[
                'relative flex flex-col rounded-2xl p-8 transition-shadow duration-300',
                plan.highlighted
                  ? 'bg-cream shadow-xl ring-2 ring-gold/35 md:-translate-y-2'
                  : 'bg-cream/70 shadow-sm hover:shadow-md',
                plan.disabled ? 'opacity-65' : '',
              ].join(' ')}
            >
              {/* Badge */}
              <span
                className={`inline-block self-start text-xs font-medium px-3 py-1 rounded-full mb-5 ${plan.badgeClassName}`}
              >
                {plan.badge}
              </span>

              {/* Plan name */}
              <h3
                id={`plan-${plan.id}-name`}
                className="font-serif text-2xl text-charcoal mb-2"
              >
                {plan.name}
              </h3>

              {/* Price */}
              <div className="flex items-end gap-2 mb-1">
                {plan.pricePrefix && (
                  <span className="text-charcoal/45 text-sm mb-1">{plan.pricePrefix}</span>
                )}
                {plan.originalPrice && (
                  <span className="text-charcoal/35 text-sm line-through mb-1">
                    {plan.originalPrice} Kč
                  </span>
                )}
                <span className="font-serif text-4xl font-semibold text-charcoal leading-none">
                  {plan.price}
                </span>
                <span className="text-charcoal/55 text-sm mb-1">{plan.currency}</span>
              </div>

              {plan.highlighted && (
                <p className="text-gold text-xs font-medium mb-4">Ušetříte 1 500 Kč</p>
              )}

              <p className="text-charcoal/55 text-sm mb-6 leading-relaxed">{plan.description}</p>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-1" role="list">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-charcoal/70">
                    <Check
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                        plan.highlighted ? 'text-gold' : 'text-charcoal/35'
                      }`}
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={plan.disabled ? undefined : plan.ctaHref}
                aria-label={`${plan.cta} — plán ${plan.name}, cena ${plan.price} Kč`}
                aria-disabled={plan.disabled}
                className={`block text-center py-3.5 px-6 text-sm font-medium rounded-sm ${plan.ctaClassName}`}
              >
                {plan.cta}
              </a>

              {/* Scarcity indicator */}
              {plan.spotsLeft !== undefined && (
                <p className="flex items-center justify-center gap-1 text-center text-xs text-charcoal/38 mt-3">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  Zbývá {plan.spotsLeft} z 10 míst za zaváděcí cenu
                </p>
              )}
            </article>
          ))}
        </div>

        <p className="text-center text-charcoal/38 text-xs mt-10 max-w-lg mx-auto">
          * Ceny jsou uvedeny bez DPH. Platba převodem nebo kartou. Zaváděcí cena platí do
          naplnění kapacity prvních 10 párů.
        </p>
      </div>
    </section>
  );
}
