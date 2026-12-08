'use client';

/**
 * Footer — site-wide footer with links, portals, social, language switcher,
 * and the mandatory disclaimer.
 */

import { useLanguage } from '@/context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import { Landmark, ExternalLink, Mail, Phone } from 'lucide-react';

/** Official portals linked in the footer */
const PORTAL_LINKS = [
  { name: 'eGramSwaraj', url: 'https://egramswaraj.gov.in' },
  { name: 'MGNREGA',     url: 'https://nrega.nic.in' },
  { name: 'Jal Jeevan',  url: 'https://jaljeevanmission.gov.in' },
  { name: 'PMAY-G',      url: 'https://pmayg.nic.in' },
  { name: 'PM-KISAN',    url: 'https://pmkisan.gov.in' },
  { name: 'CPGRAMS',     url: 'https://pgportal.gov.in' },
];

/** Social media links (placeholder URLs) */
const SOCIAL_LINKS = [
  { name: 'Facebook',  icon: 'f', url: '#' },
  { name: 'X',         icon: '𝕏', url: '#' },
  { name: 'YouTube',   icon: '▶', url: '#' },
  { name: 'Instagram', icon: '📷', url: '#' },
];

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-earth-700 text-white" role="contentinfo">
      <div className="section-container pt-12 pb-6">
        {/* ── Top row: Logo + links + portals ─────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: Logo and description */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-leaf-600">
                <Landmark className="h-6 w-6 text-white" aria-hidden="true" />
              </div>
              <div>
                <span className="block text-base font-bold">Jan Awaaz</span>
                <span className="block text-xs text-white/70">Bihar</span>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              A citizen platform to report, track, and resolve local civic issues
              in Bihar — rural and urban.
            </p>
          </div>

          {/* Column 2: Quick links */}
          <div>
            <h3 className="text-sm font-semibold text-white/90 uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {['about', 'privacy', 'terms', 'contact'].map((key) => (
                <li key={key}>
                  <a
                    href={`#${key}`}
                    className="text-sm text-white/70 hover:text-white
                               transition-colors"
                  >
                    {t(`footer.${key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Official portals */}
          <div>
            <h3 className="text-sm font-semibold text-white/90 uppercase tracking-wider mb-4">
              {t('footer.portalsTitle')}
            </h3>
            <ul className="space-y-2">
              {PORTAL_LINKS.map((portal) => (
                <li key={portal.name}>
                  <a
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-white/70
                               hover:text-white transition-colors"
                  >
                    {portal.name}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact + social */}
          <div>
            <h3 className="text-sm font-semibold text-white/90 uppercase tracking-wider mb-4">
              {t('footer.helpline')}
            </h3>
            <div className="space-y-3 mb-6">
              <a
                href={`tel:${t('help.phone')}`}
                className="flex items-center gap-2 text-sm text-white/70
                           hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {t('help.phone')}
              </a>
              <a
                href={`mailto:${t('footer.email')}`}
                className="flex items-center gap-2 text-sm text-white/70
                           hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {t('footer.email')}
              </a>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-9 h-9 rounded-full
                             bg-white/10 text-white/80 hover:bg-white/20
                             hover:text-white transition-colors text-sm"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ── Divider ─────────────────────────────────── */}
        <hr className="my-8 border-white/10" />

        {/* ── Bottom row ──────────────────────────────── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Language switcher */}
          <LanguageSwitcher />

          {/* Copyright */}
          <p className="text-xs text-white/60 text-center">
            {t('footer.copyright')}
          </p>
        </div>

        {/* ── Disclaimer ──────────────────────────────── */}
        <div className="mt-6 p-4 rounded-md bg-white/5 border border-white/10">
          <p className="text-xs text-white/60 text-center leading-relaxed">
            ⚠️ {t('footer.disclaimer')}
          </p>
        </div>
      </div>
    </footer>
  );
}

