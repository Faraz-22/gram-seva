'use client';

/**
 * HelpStrip — full-width call-to-action bar for helpline and WhatsApp.
 * High-contrast saffron background. Click-to-call and click-to-chat buttons.
 */

import { useLanguage } from '@/context/LanguageContext';
import { Phone, MessageCircle } from 'lucide-react';

export default function HelpStrip() {
  const { t } = useLanguage();

  return (
    <section
      id="contact"
      className="bg-saffron-500 text-white"
      aria-labelledby="help-heading"
    >
      <div className="section-container py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Left: heading + hours */}
          <div className="text-center sm:text-left">
            <h2
              id="help-heading"
              className="text-xl sm:text-2xl font-bold"
            >
              🆘 {t('help.title')}
            </h2>
            <p className="mt-1 text-sm text-white/80">
              {t('help.hours')}
            </p>
          </div>

          {/* Right: action buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            {/* Call Helpline */}
            <a
              href={`tel:${t('help.phone')}`}
              className="inline-flex items-center gap-2 px-6 py-3
                         bg-white text-saffron-700 font-semibold rounded-md
                         shadow-button hover:bg-earth-50 transition-colors
                         min-h-touch w-full sm:w-auto justify-center"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              {t('help.callBtn')}: {t('help.phone')}
            </a>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/911800345012?text=Help`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3
                         bg-leaf-600 text-white font-semibold rounded-md
                         shadow-button hover:bg-leaf-700 transition-colors
                         min-h-touch w-full sm:w-auto justify-center"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              {t('help.whatsappBtn')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

