'use client';

/**
 * SchemesPortals — horizontal-scrolling card strip linking to official
 * government scheme portals. Each card shows icon, scheme name,
 * one-line description, and an external link.
 */

import { useLanguage } from '@/context/LanguageContext';
import { schemes } from '@/data/schemes';
import { ExternalLink } from 'lucide-react';
import {
  Briefcase,
  Droplets,
  Sparkles,
  Home,
  Route,
  Wheat,
  Landmark,
  FileText,
  HeartPulse,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  Briefcase, Droplets, Sparkles, Home, Route, Wheat, Landmark, FileText, HeartPulse,
};

export default function SchemesPortals() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="schemes"
      className="section-padding bg-white"
      aria-labelledby="schemes-heading"
    >
      <div className="section-container">
        {/* Section heading */}
        <h2
          id="schemes-heading"
          className="text-2xl sm:text-3xl font-bold text-earth-700 text-center mb-8"
        >
          {t('schemes.title')}
        </h2>

        {/* Horizontal scrolling cards */}
        <div
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory
                     scrollbar-hide pb-4
                     lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0"
        >
          {schemes.map((scheme) => {
            const Icon = ICON_MAP[scheme.icon] || Landmark;
            return (
              <a
                key={scheme.id}
                href={scheme.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 w-[280px] sm:w-[300px] lg:w-auto snap-center
                           card p-5 sm:p-6 flex flex-col
                           hover:border-leaf-300 group
                           transition-all duration-200"
              >
                {/* Icon + title */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg
                                  bg-navy-50 text-navy-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-earth-700 leading-tight">
                    {scheme.name[locale]}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-sm text-earth-500 leading-relaxed flex-1 mb-4">
                  {scheme.description[locale]}
                </p>

                {/* Visit link */}
                <span className="inline-flex items-center gap-1 text-sm font-medium
                                 text-navy-600 group-hover:text-navy-700
                                 group-hover:underline underline-offset-2">
                  {t('schemes.visitPortal')}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

