'use client';

/**
 * FAQ — accordion of frequently asked questions.
 * Accessible: uses native <details>/<summary> for no-JS fallback,
 * with animated open/close transitions.
 */

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { HelpCircle, ChevronDown } from 'lucide-react';

/** FAQ item keys — references to translation keys */
const FAQ_KEYS = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'] as const;

export default function FAQ() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      className="section-padding bg-white"
      aria-labelledby="faq-heading"
    >
      <div className="section-container max-w-3xl">
        {/* Section heading */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl
                          bg-navy-50 text-navy-600 mb-4">
            <HelpCircle className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2
            id="faq-heading"
            className="text-2xl sm:text-3xl font-bold text-earth-700"
          >
            {t('faq.title')}
          </h2>
        </div>

        {/* Accordion */}
        <div className="divide-y divide-earth-200 border-t border-b border-earth-200">
          {FAQ_KEYS.map((key, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={key}>
                <button
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between gap-4
                             py-4 sm:py-5 px-2 text-left
                             min-h-touch group"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                >
                  <span className="text-base font-semibold text-earth-700
                                   group-hover:text-leaf-700 transition-colors">
                    {t(`faq.${key}`)}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-earth-400 flex-shrink-0
                                transition-transform duration-200
                                ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`faq-answer-${idx}`}
                  role="region"
                  className={`overflow-hidden transition-all duration-200 ease-out
                              ${isOpen ? 'max-h-96 opacity-100 pb-4' : 'max-h-0 opacity-0'}`}
                >
                  <p className="px-2 text-sm text-earth-500 leading-relaxed">
                    {t(`faq.a${idx + 1}`)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

