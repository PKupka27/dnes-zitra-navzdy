import type { Metadata } from 'next';
import { Pinyon_Script } from 'next/font/google';
import { AnimatedInvitation, type InvitationCardSource } from './AnimatedInvitation';

const pinyon = Pinyon_Script({
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  variable: '--font-pinyon',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Ukázka animované svatební pozvánky v obálce | Dnes. Zítra. Navždy.',
  description:
    'Ukázka digitální svatební pozvánky v obálce s pečetí. Klepněte na pečeť, obálka se otevře a ukáže pozvánku smyšleného páru Kláry a Ondřeje.',
  robots: { index: false, follow: true },
};

/** Ukázka pro smyšlený pár Klára & Ondřej (stejné údaje jako /web-ukazka). */
const DEMO_CARD: InvitationCardSource = {
  kind: 'template',
  content: {
    monogram: ['K', 'O'],
    intro: ['S radostí vás zveme', 'na naši svatbu'],
    name1: 'Klára',
    name2: 'Ondřej',
    day: 'Sobota',
    date: ['18', 'září', '2027'],
    time: 've 14:00 hodin',
    place: 'Statek Pod Lipami',
    address: 'Lipová 12, Malá Lhota',
    closing: 'Těšíme se na vás',
  },
};

export default function PozvankaUkazkaPage() {
  return (
    <main className={`pu-page ${pinyon.variable} px-4 py-8 sm:py-12`}>
      <div className="mx-auto max-w-xl text-center">
        <p className="text-[11px] uppercase tracking-[0.3em] text-[#7a6e60]">Dnes. Zítra. Navždy.</p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl text-[#3a332b]">Animovaná pozvánka v obálce</h1>
        <p className="mx-auto mt-3 max-w-md text-sm sm:text-base text-[#5b5044]">
          Ukázka se smyšlenými údaji Kláry a Ondřeje. Klepněte na pečeť a obálka se otevře.
          Barvu obálky si můžete přepnout pod pozvánkou.
        </p>
      </div>

      <div className="mx-auto mt-6 max-w-xl">
        <AnimatedInvitation card={DEMO_CARD} rsvpHref="/web-ukazka/pozvanka" />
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
