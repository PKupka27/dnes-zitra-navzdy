import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { CalendarCheck, Link2, MapPin, Palette, Smartphone, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import SiteHeader from '@/components/SiteHeader';
import { SITE_URL, breadcrumbJsonLd, pageMetadata } from '@/lib/seo';
import type { Crumb } from '@/lib/seo';

const PATH = '/digitalni-svatebni-pozvanka';
const DEMO_URL = `${SITE_URL}/pozvanky-ukazka`;
const PRICE = '490 Kč';
/** Zaváděcí cena 490 Kč do 31. 3. 2027, potom 690 Kč (data/pricing.ts INVITATIONS). */
const PRICE_NOTE = 'zaváděcí cena do 31. 3. 2027, běžně 690 Kč';

export const metadata: Metadata = pageMetadata({
  title: 'Digitální svatební pozvánka s potvrzením účasti',
  description:
    'Online svatební oznámení a pozvánka pro každého hosta zvlášť: oslovení „Honza s rodinou“ nebo „Kuba +1“, potvrzení účasti jedním klepnutím a web s programem, ubytováním a mapou. 12 šablon, od 490 Kč jednorázově.',
  path: PATH,
});

const crumbs: Crumb[] = [
  { name: 'Domů', path: '/' },
  { name: 'Digitální svatební pozvánka', path: PATH },
];

const features: { Icon: LucideIcon; title: string; text: string }[] = [
  {
    Icon: Users,
    title: 'Každý host má svou pozvánku',
    text: 'Napíšete oslovení, třeba „Honza s rodinou“ nebo „Kuba +1“, a kolik lidí může přijít. Každá pozvánka má vlastní odkaz.',
  },
  {
    Icon: CalendarCheck,
    title: 'Potvrzení účasti jedním klepnutím',
    text: 'Host odpoví „přijdu / nepřijdu“, vybere počet osob a může připsat vzkaz. Vy hned vidíte, kolik vás bude.',
  },
  {
    Icon: MapPin,
    title: 'Web s informacemi pro hosty',
    text: 'Program s časy a místy, odkazy na mapu, ubytování, doprava, parkování a dress code. Všechno na jednom místě a kdykoli to upravíte.',
  },
  {
    Icon: Palette,
    title: '12 šablon',
    text: 'Od světlé a jemné přes tmavou se zlatou až po čistou typografii. Každému hostovi můžete dát i jinou.',
  },
  {
    Icon: Smartphone,
    title: 'Dělané pro mobil',
    text: 'Pozvánky se většinou posílají přes WhatsApp, Messenger nebo SMS. Na telefonu vypadají dobře a nic se nemusí instalovat.',
  },
  {
    Icon: Link2,
    title: 'Po svatbě album na stejné adrese',
    text: 'Když si k webu objednáte digitální fotoknihu, hosté po svatbě najdou fotky na stejném odkazu, který už znají.',
  },
];

const steps = [
  'Objednáte, zaplatíte fakturu převodem a po připsání platby dostanete odkaz do správy a PIN.',
  'Vyplníte program, místa a praktické informace a vyberete vzhled pozvánky.',
  'Zadáte hosty: oslovení, počet osob, případně e-mail. Každý dostane vlastní odkaz.',
  'Odkazy rozešlete zprávou. Odpovědi uvidíte ve správě a můžete si je stáhnout do Excelu.',
];

const faq = [
  {
    q: 'Co je digitální svatební pozvánka?',
    a: 'Je to pozvánka na svatbu jako webová stránka. Host ji otevře z odkazu v telefonu, uvidí oslovení, datum a místo a rovnou potvrdí, jestli přijde a s kolika lidmi.',
  },
  {
    q: 'Jaký je rozdíl mezi online svatebním oznámením a pozvánkou?',
    a: 'Oznámení dává vědět, že se berete. Pozvánka zve na obřad nebo hostinu a čeká odpověď. U nás obojí řešíte stejně: každý host dostane svou stránku, a kde chcete odpověď, zapnete potvrzení účasti.',
  },
  {
    q: 'Kolik digitální svatební pozvánka stojí?',
    a: `Pozvánky jsou součástí svatebního webu před svatbou, který stojí ${PRICE} jednorázově (${PRICE_NOTE}). S albem v balíčku BASIC + pozvánky za 1 890 Kč nebo STANDARD + pozvánky za 2 790 Kč, u alba PREMIUM jsou pozvánky v ceně. Počet hostů ani pozvánek neomezujeme (do 400 pozvánek na svatbu).`,
  },
  {
    q: 'Jak napíšu, komu je pozvánka určená?',
    a: 'U každé pozvánky vyplníte oslovení vlastními slovy, například „Honza s rodinou“, „Babička Věra“ nebo „Kuba +1“, a nastavíte, kolik lidí může nejvýš přijít. Host pak nemůže potvrdit víc míst.',
  },
  {
    q: 'Uvidí hosté, kdo další je pozvaný?',
    a: 'Ne. Každý vidí jen svou pozvánku a svou odpověď. Seznam hostů a odpovědi vidíte jen vy ve správě chráněné PINem.',
  },
  {
    q: 'Můžu pozvánky poslat přes WhatsApp nebo SMS?',
    a: 'Ano, to je nejčastější způsob. Ve správě je u každé pozvánky tlačítko pro zkopírování odkazu nebo celé zprávy a na mobilu ji pošlete rovnou do aplikace.',
  },
  {
    q: 'Co se stane s pozvánkou po svatbě?',
    a: 'Potvrzování účasti se po svatbě zavře. Pokud máte i digitální fotoknihu, odkaz na webu vede na album s fotkami. Údaje hostů z pozvánek a odpovědí (jména, e-maily, jídlo a strava) mažeme 30 dní po svatbě, fotky v albu tím nejsou dotčené.',
  },
];

export default function DigitalniPozvankaPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}${PATH}#webpage`,
        url: `${SITE_URL}${PATH}`,
        name: 'Digitální svatební pozvánka s potvrzením účasti',
        inLanguage: 'cs',
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      {
        '@type': 'Product',
        name: 'Svatební web před svatbou s digitálními pozvánkami',
        description: 'Personalizované online svatební pozvánky s potvrzením účasti a web s programem a informacemi pro hosty.',
        brand: { '@type': 'Brand', name: 'Dnes. Zítra. Navždy.' },
        offers: { '@type': 'Offer', price: '490', priceCurrency: 'CZK', priceValidUntil: '2027-03-31', url: `${SITE_URL}${PATH}`, availability: 'https://schema.org/InStock' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      breadcrumbJsonLd(crumbs),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteHeader />
      <main id="main-content" role="main" className="bg-cream pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs crumbs={crumbs} />

          <div className="text-center mb-14">
            <p className="text-wine text-xs tracking-[0.2em] uppercase font-medium mb-3">Online svatební oznámení a pozvánky</p>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal">
              Digitální svatební pozvánka{' '}
              <em className="italic text-wine">pro každého hosta zvlášť</em>
            </h1>
            <p className="text-charcoal/60 mt-5 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
              Každý host dostane vlastní odkaz s oslovením, které napíšete, třeba „Honza s rodinou“ nebo „Kuba +1“.
              Na pozvánce potvrdí účast a počet lidí a najde odkaz na web s programem, mapou, ubytováním a dress codem.
              Celé to stojí {PRICE} jednorázově ({PRICE_NOTE}).
            </p>
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3 justify-center">
              <Link href="/pozvanka-ukazka" className="rounded-full bg-wine px-7 py-3 text-sm font-medium text-white hover:bg-wine-dark transition-colors">
                Pozvánka v obálce s pečetí
              </Link>
              <Link href="/pozvanka-ukazka-skrin" className="rounded-full border border-wine/30 px-7 py-3 text-sm font-medium text-wine hover:bg-white transition-colors">
                Pozvánka ve starožitné skříni
              </Link>
              <a href={DEMO_URL} className="rounded-full border border-wine/30 px-7 py-3 text-sm font-medium text-wine hover:bg-white transition-colors">
                Prohlédnout šablony pozvánek
              </a>
              <a href={`${SITE_URL}/web-ukazka/pozvanka`} className="rounded-full border border-wine/30 px-7 py-3 text-sm font-medium text-wine hover:bg-white transition-colors">
                Vyzkoušet ukázkovou pozvánku
              </a>
              <a href={`${SITE_URL}/web-ukazka`} className="rounded-full border border-wine/30 px-7 py-3 text-sm font-medium text-wine hover:bg-white transition-colors">
                Ukázkový web pro hosty
              </a>
              <Link href="/#kontakt" className="rounded-full border border-wine/30 px-7 py-3 text-sm font-medium text-wine hover:bg-white transition-colors">
                Chci pozvánky
              </Link>
            </div>
          </div>

          <section id="ukazky-pozvanek" aria-labelledby="ukazky-pozvanek-heading" className="mb-16">
            <h2 id="ukazky-pozvanek-heading" className="font-serif text-2xl md:text-3xl text-charcoal text-center mb-8">Ukázky pozvánek</h2>
            <ul className="grid md:grid-cols-2 gap-6" role="list">
              <li>
                <Link href="/pozvanka-ukazka" className="group flex h-full flex-col overflow-hidden rounded-2xl border border-wine/10 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <Image
                    src="/pozvanka-obalka-nahled-v2.webp"
                    alt="Šalvějově zelená obálka s pečetí a otevřená pozvánka Kláry a Ondřeje"
                    width={1000}
                    height={800}
                    sizes="(min-width: 768px) 520px, 100vw"
                    className="h-72 sm:h-80 w-full bg-[#e8e4d6] object-contain"
                    priority
                  />
                  <div className="p-5">
                    <h3 className="font-serif text-xl text-charcoal">Pozvánka v obálce s pečetí</h3>
                    <p className="mt-1 text-sm text-charcoal/65">Klepněte na pečeť a obálka se otevře. Barvu obálky si můžete přepnout.</p>
                    <span className="mt-3 inline-block text-sm text-wine group-hover:underline">Otevřít ukázku →</span>
                  </div>
                </Link>
              </li>
              <li>
                <Link href="/pozvanka-ukazka-skrin" className="group flex h-full flex-col overflow-hidden rounded-2xl border border-wine/10 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <Image
                    src="/pozvanka-skrin-nahled.webp"
                    alt="Starožitná dřevěná skříň zavřená a otevřená s pozvánkou Kláry a Ondřeje"
                    width={1000}
                    height={800}
                    sizes="(min-width: 768px) 520px, 100vw"
                    className="h-72 sm:h-80 w-full bg-[#e8e4d6] object-contain"
                    priority
                  />
                  <div className="p-5">
                    <h3 className="font-serif text-xl text-charcoal">Pozvánka ve starožitné skříni</h3>
                    <p className="mt-1 text-sm text-charcoal/65">Klepněte na klíček a dvířka dřevěné skříně se otevřou.</p>
                    <span className="mt-3 inline-block text-sm text-wine group-hover:underline">Otevřít ukázku →</span>
                  </div>
                </Link>
              </li>
              <li>
                <a href={`${SITE_URL}/web-ukazka/pozvanka`} className="group flex h-full min-h-32 flex-col justify-center rounded-2xl border border-wine/10 bg-white/70 p-6 hover:shadow-md transition-shadow">
                  <h3 className="font-serif text-xl text-charcoal">Osobní pozvánka s odpovědí</h3>
                  <p className="mt-1 text-sm text-charcoal/65">Vyzkoušejte si, jak host potvrdí účast a vybere jídlo.</p>
                  <span className="mt-3 inline-block text-sm text-wine group-hover:underline">Vyzkoušet pozvánku →</span>
                </a>
              </li>
              <li>
                <a href={DEMO_URL} className="group flex h-full min-h-32 flex-col justify-center rounded-2xl border border-wine/10 bg-white/70 p-6 hover:shadow-md transition-shadow">
                  <h3 className="font-serif text-xl text-charcoal">Šablony pozvánek</h3>
                  <p className="mt-1 text-sm text-charcoal/65">Prohlédněte si 12 vzhledů pozvánky, světlých i tmavých.</p>
                  <span className="mt-3 inline-block text-sm text-wine group-hover:underline">Zobrazit šablony →</span>
                </a>
              </li>
            </ul>
          </section>

          <ul className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mb-16" role="list">
            {features.map(({ Icon, title, text }) => (
              <li key={title} className="rounded-2xl border border-wine/10 bg-champagne-light/60 p-7">
                <Icon className="w-6 h-6 text-wine mb-4" aria-hidden="true" />
                <h2 className="font-serif text-xl text-charcoal mb-2">{title}</h2>
                <p className="text-charcoal/65 text-sm leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>

          <section aria-labelledby="jak-heading" className="mb-16">
            <h2 id="jak-heading" className="font-serif text-2xl md:text-3xl text-charcoal text-center mb-8">Jak to funguje</h2>
            <ol className="space-y-4 max-w-2xl mx-auto">
              {steps.map((s, i) => (
                <li key={i} className="flex gap-4 rounded-2xl bg-white/70 p-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-wine text-sm text-white">{i + 1}</span>
                  <p className="text-charcoal/75 leading-relaxed">{s}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-center text-sm text-charcoal/60">
              Podrobný postup s názvy tlačítek najdete v <Link href="/navod" className="text-wine underline underline-offset-4">návodu ke správě</Link>.
            </p>
          </section>

          <section aria-labelledby="faq-heading" className="mb-16">
            <h2 id="faq-heading" className="font-serif text-2xl md:text-3xl text-charcoal text-center mb-8">Časté otázky</h2>
            <div className="space-y-3 max-w-2xl mx-auto">
              {faq.map((f) => (
                <details key={f.q} className="group rounded-2xl bg-white/70 p-5">
                  <summary className="cursor-pointer list-none font-medium text-charcoal">{f.q}</summary>
                  <p className="mt-3 text-charcoal/70 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-champagne-light p-8 md:p-10 text-center">
            <h2 className="font-serif text-2xl md:text-3xl text-charcoal mb-3">A po svatbě fotky na stejném odkazu</h2>
            <p className="text-charcoal/60 max-w-xl mx-auto mb-6 leading-relaxed">
              K webu si můžete objednat <Link href="/cenik" className="text-wine underline underline-offset-4">digitální fotoknihu</Link>.
              Hosté pak po svatbě najdou fotky a vzkazy tam, kde předtím potvrzovali účast.
            </p>
            <Link href="/#kontakt" className="inline-block rounded-full bg-wine px-7 py-3 text-sm font-medium text-white hover:bg-wine-dark transition-colors">
              Napsat nám
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
