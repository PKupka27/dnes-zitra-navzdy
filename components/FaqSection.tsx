'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: 'Jak dlouho bude digitální fotokniha online?',
    answer:
      'Plán Na klíč zahrnuje hosting na plné 2 roky od spuštění. Před vypršením vás s dostatečným předstihem upozorníme a nabídneme prodloužení za zvýhodněnou cenu. Vaše vzpomínky nikam nezmizí.',
  },
  {
    question: 'Kdo uvidí naše fotky?',
    answer:
      'Váš web je dostupný pouze přes unikátní odkaz, který sdílíte vy sami. Není indexovaný ve vyhledávačích (robots: noindex) a nezobrazí se v Google. Vidí ho jen ten, komu odkaz sami pošlete.',
  },
  {
    question: 'Bude fotokniha mít hudbu na pozadí?',
    answer:
      'Hudební podkres je funkce, kterou aktivně připravujeme — plánujeme ji spustit v průběhu podzimu 2025. Jakmile bude k dispozici, všichni stávající zákazníci ji obdrží automaticky zdarma.',
  },
  {
    question: 'Jak probíhá platba?',
    answer:
      'Po potvrzení objednávky zašleme zálohovou fakturu na 50 % ceny. Po schválení finální verze doplatíte zbývajících 50 %. Přijímáme bankovní převod i platbu kartou přes zabezpečenou platební bránu.',
  },
  {
    question: 'Co když nebudeme spokojeni s výsledkem?',
    answer:
      'V ceně je zahrnuto jedno kolo korektur — pošlete seznam změn a my je zapracujeme do 2 pracovních dnů. Naším cílem je, abyste byli nadšeni. Pokud máte specifické požadavky, sdělte nám je předem.',
  },
  {
    question: 'Potřebujeme technické znalosti?',
    answer:
      'Vůbec ne. Na předání fotek se jednoduše domluvíme — pošlete nám odkaz na Google Drive, Úschovna.cz, nebo nám dejte kontakt na vašeho fotografa a my vše vyřešíme přímo s ním. Zbytek probíhá přes email a WhatsApp, žádná technika.',
  },
  {
    question: 'Lze přidat video?',
    answer:
      'Ve standardním plánu Na klíč videa nejsou zahrnuta. V plánu Individuální je video plně podporováno. Pokud máte zájem o videosestřih, napište nám — připravíme individuální nabídku.',
  },
  {
    question: 'Může fotoknihu vidět rodina v zahraničí?',
    answer:
      'Samozřejmě! Web je plně optimalizovaný pro mobilní telefony a funguje kdekoliv na světě. Stačí internetové připojení — bez nutnosti instalace aplikace nebo registrace.',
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
