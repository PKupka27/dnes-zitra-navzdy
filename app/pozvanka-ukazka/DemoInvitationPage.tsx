import Link from 'next/link';
import { Pinyon_Script } from 'next/font/google';
import { AnimatedInvitation, type InvitationCardSource, type InvitationVariant } from './AnimatedInvitation';

const pinyon = Pinyon_Script({
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  variable: '--font-pinyon',
  display: 'swap',
});

/** Ukázka pro smyšlený pár Klára & Ondřej (stejné údaje jako /web-ukazka). */
const DEMO_CARD: InvitationCardSource = {
  kind: 'template',
  content: {
    monogram: ['K', 'O'],
    intro: ['Chceme, abyste byli u toho,', 'až si řekneme své ano.'],
    name1: 'Klára',
    name2: 'Ondřej',
    day: 'Sobota',
    date: ['18', 'září', '2027'],
    time: 've 14:00 hodin',
    place: 'Statek Pod Lipami',
    address: 'Lipová 12, Malá Lhota',
    closing: 'Uvidíme se na svatbě',
  },
};

export function DemoInvitationPage({ variant }: { variant: InvitationVariant }) {
  const wardrobe = variant === 'wardrobe';
  return (
    <main className={`pu-page ${pinyon.variable} px-3 py-6 sm:px-4 sm:py-12`}>
      <div className="mx-auto max-w-xl text-center">
        <p className="text-[11px] uppercase tracking-[0.3em] text-[#7a6e60]">Dnes. Zítra. Navždy.</p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl text-[#3a332b]">
          {wardrobe ? 'Animovaná pozvánka ve starožitné skříni' : 'Animovaná pozvánka v obálce'}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm sm:text-base text-[#5b5044]">
          {wardrobe
            ? 'Ukázka se smyšlenými údaji Kláry a Ondřeje. Klepněte na klíček nebo na úchyt a skříň se otevře.'
            : 'Ukázka se smyšlenými údaji Kláry a Ondřeje. Klepněte na pečeť a obálka se otevře. Barvu obálky si můžete přepnout pod pozvánkou.'}
        </p>
        <nav className="mt-5" aria-label="Animované pozvánky">
          <div className="pu-switch">
            <Link href="/pozvanka-ukazka" aria-current={!wardrobe ? 'page' : undefined}>Obálka</Link>
            <Link href="/pozvanka-ukazka-skrin" aria-current={wardrobe ? 'page' : undefined}>Starožitná skříň</Link>
          </div>
        </nav>
      </div>

      <div className="mx-auto mt-6 max-w-xl">
        <AnimatedInvitation key={variant} card={DEMO_CARD} rsvpHref="/web-ukazka/pozvanka" variant={variant} />
      </div>

      <nav className="mx-auto mt-10 max-w-xl text-center text-sm text-[#6b6054]" aria-label="Další ukázky">
        <a href="/web-ukazka/pozvanka" className="underline underline-offset-4">Ukázková osobní pozvánka</a>
        {' · '}
        <a href="/pozvanky-ukazka" className="underline underline-offset-4">Šablony pozvánek</a>
        {' · '}
        <a href="/web-ukazka" className="underline underline-offset-4">Ukázkový web pro hosty</a>
        {' · '}
        <a href="/digitalni-svatebni-pozvanka" className="underline underline-offset-4">Jak digitální pozvánky fungují</a>
      </nav>
    </main>
  );
}
