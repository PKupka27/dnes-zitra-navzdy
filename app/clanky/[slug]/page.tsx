import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArticleCards from '@/components/ArticleCards';
import Breadcrumbs from '@/components/Breadcrumbs';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import RichText from '@/components/RichText';
import SiteHeader from '@/components/SiteHeader';
import { ARTICLES, articleWordCount, getArticle, readingMinutes } from '@/data/articles';
import { SITE_URL, breadcrumbJsonLd, pageMetadata, stripLinks } from '@/lib/seo';
import type { Crumb } from '@/lib/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.metaTitle,
    description: article.description,
    path: `/clanky/${article.slug}`,
    type: 'article',
    publishedTime: article.datePublished,
    modifiedTime: article.dateModified,
  });
}

const linkClass =
  'text-wine underline underline-offset-4 decoration-wine/40 hover:text-wine-dark transition-colors duration-200';

function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('cs-CZ', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const path = `/clanky/${article.slug}`;
  const url = `${SITE_URL}${path}`;
  const crumbs: Crumb[] = [
    { name: 'Domů', path: '/' },
    { name: 'Články', path: '/clanky' },
    { name: article.title, path },
  ];
  const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);
  const organization = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'Dnes. Zítra. Navždy.',
    url: SITE_URL,
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: article.title,
        description: article.description,
        inLanguage: 'cs',
        datePublished: article.datePublished,
        dateModified: article.dateModified,
        wordCount: articleWordCount(article),
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        image: `${SITE_URL}/logo-dzn.jpeg`,
        author: organization,
        publisher: { ...organization, logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo-dzn.jpeg` } },
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: 'cs',
        mainEntity: article.faq.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: stripLinks(f.answer) },
        })),
      },
      breadcrumbJsonLd(crumbs),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteHeader />
      <main id="main-content" role="main" className="bg-cream pt-32 pb-24 px-6">
        <article className="max-w-3xl mx-auto">
          <Breadcrumbs crumbs={crumbs} />

          <header className="mb-10">
            <p className="text-wine text-xs tracking-[0.2em] uppercase font-medium mb-3">Článek</p>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal leading-tight">
              {article.title}
            </h1>
            <p className="text-charcoal/45 text-sm mt-4">
              Živá fotokniha · publikováno{' '}
              <time dateTime={article.datePublished}>{formatDate(article.datePublished)}</time> ·{' '}
              {readingMinutes(article)} min čtení
            </p>
          </header>

          <div className="rounded-2xl border border-wine/15 bg-champagne-light p-6 md:p-8 mb-12">
            <p className="text-wine text-xs tracking-[0.2em] uppercase font-medium mb-2">
              Stručná odpověď
            </p>
            <p className="text-charcoal/80 text-base md:text-lg leading-relaxed">{article.answer}</p>
          </div>

          <div className="space-y-12">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-2xl md:text-3xl text-charcoal mb-4">
                  {section.heading}
                </h2>
                <div className="space-y-4 text-charcoal/70 text-base leading-relaxed">
                  {section.paragraphs.map((p) => (
                    <p key={p.slice(0, 40)}>
                      <RichText text={p} />
                    </p>
                  ))}
                  {section.list && (
                    <ul className="list-disc pl-6 space-y-2 marker:text-wine/60" role="list">
                      {section.list.map((item) => (
                        <li key={item.slice(0, 40)}>
                          <RichText text={item} />
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.after?.map((p) => (
                    <p key={p.slice(0, 40)}>
                      <RichText text={p} />
                    </p>
                  ))}
                </div>
              </section>
            ))}

            <section aria-labelledby="clanek-faq">
              <h2 id="clanek-faq" className="font-serif text-2xl md:text-3xl text-charcoal mb-6">
                Časté otázky
              </h2>
              <div className="space-y-4">
                {article.faq.map((f) => (
                  <div key={f.question} className="rounded-xl border border-charcoal/10 bg-cream px-6 py-5">
                    <h3 className="font-medium text-charcoal text-base mb-2">{f.question}</h3>
                    <p className="text-charcoal/70 text-sm md:text-base leading-relaxed">
                      <RichText text={f.answer} />
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section
            aria-labelledby="clanek-cta"
            className="mt-16 rounded-2xl bg-champagne-light p-8 md:p-10 text-center"
          >
            <h2 id="clanek-cta" className="font-serif text-2xl md:text-3xl text-charcoal mb-3">
              Chcete vlastní digitální svatební album?
            </h2>
            <p className="text-charcoal/60 text-sm md:text-base max-w-xl mx-auto mb-6 leading-relaxed">
              Pošlete nám fotky a my album sestavíme do 3 pracovních dnů od připsání platby a doručení fotek. Ceny a
              rozdíly mezi balíčky najdete v{' '}
              <Link href="/cenik" className={linkClass}>
                ceníku digitálního svatebního alba
              </Link>
              , odpovědi na další otázky v{' '}
              <Link href="/faq" className={linkClass}>
                častých dotazech
              </Link>
              .
            </p>
            <Link
              href="/#kontakt"
              aria-label="Nezávazná objednávka digitálního svatebního alba"
              className="inline-flex bg-charcoal text-cream text-sm px-6 py-3 hover:bg-wine transition-colors duration-300 rounded-sm font-medium"
            >
              Nezávazná objednávka
            </Link>
          </section>

          <section aria-labelledby="clanek-dalsi" className="mt-16">
            <h2 id="clanek-dalsi" className="font-serif text-2xl text-charcoal mb-6">
              Další články
            </h2>
            <ArticleCards articles={related} />
            <p className="mt-6 text-sm text-charcoal/55">
              <Link href="/clanky" className={linkClass}>
                Všechny články o digitálním svatebním albu
              </Link>
              {' · '}
              <Link href="/pro-fotografy" className={linkClass}>
                Pro svatební fotografy
              </Link>
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
