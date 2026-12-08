'use client';

/**
 * Hero section — the first thing users see.
 *
 * - Headline + subline in the active language
 * - Two big CTAs: Report a Problem (saffron) and Track Complaint (green)
 * - Village illustration placeholder (SVG-ready container)
 * - Trust line with animated counter
 */

import { useLanguage } from '@/context/LanguageContext';
import { PenSquare, Search, ArrowRight } from 'lucide-react';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-leaf-50 via-white to-earth-50"
      aria-labelledby="hero-heading"
    >
      <div className="section-container section-padding">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* ── Text content ──────────────────────────── */}
          <div className="flex-1 text-center lg:text-left">
            <h1
              id="hero-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-earth-700
                         leading-tight tracking-tight"
            >
              {t('hero.headline')}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-earth-500 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {t('hero.subline')}
            </p>

            {/* ── CTA buttons ─────────────────────────── */}
            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4
                            justify-center lg:justify-start">
              <a href="#report" className="btn-primary text-base px-8 py-4 w-full sm:w-auto">
                <PenSquare className="h-5 w-5" aria-hidden="true" />
                {t('hero.reportBtn')}
              </a>
              <a href="#track" className="btn-secondary text-base px-8 py-4 w-full sm:w-auto">
                <Search className="h-5 w-5" aria-hidden="true" />
                {t('hero.trackBtn')}
              </a>
            </div>

            {/* ── Trust line ──────────────────────────── */}
            <p className="mt-6 text-sm text-earth-500 flex items-center gap-2
                          justify-center lg:justify-start">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full
                               bg-leaf-50 text-leaf-700 font-semibold text-xs">
                ✓ Active
              </span>
              {t('hero.trustLine')}
            </p>
          </div>

          {/* ── Illustration ──────────────────────────── */}
          <div className="flex-1 max-w-md lg:max-w-lg w-full">
            <div
              className="relative aspect-square rounded-2xl bg-gradient-to-br
                         from-leaf-100 via-saffron-50 to-navy-50
                         flex items-center justify-center overflow-hidden"
              aria-hidden="true"
            >
              {/* Stylized village scene using shapes and icons */}
              <div className="relative w-full h-full p-8">
                {/* Sun */}
                <div className="absolute top-8 right-10 w-16 h-16 rounded-full bg-saffron-200
                                opacity-80" />

                {/* Hills */}
                <div className="absolute bottom-0 left-0 right-0">
                  <svg viewBox="0 0 400 120" className="w-full" preserveAspectRatio="none">
                    <path d="M0,120 L0,80 Q50,20 100,60 Q150,100 200,50 Q250,10 300,40 Q350,70 400,30 L400,120 Z"
                          fill="#C8E6C9" opacity="0.6" />
                    <path d="M0,120 L0,90 Q80,40 160,70 Q240,100 320,55 Q360,35 400,50 L400,120 Z"
                          fill="#A5D6A7" opacity="0.5" />
                  </svg>
                </div>

                {/* Houses */}
                <div className="absolute bottom-16 left-8 flex gap-3">
                  <div className="w-12 h-14 bg-saffron-200 rounded-t-lg" />
                  <div className="w-10 h-10 bg-saffron-300 rounded-t-lg mt-4" />
                  <div className="w-14 h-12 bg-amber-100 rounded-t-lg mt-2" />
                </div>

                {/* Temple/Building */}
                <div className="absolute bottom-16 right-12">
                  <div className="w-4 h-8 bg-saffron-400 mx-auto rounded-t-full" />
                  <div className="w-16 h-14 bg-saffron-100 rounded-t-md" />
                </div>

                {/* Tree */}
                <div className="absolute bottom-16 left-1/2 -translate-x-1/2">
                  <div className="w-16 h-16 bg-leaf-400 rounded-full opacity-70" />
                  <div className="w-3 h-8 bg-amber-700 mx-auto -mt-2 rounded-b-sm" />
                </div>

                {/* Person with phone — center focal point */}
                <div className="absolute bottom-20 left-1/2 translate-x-6">
                  <div className="w-8 h-8 bg-navy-300 rounded-full" /> {/* head */}
                  <div className="w-10 h-14 bg-navy-200 rounded-t-lg -mt-1 mx-auto" /> {/* body */}
                  <div className="w-4 h-5 bg-white border border-navy-300 rounded-sm
                                  absolute -right-3 top-4 shadow-sm" /> {/* phone */}
                </div>

                {/* Fields */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-leaf-200 opacity-50" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1440 50" className="w-full" preserveAspectRatio="none">
          <path
            d="M0,30 C360,50 720,10 1080,30 C1260,40 1380,25 1440,30 L1440,50 L0,50 Z"
            fill="#FAFAF5"
          />
        </svg>
      </div>
    </section>
  );
}

