import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Newsletter | Dnes. Zítra. Navždy.', robots: { index: false } };

const TEXTS: Record<string, { title: string; text: string }> = {
  potvrzeno: { title: 'Odběr je potvrzen', text: 'Děkujeme! Novinky vám budeme posílat každý pátek.' },
  odhlaseno: { title: 'Odběr je zrušen', text: 'Už vám nebudeme nic posílat. Kdykoli se můžete znovu přihlásit v patičce webu.' },
  'neplatny-odkaz': { title: 'Odkaz už neplatí', text: 'Odkaz je neplatný nebo vypršel. Zkuste se prosím přihlásit znovu.' },
  chyba: { title: 'Něco se pokazilo', text: 'Zkuste to prosím později.' },
};

export default async function NewsletterPage({ searchParams }: { searchParams: Promise<{ stav?: string }> }) {
  const { stav } = await searchParams;
  const t = TEXTS[stav ?? ''] ?? TEXTS.chyba;
  return (
    <main className="min-h-screen flex items-center justify-center bg-cream px-6">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-3xl text-charcoal mb-4">{t.title}</h1>
        <p className="text-charcoal-light mb-8">{t.text}</p>
        <Link href="/" className="inline-block rounded-full bg-wine px-6 py-3 text-white font-semibold">
          Zpět na web
        </Link>
      </div>
    </main>
  );
}
