'use client';

/**
 * NotificationCenter — Simulated SMS / WhatsApp / System alert drawer
 * triggered from the Navbar bell icon.
 */

import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useComplaints } from '@/context/ComplaintsContext';
import { Bell, MessageSquare, Smartphone, CheckCheck } from 'lucide-react';

export default function NotificationCenter() {
  const { locale } = useLanguage();
  const { notifications, unreadCount, markAllNotificationsRead } = useComplaints();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  return (
    <div className="relative" ref={panelRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="relative flex items-center justify-center w-11 h-11 rounded-md
                   hover:bg-earth-100 transition-colors"
        aria-label={locale === 'hi' ? 'सूचनाएं' : 'Notifications'}
        aria-expanded={open}
      >
        <Bell className="h-5 w-5 text-earth-700" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1
                           rounded-full bg-saffron-500 text-white text-[10px] font-bold
                           flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div
          className="absolute right-0 mt-2 w-80 sm:w-96 max-h-[70vh] overflow-y-auto
                     bg-white rounded-xl shadow-modal border border-earth-200 z-50 p-4 space-y-3"
          role="region"
          aria-label="Notifications log"
        >
          <div className="flex items-center justify-between border-b border-earth-200 pb-2.5">
            <div>
              <h3 className="text-sm font-bold text-earth-800">
                {locale === 'hi' ? 'SMS / WhatsApp अलर्ट लॉग' : 'SMS / WhatsApp Alerts'}
              </h3>
              <p className="text-[11px] text-earth-500">
                {locale === 'hi' ? 'सिम्युलेटेड सूचना लॉग' : 'Simulated gateway log'}
              </p>
            </div>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="inline-flex items-center gap-1 text-xs font-semibold text-leaf-700 hover:underline"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                {locale === 'hi' ? 'सभी पढ़ा मानें' : 'Mark read'}
              </button>
            )}
          </div>

          {notifications.length === 0 ? (
            <p className="text-xs text-earth-500 py-6 text-center">
              {locale === 'hi' ? 'कोई नई सूचना नहीं' : 'No notifications yet'}
            </p>
          ) : (
            <ul className="space-y-2.5">
              {notifications.slice(0, 12).map((n) => (
                <li
                  key={n.id}
                  className={`p-3 rounded-lg border text-xs space-y-1 ${
                    n.read
                      ? 'bg-earth-50/50 border-earth-200'
                      : 'bg-leaf-50/50 border-leaf-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 font-bold text-earth-800">
                      {n.channel === 'WhatsApp' ? (
                        <MessageSquare className="h-3.5 w-3.5 text-leaf-600" />
                      ) : (
                        <Smartphone className="h-3.5 w-3.5 text-navy-600" />
                      )}
                      {n.channel} • {n.title[locale]}
                    </span>
                    <span className="text-[10px] text-earth-400">{n.timestamp}</span>
                  </div>
                  <p className="text-earth-600 leading-relaxed">{n.message[locale]}</p>
                  <p className="text-[10px] text-earth-500 font-mono">
                    To: {n.recipient}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

