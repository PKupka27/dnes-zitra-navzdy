import Link from 'next/link';
import ArticleCards from '@/components/ArticleCards';
import { ARTICLES } from '@/data/articles';

const linkClass =
  'text-wine underline underline-offset-4 decoration-wine/40 hover:text-wine-dark transition-colors duration-200';

/** Úvodní stránka: odkazy na články a podstránky (ceník, FAQ, pro fotografy) s popisnými anotacemi. */
export default function ExploreSection() {
  return (
    <section
      id="clanky"
      aria-labelledby="explore-heading"
      className="py-24 px-6 bg-cream-dark"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-wine text-xs tracking-[0.2em] uppercase font-medium mb-3">Články</p>
          <h2
            id="explore-heading"
            className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal"
          >
            Užitečné články o{' '}
            <em className="italic text-wine">svatebním albu online</em>
          </h2>
          <p className="text-charcoal/55 mt-4 max-w-xl mx-auto text-base">
            Jak album vybrat, sdílet s hosty a co všechno v něm můžete mít.
          </p>
        </div>

        <ArticleCards articles={ARTICLES.slice(0, 4)} />

        <p className="text-center mt-10 text-charcoal/55 text-sm leading-relaxed max-w-2xl mx-auto">
          <Link href="/clanky" className={linkClass}>
            Všechny články o digitálním svatebním albu
          </Link>
          {' · '}
          <Link href="/cenik" className={linkClass}>
            ceník digitálního svatebního alba
          </Link>
          {' · '}
          <Link href="/faq" className={linkClass}>
            časté dotazy
          </Link>
          {' · '}
          <Link href="/pro-fotografy" className={linkClass}>
            partnerský program pro svatební fotografy
          </Link>
        </p>
      </div>
    </section>
  );
}
