import Link from 'next/link';
import LogoDZN from '@/components/LogoDZN';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import TemplatesSection from '@/components/TemplatesSection';
import ProblemSolutionSection from '@/components/ProblemSolutionSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import PreviewSection from '@/components/PreviewSection';
import PricingSection from '@/components/PricingSection';
import FaqSection from '@/components/FaqSection';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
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
                { href: '#cenik', label: 'Ceník' },
                { href: '/faq', label: 'FAQ' },
                { href: '/pro-fotografy', label: 'Pro fotografy' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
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
        <PreviewSection />
        <FeaturesSection />
        <TemplatesSection />
        <ProblemSolutionSection />
        <HowItWorksSection />
        <PricingSection />
        <FaqSection />
        <ContactForm />
      </main>

      <Footer />
    </>
  );
}
