'use client';

/**
 * HowItWorks — 4-step horizontal process strip.
 *
 * Mobile: horizontal scroll with snap.
 * Desktop: 4 equal columns with connecting dotted line.
 */

import { useLanguage } from '@/context/LanguageContext';
import { FolderOpen, PenSquare, MapPin, UserCheck } from 'lucide-react';

const STEPS = [
  { icon: FolderOpen, tKey: 'step1', color: 'bg-saffron-50 text-saffron-500' },
  { icon: PenSquare,  tKey: 'step2', color: 'bg-navy-50 text-navy-600' },
  { icon: MapPin,     tKey: 'step3', color: 'bg-leaf-50 text-leaf-600' },
  { icon: UserCheck,  tKey: 'step4', color: 'bg-amber-50 text-amber-600' },
];

export default function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-earth-50" aria-labelledby="how-it-works-heading">
      <div className="section-container">
        {/* Section heading */}
        <h2
          id="how-it-works-heading"
          className="text-2xl sm:text-3xl font-bold text-earth-700 text-center"
        >
          {t('howItWorks.title')}
        </h2>

        {/* Steps row */}
        <div
          className="mt-10 flex gap-4 overflow-x-auto snap-x snap-mandatory
                     scrollbar-hide pb-4 lg:pb-0
                     lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible"
        >
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.tKey}
                className="relative flex-shrink-0 w-[70vw] sm:w-[45vw] lg:w-auto
                           snap-center flex flex-col items-center text-center p-6"
              >
                {/* Step number badge */}
                <div
                  className="flex items-center justify-center w-8 h-8 rounded-full
                             bg-leaf-600 text-white text-sm font-bold mb-4"
                  aria-hidden="true"
                >
                  {idx + 1}
                </div>

                {/* Icon container */}
                <div
                  className={`flex items-center justify-center w-16 h-16 rounded-xl
                              ${step.color} mb-4`}
                >
                  <Icon className="h-8 w-8" aria-hidden="true" />
                </div>

                {/* Title */}
                <h3 className="text-base font-semibold text-earth-700 mb-2">
                  {t(`howItWorks.${step.tKey}Title`)}
                </h3>

                {/* Description */}
                <p className="text-sm text-earth-500 leading-relaxed max-w-[240px]">
                  {t(`howItWorks.${step.tKey}Desc`)}
                </p>

                {/* Connecting dotted line (desktop only, not on last step) */}
                {idx < STEPS.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-[72px] -right-3 w-6
                               border-t-2 border-dashed border-earth-300"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

