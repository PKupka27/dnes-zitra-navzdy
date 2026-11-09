import { Heart } from 'lucide-react';
import LogoDZN from '@/components/LogoDZN';
import CheappsCredit from '@/components/CheappsCredit';
import NewsletterSignup from '@/components/NewsletterSignup';
import { SELLER } from '@/lib/hosting';

const navLinks = [
  { href: '/#proc-digitalni', label: 'Proč digitální?' },
  { href: '/#jak-to-funguje', label: 'Jak to funguje' },
  { href: '/cenik', label: 'Ceník' },
  { href: '/faq', label: 'FAQ' },
  { href: '/clanky', label: 'Články' },
  { href: '/digitalni-svatebni-pozvanka', label: 'Digitální pozvánky' },
  { href: '/navod', label: 'Návod' },
  { href: '/pro-fotografy', label: 'Pro fotografy' },
  { href: '/#kontakt', label: 'Kontakt' },
];

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      aria-label="Zápatí stránky Živá fotokniha"
      className="bg-charcoal-dark text-cream/60 py-14 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
          {/* Brand */}
          <div className="text-center md:text-left">
            <LogoDZN className="h-24 w-24" color="#FDFAF6" />
          </div>

          {/* Navigation */}
          <nav aria-label="Zápatí navigace">
            <ul className="flex flex-wrap justify-center gap-x-7 gap-y-2 text-sm" role="list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-cream/50 hover:text-wine transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex justify-center md:justify-start mb-10">
          <NewsletterSignup />
        </div>

        <div className="border-t border-cream/10 pt-6 pb-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/45">
          <p>
            Provozovatel: {SELLER.name}, IČO: {SELLER.ico}, sídlo: {SELLER.address}
          </p>
          <ul className="flex gap-5" role="list">
            <li>
              <a href="/obchodni-podminky" className="hover:text-wine transition-colors duration-200">
                Obchodní podmínky
              </a>
            </li>
            <li>
              <a href="/ochrana-osobnich-udaju" className="hover:text-wine transition-colors duration-200">
                Ochrana osobních údajů
              </a>
            </li>
          </ul>
        </div>

        <div className="border-t border-cream/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/35">
          <p>
            © {new Date().getFullYear()} Živá fotokniha — Dnes. Zítra. Navždy. Všechna práva
            vyhrazena.
          </p>
          <div className="flex items-center gap-4">
            <p className="flex items-center gap-1.5">
              Vytvořeno s{' '}
              <Heart className="w-3 h-3 text-wine fill-wine" aria-hidden="true" /> pro české páry
            </p>
            <CheappsCredit />
          </div>
        </div>
      </div>
    </footer>
  );
}