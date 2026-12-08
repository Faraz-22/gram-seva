'use client';

/**
 * LanguageContext — provides locale state and a `t()` helper to all
 * descendants. Persists the user's choice in localStorage.
 *
 * Usage in any client component:
 *   const { locale, t, setLocale } = useLanguage();
 *   <h1>{t('hero.headline')}</h1>
 */

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import { translations, type Locale, type TranslationStrings } from '@/i18n/translations';

interface LanguageContextValue {
  /** Current active locale ('en' | 'hi') */
  locale: Locale;
  /** Switch to another locale */
  setLocale: (l: Locale) => void;
  /** Look up a dot-separated translation key, e.g. t('hero.headline') */
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

/** Walk a nested object by dot-separated path and return the leaf string */
function resolve(obj: TranslationStrings, path: string): string {
  const parts = path.split('.');
  let current: TranslationStrings | string = obj;
  for (const part of parts) {
    if (typeof current === 'string') return path; // path too deep
    current = current[part];
    if (current === undefined) return path; // key not found — show the key itself
  }
  return typeof current === 'string' ? current : path;
}

const STORAGE_KEY = 'jan-awaaz-locale';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('hi'); // default Hindi for rural users

  // On mount, read persisted locale from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'hi') {
        setLocaleState(saved);
      }
    } catch {
      // localStorage unavailable (SSR, private browsing) — use default
    }
  }, []);

  // When locale changes, persist and update <html lang>
  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      // ignore
    }
    document.documentElement.lang = l;
  }, []);

  const t = useCallback(
    (key: string) => resolve(translations[locale], key),
    [locale]
  );

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

/** Hook to consume the language context. Throws if used outside LanguageProvider. */
export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within <LanguageProvider>');
  return ctx;
}

