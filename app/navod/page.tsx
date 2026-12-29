import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import SiteHeader from '@/components/SiteHeader';
import { PRICING_PLANS } from '@/data/pricing';
import { SITE_URL, breadcrumbJsonLd, pageMetadata } from '@/lib/seo';
import type { Crumb } from '@/lib/seo';

const PATH = '/navod';
/** Ukázky běží v aplikaci alba (přes fallback rewrite na album.dneszitranavzdy.cz), smyšlená data, nic se neukládá. */
const DEMO_SITE_URL = `${SITE_URL}/web-ukazka`;
const DEMO_INVITATION_URL = `${SITE_URL}/web-ukazka/pozvanka`;
const TEMPLATES_URL = `${SITE_URL}/pozvanky-ukazka`;

export const metadata: Metadata = pageMetadata({
  title: 'Návod: jak spravovat album, web pro hosty a pozvánky',
  description:
    'Krok za krokem: přihlášení PINem do správy, nahrání fotek do alba, zveřejnění alba, vyplnění webu pro hosty, rozeslání osobních pozvánek a sledování odpovědí.',
  path: PATH,
});

const crumbs: Crumb[] = [
  { name: 'Domů', path: '/' },
  { name: 'Návod', path: PATH },
];

const [basic, standard, premium] = PRICING_PLANS;

type Section = { id: string; title: string; intro?: string; steps: React.ReactNode[] };

/** Popisky tlačítek a záložek odpovídají aplikaci (wedding-project /[slug]/sprava). */
const sections: Section[] = [
  {
    id: 'prihlaseni',
    title: '1. Přihlášení do správy',
    steps: [
      <>Po připsání platby vám založíme album a přijde e-mail s odkazem na album, odkazem na <strong>správu alba</strong> (adresa končí <code>/sprava</code>) a PINem.</>,
      <>Otevřete odkaz na správu a zadejte PIN. PIN si nechte pro sebe, hostům posílejte jen odkaz na album nebo pozvánky.</>,
      <>Ve správě jsou záložky <strong>Pozvánky</strong>, <strong>Web pro hosty</strong>, <strong>Fotky a uspořádání</strong>, <strong>Rámečky</strong>, <strong>Nastavení</strong>, <strong>Vzkazy</strong> a <strong>Poděkování za dary</strong>.</>,
      <>PIN jste ztratili? Napište nám, pošleme nový.</>,
    ],
  },
  {
    id: 'web',
    title: '2. Web pro hosty (před svatbou)',
    intro: 'Web s programem a praktickými informacemi. Hosté ho otevřou z pozvánky nebo na adrese alba.',
    steps: [
      <>Otevřete záložku <strong>Web pro hosty</strong>.</>,
      <>V části <strong>Úvod</strong> vyplňte <em>Nadpis</em> a <em>Pár slov pro hosty</em>.</>,
      <>V části <strong>Program</strong> klikněte na <em>+ Přidat bod programu</em> a vyplňte čas, co se děje, místo, adresu a odkaz na mapu. Čas a místo z prvního bodu se ukážou i na pozvánce.</>,
      <>V části <strong>Praktické informace</strong> přidejte ubytování, dopravu, parkování, dress code nebo dary. Co nevyplníte, hosté neuvidí.</>,
      <>V části <strong>Kontakty</strong> uveďte, komu mohou hosté v den svatby zavolat (svědek, koordinátorka…).</>,
      <>Volitelně v části <strong>Jídlo</strong> přidejte menu (<em>+ Přidat jídlo</em>). Hosté pak u odpovědi vyberou jídlo pro každého, kdo přijde.</>,
      <>Dole klikněte na <strong>Uložit a zveřejnit</strong>. Dokud web nezveřejníte, hosté na adrese alba vidí „Album se připravuje“. Kdykoli ho můžete znovu skrýt tlačítkem <em>Skrýt web</em>.</>,
    ],
  },
  {
    id: 'pozvanky',
    title: '3. Osobní pozvánky',
    intro: 'Každý host nebo rodina dostane vlastní odkaz s oslovením, které napíšete.',
    steps: [
      <>Vzhled nastavíte v záložce <strong>Web pro hosty</strong> v části <strong>Pozvánka</strong>: <em>Text pozvánky</em>, <em>Odpovědět do</em> a šablona. Můžete nahrát i <em>Vlastní fotku na pozvánku</em>.</>,
      <>V záložce <strong>Pozvánky</strong> vyplňte <em>Komu je určená (oslovení)</em>, třeba „Honza s rodinou“ nebo „Kuba +1“, a <em>Max. osob</em>. Klikněte na <strong>Přidat pozvánku</strong>.</>,
      <>Víc hostů naráz: <em>Vložit víc hostů najednou</em> (jeden host na řádek) nebo <em>Nahrát CSV z Excelu</em>.</>,
      <>Rozeslání: u každé pozvánky je <strong>Kopírovat odkaz</strong>, <strong>Poslat zprávou</strong> (WhatsApp, SMS…) a <strong>QR kód</strong>. Pro papírové pozvánky je <em>Tisk QR kódů</em>.</>,
      <>Odpovědi vidíte nahoře v záložce Pozvánky (kolik lidí přijde, kdo nepřijde, kdo ještě neodpověděl, kolik porcí kterého jídla). Seznam stáhnete přes <strong>Stáhnout CSV (Excel)</strong>.</>,
      <>Údaje hostů z pozvánek a odpovědí mažeme 30 dní po svatbě. Fotky v albu tím nejsou dotčené.</>,
    ],
  },
  {
    id: 'album',
    title: '4. Fotky do alba',
    steps: [
      <>Otevřete záložku <strong>Fotky a uspořádání</strong>, vyberte kapitolu (Přípravy, Obřad…) a klikněte na <strong>Vybrat fotky</strong>. Fotky z iPhonu (HEIC) převedeme automaticky.</>,
      <>Limit fotek v albu podle balíčku: {basic.name} {basic.maxPhotos}, {standard.name} {standard.maxPhotos}, {premium.name} {premium.maxPhotos}. Fotky, které přidají hosté ve vzkazníku, se do limitu nepočítají.</>,
      <>Přetažením změníte pořadí, u fotky doplníte popisek a vyberete titulní fotku i šablonu alba. V záložce <strong>Rámečky</strong> rozmístíte fotky do rámečků šablony.</>,
      <>Všechny fotky si kdykoli stáhnete jako ZIP tlačítkem ve správě.</>,
    ],
  },
  {
    id: 'zverejneni',
    title: '5. Zveřejnění alba',
    steps: [
      <>Dokud album nezveřejníte, vidíte ho jen vy ve správě. Hosté na jeho adrese vidí „Album se připravuje“, nebo váš web pro hosty, pokud je zveřejněný.</>,
      <>Až budete s fotkami spokojení, klikněte nahoře ve správě na <strong>Zveřejnit album</strong> a potvrďte. Na stejné adrese se místo webu pro hosty ukáže album.</>,
      <>Album můžete zase skrýt tlačítkem <strong>Skrýt album</strong>. Fotky ani vzkazy se tím nesmažou.</>,
    ],
  },
  {
    id: 'po-svatbe',
    title: '6. Po svatbě',
    steps: [
      <>V záložce <strong>Vzkazy</strong> vidíte přání hostů a nevhodné můžete skrýt.</>,
      <>V <strong>Nastavení</strong> můžete albu dát heslo pro hosty (STANDARD a PREMIUM), přidat hudbu nebo závěrečný citát.</>,
      <>V záložce <strong>Poděkování za dary</strong> napíšete krátké poděkování, které se ukáže u fotky darů.</>,
    ],
  },
];

