import Link from 'next/link';
import LogoDZN from '@/components/LogoDZN';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import DifferencesSection from '@/components/DifferencesSection';
import InvitationsSection from '@/components/InvitationsSection';
import TemplatesSection from '@/components/TemplatesSection';
import ProblemSolutionSection from '@/components/ProblemSolutionSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import PreviewSection from '@/components/PreviewSection';
import PricingSection from '@/components/PricingSection';
import FaqSection from '@/components/FaqSection';
import ContactForm from '@/components/ContactForm';
import ExploreSection from '@/components/ExploreSection';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { PRICING_PLANS } from '@/data/pricing';
import { SITE_URL } from '@/lib/seo';

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/#service`,
      name: 'Digitální svatební album — Živá fotokniha',
      serviceType: 'Digitální svatební album',
      provider: { '@id': `${SITE_URL}/#organization` },
      description:
        'Vytvoříme interaktivní digitální album pro vaši svatbu. Obsahuje galerii fotek s kategoriemi, vzkazník pro hosty, lajkování fotek a sdílení přes jeden odkaz. Hotovo do 3 pracovních dnů od připsání platby a doručení fotek. K jakémukoli balíčku lze volitelně přidat i fyzickou fotoknihu z digitálního alba (cena podle rozsahu a formátu, nabídka na vyžádání).',
      areaServed: { '@type': 'Country', name: 'Česká republika' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Ceník živé fotoknihy',
        // Ceny a funkce ze sdílených dat; funkce „připravujeme“ se do popisu nikdy nezahrnují.
        itemListElement: PRICING_PLANS.map((plan) => ({
          '@type': 'Offer',
          name: `${plan.name} — ${plan.subtitle}`,
          description: `${plan.description} ${plan.features
            .filter((f) => !f.soon)
            .map((f) => f.text)
            .join(', ')}.`,
          price: String(plan.price),
          priceCurrency: 'CZK',
          availability: 'https://schema.org/InStock',
          url: `${SITE_URL}/cenik#${plan.id}`,
        })),
      },
    },

    {
      '@type': 'HowTo',
      name: 'Jak objednat digitální svatební album na klíč',
      description: 'Tři kroky k hotovému digitálnímu albu do 3 pracovních dnů od připsání platby a doručení fotek.',
      totalTime: 'P3D',
      supply: [{ '@type': 'HowToSupply', name: 'Fotografie ze svatby (30–500 ks)' }],
      tool: [{ '@type': 'HowToTool', name: 'Google Drive nebo Úschovna.cz pro sdílení fotek' }],
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Vyberte styl a předejte fotky',
          text: 'Vyberte si balíček a vizuální styl. Fotky nám pošlete přes Google Drive nebo Úschovna.cz — nebo si album nakonfigurujte sami v online editoru.',
          url: `${SITE_URL}/#jak-to-funguje`,
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'My postavíme album na klíč',
          text: 'Náš tým sestaví interaktivní album — galerie, kategorie, vzkazník pro hosty. Do 3 pracovních dnů od připsání platby a doručení fotek máte výsledek ke schválení. Jedno kolo korektur je v ceně.',
          url: `${SITE_URL}/#jak-to-funguje`,
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Sdílejte s rodinou a přáteli',
          text: 'Obdržíte unikátní odkaz. Jeden klik ve WhatsApp nebo emailu a album se otevře komukoliv na světě — bez instalace, bez registrace.',
          url: `${SITE_URL}/#jak-to-funguje`,
        },
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLd} />
      {/* ─── Fixed navigation ─────────────────────────────────────────── */}
      <header role="banner">
        <nav
          aria-label="Hlavní navigace"
          className="fixed top-0 left-0 right-0 z-50 bg-cream/80 backdrop-blur-md border-b border-wine/10"
        >
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link href="/" aria-label="Dnes. Zítra. Navždy. — domovská stránka">
              <LogoDZN className="h-12 w-12" color="#690B14" />
            </Link>

            {/* Desktop nav links */}
            <ul
              className="hidden md:flex items-center gap-8 text-sm text-charcoal/60"
              role="list"
            >
              {[
                { href: '#proc-digitalni', label: 'Proč digitální?' },
                { href: '#jak-to-funguje', label: 'Jak to funguje' },
                { href: '/ukazky', label: 'Ukázky' },
                { href: '#cenik', label: 'Ceník' },
                { href: '/faq', label: 'FAQ' },
                { href: '/clanky', label: 'Články' },
                { href: '/pro-fotografy', label: 'Pro fotografy' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    {...('external' in link
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="hover:text-wine transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#kontakt"
              aria-label="Nezávazná objednávka digitální svatební fotoknihy"
              className="inline-flex bg-charcoal text-cream text-sm px-5 py-2.5 hover:bg-wine transition-colors duration-300 rounded-sm font-medium"
            >
              Nezávazná objednávka
            </a>
          </div>
        </nav>
      </header>

      {/* ─── Main content ─────────────────────────────────────────────── */}
      <main id="main-content" role="main">
        <HeroSection />
        <DifferencesSection />
        <InvitationsSection />
        <PreviewSection />
        <FeaturesSection />
        <TemplatesSection />
        <ProblemSolutionSection />
        <HowItWorksSection />
        <PricingSection />
        <FaqSection />
        <ExploreSection />
        <ContactForm />
      </main>

      <Footer />
    </>
  );
}
