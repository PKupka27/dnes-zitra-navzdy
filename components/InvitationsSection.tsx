import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarCheck, LayoutDashboard, MapPin, Palette } from 'lucide-react';
import InvitationPrice from '@/components/InvitationPrice';
import { INVITATIONS, isInvitationsLaunch } from '@/data/pricing';

const items = [
  {
    Icon: Palette,
    title: 'Pozvánka pro každého hosta',
    text: 'Vyberete si z 12 šablon a každému hostovi napíšete vlastní oslovení, třeba „Honza s rodinou“. Každý dostane svůj odkaz.',
  },
  {
    Icon: CalendarCheck,
    title: 'Potvrzení účasti online',
    text: 'Host jedním klepnutím odpoví, jestli přijde, přidá počet osob a může připsat vzkaz.',
  },
  {
    Icon: LayoutDashboard,
    title: 'Vlastní správa pozvánek',
    text: 'Ve správě upravujete pozvánky a seznam hostů a vidíte, kdo už odpověděl a kolik hostů přijde.',
  },
  {
    Icon: MapPin,
    title: 'Web s informacemi pro hosty',
    text: 'V ceně je web s programem, mapou, ubytováním a dopravou. Pokud si objednáte i album, bude po svatbě na stejné adrese.',
  },
];

export default function InvitationsSection() {
  return (
    <section
      id="pozvanky"
      aria-labelledby="invitations-heading"
      className="scroll-mt-20 py-20 px-6 bg-cream-light border-b border-wine/10"
    >
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div>
          <p className="text-wine text-xs tracking-[0.2em] uppercase font-medium mb-3">
            Digitální svatební pozvánky
          </p>
          <h2
            id="invitations-heading"
            className="font-serif text-3xl md:text-4xl xl:text-5xl text-charcoal"
          >
            Digitální pozvánky{' '}
            <em className="italic text-wine">pro každého hosta</em>
          </h2>
          <p className="text-charcoal/70 mt-4 text-base leading-relaxed">
            Pozvánky rozešlete přes WhatsApp, Messenger nebo SMS. Host ji otevře v mobilu bez
            instalace a rovnou vám potvrdí účast.
          </p>
        </div>

        <figure className="lg:col-start-2 lg:row-start-1 lg:row-span-2">
          <Link
            href="/pozvanka-ukazka"
            className="group block overflow-hidden rounded-2xl border border-wine/10 bg-[#e8e4d6] shadow-md hover:shadow-xl transition-shadow duration-300"
          >
            <Image
              src="/pozvanka-obalka-nahled-v2.webp"
              alt="Ukázka pozvánky Kláry a Ondřeje: šalvějově zelená obálka s pečetí a otevřená pozvánka"
              width={1000}
              height={800}
              sizes="(min-width: 1152px) 540px, (min-width: 1024px) 50vw, 100vw"
              className="w-full h-auto block"
            />
          </Link>
          <figcaption className="mt-3 text-center text-sm text-charcoal/65">
            Ukázka animované pozvánky: host klepne na pečeť a obálka se otevře.
          </figcaption>
        </figure>

        <div className="lg:col-start-1 lg:row-start-2">
          <ul className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-5" role="list">
            {items.map(({ Icon, title, text }) => (
              <li key={title}>
                <h3 className="flex items-center gap-2 font-serif text-lg text-charcoal">
                  <Icon className="w-4 h-4 text-wine flex-shrink-0" aria-hidden="true" />
                  {title}
                </h3>
                <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2 rounded-2xl border border-wine/15 bg-cream p-6 md:p-8 flex flex-col items-center text-center gap-5">
          <InvitationPrice initialLaunch={isInvitationsLaunch()} />
          <div className="w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap sm:justify-center items-stretch sm:items-center gap-3">
            <Link
              href="/pozvanka-ukazka"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-wine px-5 py-3.5 text-sm font-medium text-white hover:bg-wine-dark transition-colors"
            >
              Otevřít pozvánku v obálce
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href="/pozvanky-ukazka"
              className="inline-flex items-center justify-center rounded-sm border border-wine/30 px-5 py-3.5 text-sm font-medium text-wine hover:bg-white transition-colors"
            >
              Všechny šablony pozvánek
            </a>
            <Link
              href="/digitalni-svatebni-pozvanka"
              className="inline-flex items-center justify-center px-3 py-3.5 text-sm font-medium text-wine underline underline-offset-4 hover:text-wine-dark"
            >
              Jak pozvánky fungují
            </Link>
          </div>
        </div>
        <p className="lg:col-span-2 -mt-4 text-center text-sm text-charcoal/70">
          Chcete pozvánky pro svou svatbu?{' '}
          <a
            href={'/?balicek=' + INVITATIONS.id + '#kontakt'}
            className="text-wine underline underline-offset-4 hover:text-wine-dark"
          >
            Napište nám nezávaznou objednávku
          </a>
          {' · '}
          <Link href="/navod" className="text-wine underline underline-offset-4 hover:text-wine-dark">
            Návod ke správě
          </Link>
        </p>
      </div>
    </section>
  );
}
