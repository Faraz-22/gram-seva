'use client';

/**
 * Navbar — sticky top navigation bar.
 *
 * Desktop: full horizontal nav links + language switcher + login button.
 * Mobile:  logo + language switcher + hamburger → full-screen slide-in drawer.
 *
 * All text comes from i18n translations. Large tap targets (48px min).
 */

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import NotificationCenter from './NotificationCenter';
import {
  Menu,
  X,
  Home,
  PenSquare,
  Search,
  FolderOpen,
  Landmark,
  Bell,
  Phone,
  LogIn,
  ChevronDown,
} from 'lucide-react';

/** Navigation link definition */
interface NavLink {
  key: string;      // translation key under "nav.*"
  href: string;
  icon: React.ReactNode;
  isDropdown?: boolean;
}

const NAV_LINKS: NavLink[] = [
  { key: 'home',    href: '#',          icon: <Home className="h-5 w-5" /> },
  { key: 'report',  href: '#report',    icon: <PenSquare className="h-5 w-5" /> },
  { key: 'track',   href: '#track',     icon: <Search className="h-5 w-5" /> },
  { key: 'sectors', href: '#sectors',   icon: <FolderOpen className="h-5 w-5" />, isDropdown: true },
  { key: 'schemes', href: '#schemes',   icon: <Landmark className="h-5 w-5" /> },
  { key: 'notices', href: '#notices',   icon: <Bell className="h-5 w-5" /> },
  { key: 'contact', href: '#contact',   icon: <Phone className="h-5 w-5" /> },
  { key: 'home',    href: '/',          icon: <Home className="h-5 w-5" /> },
  { key: 'report',  href: '/#report',   icon: <PenSquare className="h-5 w-5" /> },
  { key: 'track',   href: '/#track',    icon: <Search className="h-5 w-5" /> },
  { key: 'sectors', href: '/#sectors',  icon: <FolderOpen className="h-5 w-5" />, isDropdown: true },
  { key: 'schemes', href: '/#schemes',  icon: <Landmark className="h-5 w-5" /> },
  { key: 'notices', href: '/#notices',  icon: <Bell className="h-5 w-5" /> },
  { key: 'contact', href: '/#contact',  icon: <Phone className="h-5 w-5" /> },
];

export default function Navbar() {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add shadow to navbar on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      {/* ── Skip-to-content link (accessibility) ──────── */}
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header
        className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm
                     transition-shadow duration-200
                     ${scrolled ? 'shadow-md' : 'shadow-sm'}`}
      >
        <nav
          className="section-container flex items-center justify-between h-16 lg:h-18"
          aria-label="Main navigation"
        >
          {/* ── Logo ──────────────────────────────────── */}
          <a href="#" className="flex items-center gap-2 shrink-0" aria-label="Jan Awaaz Bihar — Home">
          <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="Jan Awaaz Bihar — Home">
            {/* Inline SVG logo: stylized lamp / diya */}
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-leaf-600">
              <Landmark className="h-6 w-6 text-white" aria-hidden="true" />
            </div>
            <div className="hidden sm:block leading-tight">
              <span className="block text-base font-bold text-earth-700">
                Jan Awaaz
              </span>
              <span className="block text-xs font-medium text-earth-500">
                Bihar
              </span>
            </div>
          </a>
          </Link>

          {/* ── Desktop nav links ─────────────────────── */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.key}>
                <a
                  href={link.href}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-md
                             text-sm font-medium text-earth-700
                             hover:bg-earth-100 hover:text-leaf-700
                             transition-colors duration-150
                             min-h-touch"
                >
                  {t(`nav.${link.key}`)}
                  {link.isDropdown && (
                    <ChevronDown className="h-4 w-4 text-earth-400" aria-hidden="true" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* ── Right side: language switcher + login + hamburger ── */}
          {/* ── Right side: notifications + language switcher + login + hamburger ── */}
          <div className="flex items-center gap-2 sm:gap-3">
            <NotificationCenter />
            <LanguageSwitcher />

            {/* Login button — desktop only */}
            <a href="#login" className="hidden lg:inline-flex btn-outline text-sm py-2 px-4">
            {/* Login / Dashboards button — desktop only */}
            <Link href="/dashboard" className="hidden lg:inline-flex btn-outline text-sm py-2 px-4">
              <LogIn className="h-4 w-4" aria-hidden="true" />
              {t('nav.loginRegister')}
            </a>
            </Link>

            {/* Hamburger — mobile & tablet */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden flex items-center justify-center w-12 h-12
                         rounded-md hover:bg-earth-100 transition-colors"
              aria-label={t('nav.menu')}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              <Menu className="h-6 w-6 text-earth-700" />
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile menu — full-screen overlay ─────────── */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[60] bg-white flex flex-col animate-slide-up"
          role="dialog"
          aria-modal="true"
          aria-label={t('nav.menu')}
        >
          {/* Close button row */}
          <div className="flex items-center justify-between px-4 h-16 border-b border-earth-200">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-leaf-600">
                <Landmark className="h-6 w-6 text-white" aria-hidden="true" />
              </div>
              <span className="text-base font-bold text-earth-700">Jan Awaaz Bihar</span>
            </div>
            <button
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-12 h-12
                         rounded-md hover:bg-earth-100 transition-colors"
              aria-label={t('nav.close')}
            >
              <X className="h-6 w-6 text-earth-700" />
            </button>
          </div>

          {/* Links */}
          <nav className="flex-1 overflow-y-auto px-4 py-6">
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 px-4 py-3.5 rounded-lg
                               text-base font-medium text-earth-700
                               hover:bg-earth-100 transition-colors
                               min-h-touch"
                  >
                    <span className="text-earth-400">{link.icon}</span>
                    {t(`nav.${link.key}`)}
                  </a>
                </li>
              ))}
            </ul>

            {/* Entry point tabs: Rural / Urban */}
            <div className="mt-8 pt-6 border-t border-earth-200">
              <p className="text-sm font-medium text-earth-500 mb-3 px-4">
                {t('nav.rural')} / {t('nav.urban')}
              </p>
              <div className="flex gap-2 px-4">
                <button className="flex-1 py-3 rounded-lg bg-leaf-50 text-leaf-700
                                   font-semibold text-sm border-2 border-leaf-200
                                   hover:bg-leaf-100 transition-colors min-h-touch">
                  🏡 {t('nav.rural')}
                </button>
                <button className="flex-1 py-3 rounded-lg bg-navy-50 text-navy-700
                                   font-semibold text-sm border-2 border-navy-200
                                   hover:bg-navy-100 transition-colors min-h-touch">
                  🏙️ {t('nav.urban')}
                </button>
              </div>
            </div>
          </nav>

          {/* Login at bottom */}
          <div className="px-4 py-4 border-t border-earth-200">
            <a
              href="#login"
            <Link
              href="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="btn-outline w-full justify-center"
            >
              <LogIn className="h-5 w-5" aria-hidden="true" />
              {t('nav.loginRegister')}
            </a>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

