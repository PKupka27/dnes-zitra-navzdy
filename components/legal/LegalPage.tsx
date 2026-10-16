import Link from 'next/link';
import Footer from '@/components/Footer';

export interface LegalSection {
  title: string;
  paragraphs: string[];
}

export default function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro?: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <main className="bg-cream min-h-screen py-20 px-6">
        <article className="max-w-3xl mx-auto text-charcoal">
          <Link href="/" className="text-wine text-sm underline underline-offset-4">
            ← Zpět na hlavní stránku
          </Link>
          <h1 className="font-serif text-3xl md:text-4xl mt-6 mb-4">{title}</h1>
          {intro && <p className="text-charcoal/65 mb-10 leading-relaxed">{intro}</p>}
          {sections.map((s, i) => (
            <section key={s.title} className="mb-10">
              <h2 className="font-serif text-xl md:text-2xl mb-3">
                {i + 1}. {s.title}
              </h2>
              {s.paragraphs.map((p, j) => (
                <p key={j} className="text-charcoal/70 leading-relaxed mb-3">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </>
  );
}