export default function NavodPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}${PATH}#webpage`,
        url: `${SITE_URL}${PATH}`,
        name: 'Návod: jak spravovat album, web pro hosty a pozvánky',
        inLanguage: 'cs',
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      breadcrumbJsonLd(crumbs),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteHeader />
      <main id="main-content" role="main" className="bg-cream pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <Breadcrumbs crumbs={crumbs} />
          <div className="text-center mb-12">
            <p className="text-wine text-xs tracking-[0.2em] uppercase font-medium mb-3">Návod</p>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal">
              Jak spravovat album, <em className="italic text-wine">web pro hosty a pozvánky</em>
            </h1>
            <p className="text-charcoal/60 mt-5 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
              Všechno nastavíte sami ve správě alba, z mobilu i z počítače. Tady je postup krok za krokem.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3 justify-center">
              <a href={DEMO_SITE_URL} className="rounded-full bg-wine px-7 py-3 text-sm font-medium text-white hover:bg-wine-dark transition-colors">
                Ukázkový web pro hosty
              </a>
              <Link href="/pozvanka-ukazka" className="rounded-full border border-wine/30 px-7 py-3 text-sm font-medium text-wine hover:bg-white transition-colors">
                Pozvánka v obálce s pečetí
              </Link>
              <Link href="/pozvanka-ukazka-skrin" className="rounded-full border border-wine/30 px-7 py-3 text-sm font-medium text-wine hover:bg-white transition-colors">
                Pozvánka ve starožitné skříni
              </Link>
              <a href={DEMO_INVITATION_URL} className="rounded-full border border-wine/30 px-7 py-3 text-sm font-medium text-wine hover:bg-white transition-colors">
                Ukázková pozvánka
              </a>
            </div>
          </div>

          <nav aria-label="Obsah návodu" className="mb-12 rounded-2xl bg-white/70 p-5">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {sections.map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="text-wine underline underline-offset-4">{s.title}</a></li>
              ))}
            </ul>
          </nav>

          {sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="mb-12 scroll-mt-28">
              <h2 id={`${s.id}-h`} className="font-serif text-2xl md:text-3xl text-charcoal mb-3">{s.title}</h2>
              {s.intro && <p className="text-charcoal/65 mb-4 leading-relaxed">{s.intro}</p>}
              <ol className="space-y-3">
                {s.steps.map((step, i) => (
                  <li key={i} className="flex gap-4 rounded-2xl bg-white/70 p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-wine text-xs text-white">{i + 1}</span>
                    <p className="text-charcoal/75 leading-relaxed">{step}</p>
                  </li>
                ))}
              </ol>
            </section>
          ))}

          <section className="rounded-2xl bg-champagne-light p-8 md:p-10 text-center">
            <h2 className="font-serif text-2xl md:text-3xl text-charcoal mb-3">Nevíte si rady?</h2>
            <p className="text-charcoal/60 max-w-xl mx-auto mb-6 leading-relaxed">
              Odpovězte na e-mail s přístupem do správy nebo nám napište. Podívejte se na{' '}
              <Link href="/pozvanka-ukazka" className="text-wine underline underline-offset-4">ukázku pozvánky v obálce s pečetí</Link>{' '}nebo{' '}
              <Link href="/pozvanka-ukazka-skrin" className="text-wine underline underline-offset-4">ukázku pozvánky ve starožitné skříni</Link>.
              Šablony pozvánek si můžete prohlédnout{' '}
              <a href={TEMPLATES_URL} className="text-wine underline underline-offset-4">tady</a>.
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
