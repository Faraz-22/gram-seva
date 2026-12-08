'use client';

/**
 * /dashboard — Unified Role-Based Portal (Villager, Official, Admin).
 *
 * Includes a simple OTP Login / Role Switcher banner so citizens, officials,
 * and reviewers can test all three perspectives seamlessly.
 */

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import VillagerDashboard from '@/components/dashboards/VillagerDashboard';
import OfficialDashboard from '@/components/dashboards/OfficialDashboard';
import AdminDashboard from '@/components/dashboards/AdminDashboard';
import { useLanguage } from '@/context/LanguageContext';
import { useComplaints, type UserPersona } from '@/context/ComplaintsContext';
import { User, Briefcase, ShieldCheck, KeyRound, CheckCircle2 } from 'lucide-react';

export default function DashboardPage() {
  const { locale } = useLanguage();
  const { persona, setPersona } = useComplaints();

  const [phone, setPhone] = useState('9835210421');
  const [otpInput, setOtpInput] = useState('');
  const [otpRequested, setOtpRequested] = useState(false);
  const [authenticated, setAuthenticated] = useState(true); // Demo-ready with one-click OTP lock/unlock

  const ROLES: {
    id: UserPersona;
    label: { en: string; hi: string };
    desc: { en: string; hi: string };
    icon: React.ReactNode;
  }[] = [
    {
      id: 'villager',
      label: { en: 'Citizen / Villager', hi: 'नागरिक / ग्रामीण' },
      desc: { en: 'My Complaints & Profile', hi: 'मेरी शिकायतें एवं प्रोफ़ाइल' },
      icon: <User className="h-4 w-4" />,
    },
    {
      id: 'official',
      label: { en: 'Panchayat / Municipal Official', hi: 'पंचायत / नगर अधिकारी' },
      desc: { en: 'Assigned Issues & Field Updates', hi: 'सौंपी गई शिकायतें एवं कार्रवाई' },
      icon: <Briefcase className="h-4 w-4" />,
    },
    {
      id: 'admin',
      label: { en: 'District / State Admin', hi: 'जिला / राज्य एडमिन' },
      desc: { en: 'Analytics, Routing Table & LGD', hi: 'विश्लेषण, रूटिंग नियम एवं LGD' },
      icon: <ShieldCheck className="h-4 w-4" />,
    },
  ];

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-earth-50 py-8 sm:py-12">
        <div className="section-container space-y-6">
          {/* Header & Role Switcher */}
          <div className="card p-5 sm:p-6 bg-white space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-earth-800">
                  {locale === 'hi' ? 'जन आवाज़ — नियंत्रण एवं डैशबोर्ड' : 'Jan Awaaz — Role Dashboards'}
                </h1>
                <p className="text-sm text-earth-500 mt-1">
                  {locale === 'hi'
                    ? 'नागरिक, पंचायत/नगर अधिकारी, या एडमिन भूमिका चुनें'
                    : 'Switch between Citizen, Panchayat/Municipal Official, and Admin views'}
                </p>
              </div>

              {/* Compact OTP auth badge */}
              <div className="flex items-center gap-2 text-xs">
                {authenticated ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-leaf-50 text-leaf-700 font-semibold border border-leaf-200">
                    <CheckCircle2 className="h-4 w-4" />
                    OTP Verified (+91 {phone})
                    <button
                      type="button"
                      onClick={() => setAuthenticated(false)}
                      className="ml-2 underline text-earth-600 hover:text-earth-900"
                    >
                      Switch Account
                    </button>
                  </span>
                ) : null}
              </div>
            </div>

            {!authenticated ? (
              <div className="p-4 rounded-lg bg-earth-50 border border-earth-200 max-w-md space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-earth-800">
                  <KeyRound className="h-4 w-4 text-saffron-500" />
                  {locale === 'hi' ? 'मोबाइल OTP लॉगिन' : 'Mobile OTP Login'}
                </div>
                <div className="flex gap-2">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    maxLength={10}
                    placeholder="10-digit mobile"
                    className="flex-1 px-3 py-2 rounded border border-earth-300 text-sm bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setOtpRequested(true);
                      alert('Demo OTP sent: 123456');
                    }}
                    className="px-3 py-2 rounded bg-navy-600 text-white text-xs font-semibold"
                  >
                    Send OTP
                  </button>
                </div>
                {otpRequested && (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value)}
                      placeholder="Enter 123456"
                      maxLength={6}
                      className="flex-1 px-3 py-2 rounded border border-earth-300 text-sm bg-white font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (otpInput === '123456' || otpInput.length === 6) {
                          setAuthenticated(true);
                          setOtpRequested(false);
                          setOtpInput('');
                        } else {
                          alert('Enter 6-digit demo OTP: 123456');
                        }
                      }}
                      className="px-4 py-2 rounded bg-leaf-600 text-white text-xs font-semibold"
                    >
                      Verify
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Persona selector tabs */
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {ROLES.map((r) => {
                  const active = persona === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setPersona(r.id)}
                      className={`flex items-start gap-3 p-3.5 rounded-lg border-2 text-left transition-all ${
                        active
                          ? 'border-leaf-600 bg-leaf-50/70 shadow-sm'
                          : 'border-earth-200 bg-white hover:bg-earth-50'
                      }`}
                    >
                      <div
                        className={`p-2 rounded-md ${
                          active ? 'bg-leaf-600 text-white' : 'bg-earth-100 text-earth-600'
                        }`}
                      >
                        {r.icon}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-earth-800">
                          {r.label[locale]}
                        </div>
                        <div className="text-xs text-earth-500 mt-0.5">
                          {r.desc[locale]}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Active Dashboard Body */}
          {authenticated && (
            <div>
              {persona === 'villager' && <VillagerDashboard />}
              {persona === 'official' && <OfficialDashboard />}
              {persona === 'admin' && <AdminDashboard />}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

