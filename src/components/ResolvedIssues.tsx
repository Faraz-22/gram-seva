'use client';

/**
 * ResolvedIssues — horizontal carousel of before/after resolved complaint cards.
 * Builds trust by showing real outcomes (realistic placeholder data for now).
 */

import { useLanguage } from '@/context/LanguageContext';
import { CheckCircle, ArrowRight, Droplets, Zap, Route } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface ResolvedItem {
  id: string;
  sectorIcon: LucideIcon;
  sectorColor: string;
  title: { en: string; hi: string };
  location: { en: string; hi: string };
  daysToResolve: number;
  /** Placeholder colors representing before/after photos */
  beforeColor: string;
  afterColor: string;
}

const RESOLVED_ITEMS: ResolvedItem[] = [
  {
    id: 'res-1',
    sectorIcon: Droplets,
    sectorColor: 'text-navy-600',
    title: {
      en: 'Hand pump repaired in Ward 5',
      hi: 'वार्ड 5 में हैंडपंप की मरम्मत',
    },
    location: {
      en: 'Dhanrajpur GP, Phulwaria Block, Gopalganj',
      hi: 'धनराजपुर ग्रा.पं., फुलवरिया प्रखंड, गोपालगंज',
    },
    daysToResolve: 3,
    beforeColor: 'from-red-200 to-red-300',
    afterColor: 'from-leaf-200 to-leaf-300',
  },
  {
    id: 'res-2',
    sectorIcon: Route,
    sectorColor: 'text-earth-700',
    title: {
      en: 'Road potholes filled on NH-28 link road',
      hi: 'NH-28 लिंक रोड पर गड्ढे भरे गए',
    },
    location: {
      en: 'Barauli Block, Gopalganj',
      hi: 'बरौली प्रखंड, गोपालगंज',
    },
    daysToResolve: 5,
    beforeColor: 'from-amber-200 to-amber-300',
    afterColor: 'from-leaf-200 to-leaf-300',
  },
  {
    id: 'res-3',
    sectorIcon: Zap,
    sectorColor: 'text-amber-600',
    title: {
      en: 'Transformer replaced after 10-day outage',
      hi: '10 दिन की बिजली कटौती के बाद ट्रांसफॉर्मर बदला',
    },
    location: {
      en: 'Siwan District, Ward 12',
      hi: 'सीवान जिला, वार्ड 12',
    },
    daysToResolve: 4,
    beforeColor: 'from-red-200 to-red-300',
    afterColor: 'from-leaf-200 to-leaf-300',
  },
  {
    id: 'res-4',
    sectorIcon: Droplets,
    sectorColor: 'text-navy-600',
    title: {
      en: 'Open drain covered near primary school',
      hi: 'प्राथमिक विद्यालय के पास खुली नाली ढकी गई',
    },
    location: {
      en: 'Kuchaikote Block, Gopalganj',
      hi: 'कुचायकोट प्रखंड, गोपालगंज',
    },
    daysToResolve: 7,
    beforeColor: 'from-amber-200 to-amber-300',
    afterColor: 'from-leaf-200 to-leaf-300',
  },
];

export default function ResolvedIssues() {
  const { locale, t } = useLanguage();

  return (
    <section
      className="section-padding bg-earth-50"
      aria-labelledby="resolved-heading"
    >
      <div className="section-container">
        {/* Section heading */}
        <h2
          id="resolved-heading"
          className="text-2xl sm:text-3xl font-bold text-earth-700 text-center mb-8"
        >
          {t('resolved.title')}
        </h2>

        {/* Horizontal carousel */}
        <div
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory
                     scrollbar-hide pb-4
                     lg:grid lg:grid-cols-2 lg:overflow-visible lg:pb-0"
        >
          {RESOLVED_ITEMS.map((item) => {
            const SectorIcon = item.sectorIcon;
            return (
              <div
                key={item.id}
                className="flex-shrink-0 w-[320px] sm:w-[360px] lg:w-auto snap-center
                           card p-5 sm:p-6"
              >
                {/* Before / After images */}
                <div className="flex items-center gap-2 mb-4">
                  {/* Before */}
                  <div className="flex-1">
                    <p className="text-xs font-medium text-earth-500 mb-1 text-center">
                      {t('resolved.before')}
                    </p>
                    <div
                      className={`aspect-[4/3] rounded-lg bg-gradient-to-br ${item.beforeColor}
                                  flex items-center justify-center`}
                    >
                      <span className="text-3xl opacity-60">📷</span>
                    </div>
                  </div>

                  {/* Arrow */}
                  <ArrowRight
                    className="h-5 w-5 text-earth-400 flex-shrink-0 mt-5"
                    aria-hidden="true"
                  />

                  {/* After */}
                  <div className="flex-1">
                    <p className="text-xs font-medium text-earth-500 mb-1 text-center">
                      {t('resolved.after')}
                    </p>
                    <div
                      className={`aspect-[4/3] rounded-lg bg-gradient-to-br ${item.afterColor}
                                  flex items-center justify-center`}
                    >
                      <span className="text-3xl opacity-60">📷</span>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="flex items-start gap-2">
                  <SectorIcon
                    className={`h-5 w-5 mt-0.5 flex-shrink-0 ${item.sectorColor}`}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-sm font-semibold text-earth-700 leading-snug">
                      {item.title[locale]}
                    </h3>
                    <p className="text-xs text-earth-500 mt-1">
                      {item.location[locale]}
                    </p>
                  </div>
                </div>

                {/* Resolution badge */}
                <div className="mt-3 inline-flex items-center gap-1 px-3 py-1 rounded-full
                                bg-leaf-50 text-leaf-700 text-xs font-medium">
                  <CheckCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {t('resolved.resolvedIn')} {item.daysToResolve} {t('resolved.days')}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

