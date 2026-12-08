'use client';

/**
 * LiveStats — full-width band with three animated counters.
 *
 * Counters animate (count-up) when the section scrolls into view
 * using the Intersection Observer API. Numbers are currently
 * hard-coded; in Phase 5 these will come from the database.
 */

import { useLanguage } from '@/context/LanguageContext';
import { useEffect, useRef, useState } from 'react';
import { BarChart3, CheckCircle, Clock } from 'lucide-react';

interface StatItem {
  icon: React.ReactNode;
  countKey: string;
  labelKey: string;
  suffix?: string;
  suffixKey?: string;
}

const STAT_ITEMS: StatItem[] = [
  {
    icon: <BarChart3 className="h-8 w-8" />,
    countKey: 'raisedCount',
    labelKey: 'raisedLabel',
  },
  {
    icon: <CheckCircle className="h-8 w-8" />,
    countKey: 'resolvedCount',
    labelKey: 'resolvedLabel',
    suffixKey: 'resolvedPercent',
  },
  {
    icon: <Clock className="h-8 w-8" />,
    countKey: 'avgTimeCount',
    labelKey: 'avgTimeLabel',
  },
];

/** Animate a number from 0 to target over duration ms */
function useCountUp(target: number, shouldStart: boolean, duration = 1500): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;

    let startTime: number;
    let rafId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease-out curve
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, shouldStart, duration]);

  return value;
}

/** Format number with commas (Indian-style) */
function formatNumber(n: number): string {
  return n.toLocaleString('en-IN');
}

export default function LiveStats() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  // Observe when section enters viewport
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const raised   = useCountUp(12450, visible);
  const resolved = useCountUp(9832, visible);
  const avgDays  = useCountUp(42, visible); // We'll divide by 10 to get 4.2

  return (
    <section
      ref={sectionRef}
      className="bg-navy-700 text-white"
      aria-labelledby="stats-heading"
    >
      <h2 id="stats-heading" className="sr-only">
        Live Statistics
      </h2>

      <div className="section-container py-10 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-4 text-center">
          {/* Complaints Raised */}
          <div className="flex flex-col items-center gap-2">
            <BarChart3 className="h-8 w-8 text-leaf-300 mb-1" aria-hidden="true" />
            <span className="text-3xl sm:text-4xl font-bold tabular-nums">
              {formatNumber(raised)}
            </span>
            <span className="text-sm text-white/80 font-medium">
              {t('stats.raisedLabel')}
            </span>
          </div>

          {/* Resolved */}
          <div className="flex flex-col items-center gap-2">
            <CheckCircle className="h-8 w-8 text-leaf-300 mb-1" aria-hidden="true" />
            <span className="text-3xl sm:text-4xl font-bold tabular-nums">
              {formatNumber(resolved)}
              <span className="text-lg font-normal text-white/70 ml-2">
                {t('stats.resolvedPercent')}
              </span>
            </span>
            <span className="text-sm text-white/80 font-medium">
              {t('stats.resolvedLabel')}
            </span>
          </div>

          {/* Avg Resolution Time */}
          <div className="flex flex-col items-center gap-2">
            <Clock className="h-8 w-8 text-saffron-300 mb-1" aria-hidden="true" />
            <span className="text-3xl sm:text-4xl font-bold tabular-nums">
              {(avgDays / 10).toFixed(1)}
            </span>
            <span className="text-sm text-white/80 font-medium">
              {t('stats.avgTimeLabel')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

