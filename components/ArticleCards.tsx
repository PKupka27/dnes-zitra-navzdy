import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { readingMinutes } from '@/data/articles';
import type { Article } from '@/data/articles';

/** Karty článků (index /clanky, související články, teaser na úvodní stránce). */
export default function ArticleCards({
  articles,
  headingLevel = 'h3',
}: {
  articles: Article[];
  headingLevel?: 'h2' | 'h3';
}) {
  const Heading = headingLevel;
  return (
    <ul className="grid sm:grid-cols-2 gap-5" role="list">
      {articles.map((article) => (
        <li key={article.slug}>
          <Link
            href={`/clanky/${article.slug}`}
            className="group flex h-full flex-col gap-3 rounded-2xl border border-wine/10 bg-champagne-light/50 p-6 hover:border-wine/30 hover:bg-champagne-light transition-all duration-200"
          >
            <span className="text-wine/70 text-xs font-medium tracking-[0.15em] uppercase">
              Článek · {readingMinutes(article)} min čtení
            </span>
            <Heading className="font-serif text-xl text-charcoal font-medium group-hover:text-wine transition-colors duration-200">
              {article.title}
            </Heading>
            <span className="text-charcoal/60 text-sm leading-relaxed flex-1">
              {article.description}
            </span>
            <span className="inline-flex items-center gap-1.5 text-wine text-sm font-medium">
              Číst článek
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
