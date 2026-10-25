'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import RichText from '@/components/RichText';
import type { FaqItem } from '@/data/faq';

/** Rozbalovací seznam otázek (sdílený: teaser na úvodní stránce i /faq). */
export default function FaqAccordion({
  items,
  idPrefix = 'faq',
}: {
  items: FaqItem[];
  idPrefix?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <dl className="space-y-2">
      {items.map((faq, index) => {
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
                aria-controls={`${idPrefix}-answer-${index}`}
                id={`${idPrefix}-question-${index}`}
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
              id={`${idPrefix}-answer-${index}`}
              role="region"
              aria-labelledby={`${idPrefix}-question-${index}`}
              hidden={!isOpen}
              className="px-6 pb-6 text-charcoal/65 text-sm md:text-base leading-relaxed"
            >
              <RichText text={faq.answer} />
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
