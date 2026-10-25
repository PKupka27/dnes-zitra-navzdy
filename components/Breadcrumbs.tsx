import Link from 'next/link';
import type { Crumb } from '@/lib/seo';

/** Viditelná drobečková navigace (strukturovaná data řeší breadcrumbJsonLd v lib/seo.ts). */
export default function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Drobečková navigace" className="mb-8 text-sm text-charcoal/50">
      <ol className="flex flex-wrap items-center gap-2">
        {crumbs.map((crumb, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-charcoal/70">
                  {crumb.name}
                </span>
              ) : (
                <Link
                  href={crumb.path}
                  className="hover:text-wine underline underline-offset-4 decoration-wine/30"
                >
                  {crumb.name}
                </Link>
              )}
              {!last && <span aria-hidden="true">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
