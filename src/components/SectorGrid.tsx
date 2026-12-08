'use client';

/**
 * SectorGrid — 14 icon cards arranged in a responsive CSS grid.
 *
 * 2 columns mobile → 3 tablet → 5 desktop.
 * Tapping a card scrolls to the complaint form with that sector preselected.
 * Each card has a large icon, label in the active language, and tinted background.
 */

import { useLanguage } from '@/context/LanguageContext';
import { sectors } from '@/data/sectors';
import {
  Briefcase,
  Droplets,
  Home,
  Route,
  Wheat,
  HeartPulse,
  GraduationCap,
  Zap,
  HandHeart,
  Landmark,
  TreePine,
  Beef,
  Shield,
  ClipboardList,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/** Map sector icon name strings to actual Lucide components */
const ICON_MAP: Record<string, LucideIcon> = {
  Briefcase,
  Droplets,
  Home,
  Route,
  Wheat,
  HeartPulse,
  GraduationCap,
  Zap,
  HandHeart,
  Landmark,
  TreePine,
  Beef,
  Shield,
  ClipboardList,
};

export default function SectorGrid() {
  const { locale, t } = useLanguage();

  const handleSectorClick = (sectorId: string) => {
    // Scroll to the complaint form section
    const formSection = document.getElementById('report');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
    // In Phase 4, this will pre-select the sector in the form.
    // For now, we store the intent in sessionStorage so the form can read it.
    try {
      sessionStorage.setItem('preselected-sector', sectorId);
    } catch {
      // sessionStorage unavailable
    }
  };

  return (
    <section
      id="sectors"
      className="section-padding bg-white"
      aria-labelledby="sectors-heading"
    >
      <div className="section-container">
        {/* Section heading */}
        <div className="text-center mb-10">
          <h2
            id="sectors-heading"
            className="text-2xl sm:text-3xl font-bold text-earth-700"
          >
            {t('sectors.title')}
          </h2>
          <p className="mt-2 text-base text-earth-500">
            {t('sectors.subtitle')}
          </p>
        </div>

        {/* Grid of sector cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {sectors.map((sector) => {
            const Icon = ICON_MAP[sector.icon] || ClipboardList;
            return (
              <button
                key={sector.id}
                onClick={() => handleSectorClick(sector.id)}
                className={`group flex flex-col items-center justify-center text-center
                           p-4 sm:p-5 rounded-lg border border-earth-200
                           bg-white shadow-card
                           hover:shadow-card-hover hover:border-leaf-300
                           active:scale-[0.97]
                           transition-all duration-200
                           min-h-[140px] sm:min-h-[160px]
                           focus-visible:ring-2 focus-visible:ring-offset-2
                           focus-visible:ring-leaf-600`}
                aria-label={sector.name[locale]}
              >
                {/* Icon container */}
                <div
                  className={`flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16
                              rounded-xl ${sector.colorClass} mb-3
                              group-hover:scale-105 transition-transform duration-200`}
                >
                  <Icon
                    className={`h-7 w-7 sm:h-8 sm:w-8 ${sector.iconColorClass}`}
                    aria-hidden="true"
                  />
                </div>

                {/* Sector name */}
                <span className="text-xs sm:text-sm font-semibold text-earth-700 leading-tight">
                  {sector.name[locale]}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

