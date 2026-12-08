'use client';

/**
 * NoticesSection — Public Panchayat & Municipal announcements (#notices).
 */

import { useLanguage } from '@/context/LanguageContext';
import { Bell, Calendar, MapPin } from 'lucide-react';

const NOTICES = [
  {
    id: 'not-1',
    date: '14 Nov 2026',
    type: { en: 'Gram Sabha', hi: 'ग्राम सभा' },
    area: { en: 'Dhanrajpur GP, Gopalganj', hi: 'धनराजपुर ग्रा.पं., गोपालगंज' },
    title: {
      en: 'Special Gram Sabha for MGNREGA Social Audit & Jal Jeevan review',
      hi: 'मनरेगा सामाजिक अंकेक्षण और जल जीवन समीक्षा हेतु विशेष ग्राम सभा',
    },
  },
  {
    id: 'not-2',
    date: '16 Nov 2026',
    type: { en: 'Health Camp', hi: 'स्वास्थ्य शिविर' },
    area: { en: 'Kanti PHC, Muzaffarpur', hi: 'कांटी PHC, मुजफ्फरपुर' },
    title: {
      en: 'Free maternal & child immunization drive at Sub-Centre Ward 1–6',
      hi: 'वार्ड 1–6 उप-केंद्र पर निःशुल्क मातृ एवं शिशु टीकाकरण अभियान',
    },
  },
  {
    id: 'not-3',
    date: '18 Nov 2026',
    type: { en: 'Nagar Nikay', hi: 'नगर निकाय' },
    area: { en: 'Patna Municipal Corp. (Ward 22)', hi: 'पटना नगर निगम (वार्ड 22)' },
    title: {
      en: 'Door-to-door drain desilting & fogging schedule for Kankarbagh circle',
      hi: 'कंकड़बाग अंचल में नाला उड़ाही एवं फॉगिंग का साप्ताहिक कार्यक्रम',
    },
  },
];

export default function NoticesSection() {
  const { locale } = useLanguage();

  return (
    <section
      id="notices"
      className="section-padding bg-earth-50 border-t border-earth-200"
      aria-labelledby="notices-heading"
    >
      <div className="section-container">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-amber-50 text-amber-600">
              <Bell className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 id="notices-heading" className="text-2xl font-bold text-earth-700">
                {locale === 'hi' ? 'सार्वजनिक सूचनाएं एवं शिविर' : 'Public Notices & Camps'}
              </h2>
              <p className="text-sm text-earth-500">
                {locale === 'hi'
                  ? 'ग्राम सभा बैठकें, स्वास्थ्य शिविर और नगर निगम घोषणाएं'
                  : 'Gram Sabha meetings, health camps, and municipal schedules'}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {NOTICES.map((n) => (
            <article key={n.id} className="card p-5 flex flex-col justify-between bg-white">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-leaf-50 text-leaf-700 text-xs font-semibold">
                    {n.type[locale]}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-earth-500">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {n.date}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-earth-800 leading-snug mb-3">
                  {n.title[locale]}
                </h3>
              </div>
              <p className="text-xs text-earth-500 flex items-center gap-1 pt-2 border-t border-earth-100">
                <MapPin className="h-3.5 w-3.5 text-saffron-500 shrink-0" aria-hidden="true" />
                {n.area[locale]}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

