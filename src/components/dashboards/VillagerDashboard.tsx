'use client';

/**
 * VillagerDashboard — Citizen view ("My Complaints" & "My Profile").
 */

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useComplaints } from '@/context/ComplaintsContext';
import { sectors } from '@/data/sectors';
import {
  FileText,
  User,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Star,
  PlusCircle,
  MapPin,
} from 'lucide-react';

export default function VillagerDashboard() {
  const { locale } = useLanguage();
  const { complaints, rateComplaint, escalateComplaint } = useComplaints();
  const [tab, setTab] = useState<'complaints' | 'profile'>('complaints');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Demo villager phone: 9835210421 (or show all non-seed newly created ones too)
  const myComplaints = complaints.filter(
    (c) =>
      c.citizenMobile === '9835210421' ||
      !c.id.startsWith('JAB-2026-1042') ||
      c.id === 'JAB-2026-10421'
  );

  const visible =
    filterStatus === 'all'
      ? myComplaints
      : myComplaints.filter((c) => c.status === filterStatus);

  return (
    <div className="space-y-6">
      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex bg-earth-100 p-1 rounded-lg">
          <button
            type="button"
            onClick={() => setTab('complaints')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-colors ${
              tab === 'complaints'
                ? 'bg-white text-leaf-700 shadow-sm'
                : 'text-earth-600 hover:text-earth-800'
            }`}
          >
            <FileText className="h-4 w-4" />
            {locale === 'hi' ? 'मेरी शिकायतें' : 'My Complaints'} ({myComplaints.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('profile')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-colors ${
              tab === 'profile'
                ? 'bg-white text-leaf-700 shadow-sm'
                : 'text-earth-600 hover:text-earth-800'
            }`}
          >
            <User className="h-4 w-4" />
            {locale === 'hi' ? 'मेरी प्रोफ़ाइल' : 'My Profile'}
          </button>
        </div>

        <Link href="/#report" className="btn-primary text-sm py-2.5 px-4">
          <PlusCircle className="h-4 w-4" />
          {locale === 'hi' ? 'नई शिकायत दर्ज करें' : 'New Complaint'}
        </Link>
      </div>

      {tab === 'complaints' ? (
        <div className="space-y-4">
          {/* Status filter pills */}
          <div className="flex flex-wrap gap-2">
            {(['all', 'assigned', 'in_progress', 'escalated', 'resolved'] as const).map(
              (st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setFilterStatus(st)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    filterStatus === st
                      ? 'bg-leaf-600 text-white border-leaf-600'
                      : 'bg-white text-earth-700 border-earth-200 hover:bg-earth-100'
                  }`}
                >
                  {st.replace('_', ' ').toUpperCase()}
                </button>
              )
            )}
          </div>

          {visible.length === 0 ? (
            <div className="card p-8 text-center text-earth-500">
              {locale === 'hi'
                ? 'इस श्रेणी में कोई शिकायत नहीं है।'
                : 'No complaints found in this filter.'}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {visible.map((c) => {
                const sec = sectors.find((s) => s.id === c.sectorId);
                return (
                  <div key={c.id} className="card p-5 space-y-3 bg-white">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs font-bold text-navy-700 bg-navy-50 px-2 py-0.5 rounded">
                            {c.id}
                          </span>
                          <span className="text-xs font-medium text-earth-500">
                            {sec?.name[locale]}
                          </span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-earth-100 text-earth-700 font-semibold">
                            {c.status.replace('_', ' ')}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-earth-800">{c.title}</h3>
                      </div>
                      <span className="text-xs text-earth-500 font-mono">{c.createdAt}</span>
                    </div>

                    <p className="text-sm text-earth-600">{c.description}</p>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-earth-100 text-xs">
                      <div className="flex items-center gap-3 text-earth-500">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-leaf-600" />
                          {c.location.districtName[locale]} • {c.location.gpOrWardName[locale]}
                        </span>
                        <span>
                          {locale === 'hi' ? 'अधिकारी:' : 'Officer:'}{' '}
                          <strong className="text-earth-700">{c.assignedRole[locale]}</strong>
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {c.status === 'resolved' ? (
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => rateComplaint(c.id, star)}
                                aria-label={`Rate ${star}`}
                              >
                                <Star
                                  className={`h-4 w-4 ${
                                    (c.rating ?? 0) >= star
                                      ? 'fill-amber-500 text-amber-500'
                                      : 'text-earth-300'
                                  }`}
                                />
                              </button>
                            ))}
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              escalateComplaint(
                                c.id,
                                'Requested escalation from Villager Dashboard',
                                'Citizen'
                              )
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-saffron-50 text-saffron-700 border border-saffron-200 font-semibold hover:bg-saffron-100"
                          >
                            <AlertTriangle className="h-3 w-3" />
                            {locale === 'hi' ? 'अग्रसारित करें' : 'Escalate'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="card p-6 bg-white max-w-xl space-y-4">
          <h3 className="text-lg font-bold text-earth-800">
            {locale === 'hi' ? 'नागरिक प्रोफ़ाइल (डेमो)' : 'Citizen Profile (Demo)'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="block text-xs text-earth-500">Name</span>
              <span className="font-semibold text-earth-800">Ramesh Prasad</span>
            </div>
            <div>
              <span className="block text-xs text-earth-500">Verified Mobile (OTP)</span>
              <span className="font-semibold text-earth-800 font-mono">+91 98352-10421</span>
            </div>
            <div>
              <span className="block text-xs text-earth-500">Default Area Type</span>
              <span className="font-semibold text-leaf-700">Gram Panchayat (Rural)</span>
            </div>
            <div>
              <span className="block text-xs text-earth-500">LGD Location</span>
              <span className="font-semibold text-earth-800">
                Dhanrajpur GP, Phulwaria, Gopalganj (BR)
              </span>
            </div>
          </div>
          <div className="p-3 rounded bg-leaf-50 border border-leaf-200 text-xs text-leaf-800 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>
              {locale === 'hi'
                ? 'SMS एवं WhatsApp अलर्ट आपके सत्यापित नंबर पर सक्रिय हैं।'
                : 'SMS & WhatsApp status alerts are enabled for your verified mobile number.'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

