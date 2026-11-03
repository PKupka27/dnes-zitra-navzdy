import { CROSS_SELL_DISCOUNT_PERCENT, INVITATIONS, PRICING_BUNDLES, formatPrice } from '@/data/pricing';

/** Balíčky album + digitální pozvánky (web před svatbou, po svatbě album na stejné adrese). */
export default function BundleOffer({ headingLevel = 'h3' }: { headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel;
  return (
    <section aria-labelledby="bundles-heading" className="mt-16 max-w-3xl mx-auto">
      <H id="bundles-heading" className="font-serif text-2xl text-charcoal text-center mb-3">
        Album + digitální pozvánky
      </H>
      <p className="text-center text-charcoal/60 text-sm mb-6 max-w-xl mx-auto">
        Před svatbou web s pozvánkami a potvrzením účasti, po svatbě na stejné adrese digitální album.
        Samotné pozvánky stojí {formatPrice(INVITATIONS.regularPrice)}, do {INVITATIONS.launchUntilText} zaváděcí
        cena {formatPrice(INVITATIONS.launchPrice)}.
      </p>
      <ul className="grid gap-4 sm:grid-cols-3">
        {PRICING_BUNDLES.map((b) => (
          <li key={b.id} className="rounded-2xl border border-wine/15 bg-cream/60 p-5 text-center">
            <p className="font-serif text-lg text-charcoal">{b.name}</p>
            <p className="text-charcoal font-medium mt-1">{formatPrice(b.price)}</p>
            {b.note && <p className="text-xs text-charcoal/55 mt-1">{b.note}</p>}
            <a
              href={`/?balicek=${b.id}#kontakt`}
              className="inline-block mt-3 text-wine underline underline-offset-2 hover:text-wine/70 transition-colors text-sm"
            >
              Objednat
            </a>
          </li>
        ))}
      </ul>
      <p className="text-center text-charcoal/45 text-xs mt-4 max-w-xl mx-auto">
        Máte u nás jen web s pozvánkami? Od 7 dní před svatbou do 14 dní po ní dostanete na album slevu{' '}
        {CROSS_SELL_DISCOUNT_PERCENT} %.
      </p>
    </section>
  );
}
