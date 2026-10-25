import type { Metadata } from 'next';
import Link from 'next/link';
import { Camera, Gift, Handshake, Mail, Phone, Tag } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import SiteHeader from '@/components/SiteHeader';
import { SELLER } from '@/lib/hosting';
import { SITE_URL, breadcrumbJsonLd, pageMetadata } from '@/lib/seo';
import type { Crumb } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Pro fotografy: partnerský program Živé fotoknihy',
  description:
    'Jste fotograf? Připravujeme partnerský program: hotové digitální album pro vaše páry, varianta pod vaší značkou a provize za doporučení. Ozvěte se nám.',
  path: '/pro-fotografy',
});

const crumbs: Crumb[] = [
  { name: 'Domů', path: '/' },
  { name: 'Pro fotografy', path: '/pro-fotografy' },
];

interface Idea {
  Icon: LucideIcon;
  title: string;
  text: string;
}

const ideas: Idea[] = [
  {
    Icon: Gift,
    title: 'Hotové album pro vaše páry',
    text: 'Předáte nám fotky, my postavíme interaktivní album na klíč a pár ho dostane jako jeden odkaz ke sdílení s rodinou a přáteli. Ve standardním provozu trvá výroba do 3 pracovních dnů od doručení fotek.',
  },
  {
    Icon: Tag,
    title: 'Pod vaší značkou (white-label)',
    text: 'Balíčky STANDARD a PREMIUM už dnes fungují bez loga platformy. U partnerského programu chceme jít dál a umožnit vám nabízet album jako součást vaší služby.',
  },
  {
    Icon: Handshake,
    title: 'Provize za doporučení',
    text: 'Za páry, které album objednají díky vám, počítáme s provizí. Podmínky zatím nejsou hotové, doladíme je společně s prvními fotografy.',
  },
];

export default function ProFotografyPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/pro-fotografy#webpage`,
        url: `${SITE_URL}/pro-fotografy`,
        name: 'Pro fotografy — partnerský program Živé fotoknihy',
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
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs crumbs={crumbs} />

          <div className="text-center mb-16">
            <span className="inline-block rounded-full bg-gold-light/40 px-3 py-1 text-xs font-medium text-gold-dark mb-4">
              připravujeme
            </span>
            <p className="text-wine text-xs tracking-[0.2em] uppercase font-medium mb-3">
              Pro fotografy
            </p>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal">
              Partnerský program{' '}
              <em className="italic text-wine">pro svatební fotografy</em>
            </h1>
            <p className="text-charcoal/55 mt-5 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
              Fotíte svatby? Připravujeme partnerský program, díky kterému můžete svým párům předat
              k fotkám i živé digitální album. Zatím ladíme podmínky, proto se nám ozvěte a budeme
              vás informovat.
            </p>
          </div>

          <ul className="grid md:grid-cols-3 gap-6 mb-16" role="list">
            {ideas.map(({ Icon, title, text }) => (
              <li
                key={title}
                className="rounded-2xl border border-wine/10 bg-champagne-light/60 p-7"
              >
                <Icon className="w-6 h-6 text-wine mb-4" aria-hidden="true" />
                <h2 className="font-serif text-xl text-charcoal mb-2">{title}</h2>
                <p className="text-charcoal/65 text-sm leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>

          <section
            aria-labelledby="partner-contact-heading"
            className="rounded-2xl bg-champagne-light p-8 md:p-10 text-center"
          >
            <Camera className="w-8 h-8 text-wine mx-auto mb-4" aria-hidden="true" />
            <h2 id="partner-contact-heading" className="font-serif text-2xl md:text-3xl text-charcoal mb-3">
              Ozvěte se
            </h2>
            <p className="text-charcoal/60 text-sm md:text-base max-w-lg mx-auto mb-6 leading-relaxed">
              Napište nám přes kontaktní formulář (v poli „Záměr“ zvolte „Mám dotaz“) nebo rovnou
              e-mailem či telefonem. Rádi si o spolupráci popovídáme.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
              <Link
                href="/#kontakt"
                className="inline-flex bg-charcoal text-cream text-sm px-6 py-3 hover:bg-wine transition-colors duration-300 rounded-sm font-medium"
              >
                Přejít na kontaktní formulář
              </Link>
              <a
                href={`mailto:${SELLER.email}?subject=${encodeURIComponent('Partnerský program pro fotografy')}`}
                className="inline-flex border border-charcoal/25 text-charcoal text-sm px-6 py-3 hover:border-wine hover:text-wine transition-colors duration-300 rounded-sm font-medium"
              >
                Napsat e-mail
              </a>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-charcoal/60">
              <a
                href={`mailto:${SELLER.email}`}
                className="flex items-center gap-2 hover:text-wine transition-colors duration-200"
              >
                <Mail className="w-4 h-4 text-wine" aria-hidden="true" />
                {SELLER.email}
              </a>
              <span className="hidden sm:block text-charcoal/25">·</span>
              <a
                href="tel:+420732579117"
                className="flex items-center gap-2 hover:text-wine transition-colors duration-200"
              >
                <Phone className="w-4 h-4 text-wine" aria-hidden="true" />
                732 579 117
              </a>
            </div>
          </section>

          <p className="text-center mt-10 text-charcoal/50 text-sm">
            Zajímají vás ceny pro páry? Podívejte se do{' '}
            <Link href="/cenik" className="text-wine underline underline-offset-4 decoration-wine/40 hover:text-wine-dark">
              ceníku
            </Link>
            .
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
