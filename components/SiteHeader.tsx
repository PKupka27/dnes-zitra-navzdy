import Link from 'next/link';
import LogoDZN from '@/components/LogoDZN';
import { ALBUM_DEMO_URL } from '@/data/templates';

const links: { href: string; label: string; external?: boolean }[] = [
  { href: ALBUM_DEMO_URL, label: 'Ukázky', external: true },
  { href: '/cenik', label: 'Ceník' },
  { href: '/faq', label: 'FAQ' },
  { href: '/clanky', label: 'Články' },
  { href: '/pro-fotografy', label: 'Pro fotografy' },
];

/** Hlavička podstránek (stejný vzhled jako navigace na úvodní stránce). */
export default function SiteHeader() {
  return (
    <header role="banner">
      <nav
        aria-label="Hlavní navigace"
        className="fixed top-0 left-0 right-0 z-50 bg-cream/80 backdrop-blur-md border-b border-wine/10"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" aria-label="Dnes. Zítra. Navždy. — domovská stránka">
            <LogoDZN className="h-12 w-12" color="#690B14" />
          </Link>

          <ul className="hidden md:flex items-center gap-8 text-sm text-charcoal/60" role="list">
            {links.map((link) => (
              <li key={link.href}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-wine transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link href={link.href} className="hover:text-wine transition-colors duration-200">
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <Link
            href="/#kontakt"
            aria-label="Nezávazná objednávka digitální svatební fotoknihy"
            className="inline-flex bg-charcoal text-cream text-sm px-5 py-2.5 hover:bg-wine transition-colors duration-300 rounded-sm font-medium"
          >
            Nezávazná objednávka
          </Link>
        </div>
      </nav>
    </header>
  );
}
