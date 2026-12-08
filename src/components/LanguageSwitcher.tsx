'use client';

/**
 * LanguageSwitcher — pill toggle between English and Hindi.
 * Prominently visible in the header, not buried in settings.
 */

import { useLanguage } from '@/context/LanguageContext';
import { Languages } from 'lucide-react';

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border-2 border-earth-200
                 bg-white p-0.5"
      role="radiogroup"
      aria-label="Language selector"
    >
      <button
        role="radio"
        aria-checked={locale === 'en'}
        onClick={() => setLocale('en')}
        className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-semibold
                     transition-colors duration-200
                     ${
                       locale === 'en'
                         ? 'bg-leaf-600 text-white shadow-sm'
                         : 'text-earth-700 hover:bg-earth-100'
                     }`}
      >
        <Languages className="h-4 w-4" aria-hidden="true" />
        En
      </button>
      <button
        role="radio"
        aria-checked={locale === 'hi'}
        onClick={() => setLocale('hi')}
        className={`rounded-full px-3 py-1.5 text-sm font-semibold
                     transition-colors duration-200
                     ${
                       locale === 'hi'
                         ? 'bg-leaf-600 text-white shadow-sm'
                         : 'text-earth-700 hover:bg-earth-100'
                     }`}
      >
        हिं
      </button>
    </div>
  );
}

