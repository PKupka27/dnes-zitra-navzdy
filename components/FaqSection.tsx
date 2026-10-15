'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { HOSTING, HOSTING_AFTER_END } from '@/lib/hosting';

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: 'Co je živá fotokniha a jak se liší od tištěné?',
    answer:
      'Živá fotokniha je interaktivní digitální album dostupné přes webový odkaz — kdekoliv na světě, okamžitě. Obsahuje galerii fotek v kategoriích, vzkazník pro hosty, lajkování fotek a sdílení jedním odkazem. Tištěná fotokniha leží na polici, digitální žije s vámi.',
  },
  {
    question: 'Kolik stojí digitální svatební album?',
    answer:
      `Ceny jsou jednorázové: BASIC 1 490 Kč (až 200 fotek, hosting ${HOSTING.basic}), STANDARD 2 490 Kč (až 300 fotek, hosting ${HOSTING.standard}, ochrana heslem), PREMIUM 4 990 Kč (až 500 fotek, hosting ${HOSTING.premium}, tisk fyzické fotoknihy, vlastní doména). Hosting po uvedenou dobu, funkce i sdílení jsou v ceně — žádné skryté poplatky.`,
  },
  {
    question: 'Jak dlouho trvá vytvoření digitálního alba?',
    answer:
      'Do 3 pracovních dnů od doručení fotek. Stačí nám poslat odkaz na Google Drive nebo Úschovna.cz — nebo dejte kontakt na fotografa a my si fotky vyžádáme sami. Po dokončení dostanete album ke schválení a jedno kolo korektur je v ceně.',
  },
  {
    question: 'Jak dlouho bude album online?',
    answer:
      `Doba hostingu od spuštění alba: BASIC ${HOSTING.basic}, STANDARD ${HOSTING.standard}, PREMIUM ${HOSTING.premium}.`,
  },
  {
    question: 'Co se stane po skončení hostingu?',
    answer: HOSTING_AFTER_END,
  },
  {
    question: 'Kdo uvidí naše fotky?',
    answer:
      'Pouze ten, komu odkaz sami pošlete. Album není indexované ve vyhledávačích — Google ho nenajde. STANDARD a PREMIUM lze navíc chránit heslem.',
  },
  {
    question: 'Mohou hosté zanechat vzkazy a fotky?',
    answer:
      'Ano. Všechny balíčky mají vzkazník pod galerií pro textová přání. STANDARD a PREMIUM navíc umožňují hostům přiložit vlastní fotku z mobilu — momentky z vaší svatby přímo od vašich hostů.',
  },
  {
    question: 'Jak probíhá platba?',
    answer:
      'Po potvrzení objednávky zašleme zálohovou fakturu na 50 % ceny. Po schválení finální verze doplatíte zbývajících 50 %. Přijímáme bankovní převod i platbu kartou.',
  },
  {
    question: 'Lze objednat i tisk fyzické fotoknihy?',
    answer:
      'Ano, v balíčku PREMIUM (4 990 Kč). Připravíme tiskové podklady nebo zajistíme přímou objednávku tisku ze selekce vašeho alba.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-24 px-6 bg-cream"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-wine text-xs tracking-[0.2em] uppercase font-medium mb-3">
            Časté dotazy
          </p>
          <h2
            id="faq-heading"
            className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal"
          >
            Máte otázky?{' '}
            <em className="italic text-wine">Máme odpovědi.</em>
          </h2>
        </div>

        <dl className="space-y-2">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`border rounded-xl overflow-hidden transition-colors duration-200 ${
                  isOpen
                    ? 'border-wine/40 bg-champagne-light'
                    : 'border-charcoal/10 bg-cream hover:border-wine/25'
                }`}
              >
                <dt>
                  <button
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    id={`faq-question-${index}`}
                    className="group w-full flex items-center justify-between px-6 py-5 text-left"
                  >
                    <span
                      className={`font-medium text-sm md:text-base pr-4 transition-colors duration-200 ${
                        isOpen ? 'text-wine-dark' : 'text-charcoal group-hover:text-wine'
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span
                      className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-200 ${
                        isOpen ? 'bg-wine/20' : 'bg-champagne group-hover:bg-champagne-dark'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-3 h-3 text-wine-dark" aria-hidden="true" />
                      ) : (
                        <Plus className="w-3 h-3 text-charcoal" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </dt>
                <dd
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  hidden={!isOpen}
                  className="px-6 pb-6 text-charcoal/65 text-sm md:text-base leading-relaxed"
                >
                  {faq.answer}
                </dd>
              </div>
            );
          })}
        </dl>

        <p className="text-center mt-10 text-charcoal/45 text-sm">
          Nenašli jste odpověď?{' '}
          <a
            href="#kontakt"
            className="text-wine underline underline-offset-4 decoration-wine/40 hover:text-wine-dark transition-colors duration-200"
          >
            Napište nám
          </a>
          .
        </p>
      </div>
    </section>
  );
}
