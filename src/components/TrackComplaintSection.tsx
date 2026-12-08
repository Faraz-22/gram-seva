'use client';

/**
 * TrackComplaintSection — Public tracking by Complaint ID or Mobile Number.
 *
 * Privacy-first:
 * - Public tracking hides citizen phone number and exact GPS coordinates.
 * - Shows administrative unit (District > Block/ULB > GP/Ward), current assigned role,
 *   full status timeline, and citizen actions (Escalate, Rate, Reopen).
 */

import { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useComplaints, type ComplaintRecord } from '@/context/ComplaintsContext';
import { sectors } from '@/data/sectors';
import {
  Search,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowUpRight,
  Star,
  Lock,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';

const STATUS_BADGE: Record<
  ComplaintRecord['status'],
  { en: string; hi: string; cls: string }
> = {
  received: {
    en: 'Received',
    hi: 'प्राप्त',
    cls: 'bg-navy-50 text-navy-700 border-navy-200',
  },
  assigned: {
    en: 'Assigned',
    hi: 'अधिकारी को सौंपा गया',
    cls: 'bg-navy-50 text-navy-800 border-navy-200',
  },
  in_progress: {
    en: 'In Progress',
    hi: 'कार्य प्रगति पर',
    cls: 'bg-saffron-50 text-saffron-700 border-saffron-200',
  },
  escalated: {
    en: 'Escalated',
    hi: 'उच्च अधिकारी को अग्रसारित',
    cls: 'bg-danger-50 text-danger-700 border-danger-200',
  },
  resolved: {
    en: 'Resolved',
    hi: 'समाधान हुआ',
    cls: 'bg-leaf-50 text-leaf-700 border-leaf-200',
  },
};

export default function TrackComplaintSection() {
  const { locale } = useLanguage();
  const { complaints, escalateComplaint, rateComplaint, reopenComplaint } =
    useComplaints();

  const [query, setQuery] = useState('JAB-2026-10421');
  const [selectedId, setSelectedId] = useState<string>('JAB-2026-10421');
  const [reopenNote, setReopenNote] = useState('');
  const [showReopenBox, setShowReopenBox] = useState(false);

  // Listen for new complaint tracking events from ComplaintFormSection
  useEffect(() => {
    try {
      const pending = sessionStorage.getItem('track-complaint-id');
      if (pending) {
        setQuery(pending);
        setSelectedId(pending);
        sessionStorage.removeItem('track-complaint-id');
      }
    } catch {
      // ignore
    }

    const handler = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail) {
        setQuery(custom.detail);
        setSelectedId(custom.detail);
      }
    };
    window.addEventListener('jan-awaaz-track', handler);
    return () => window.removeEventListener('jan-awaaz-track', handler);
  }, []);

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? complaints.filter(
        (c) =>
          c.id.toLowerCase().includes(trimmed) ||
          c.citizenMobile.includes(trimmed)
      )
    : [];

  const activeComplaint =
    complaints.find((c) => c.id === selectedId) || matches[0] || null;

  const sectorInfo = activeComplaint
    ? sectors.find((s) => s.id === activeComplaint.sectorId)
    : null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (matches.length > 0) {
      setSelectedId(matches[0].id);
    } else {
      setSelectedId('');
    }
  };

  return (
    <section
      id="track"
      className="section-padding bg-white border-t border-earth-200"
      aria-labelledby="track-heading"
    >
      <div className="section-container max-w-4xl">
        {/* Heading */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-leaf-50 text-leaf-600 mb-4">
            <Search className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 id="track-heading" className="text-2xl sm:text-3xl font-bold text-earth-700">
            {locale === 'hi' ? 'अपनी शिकायत ट्रैक करें' : 'Track Your Complaint'}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-earth-500">
            {locale === 'hi'
              ? 'शिकायत क्रमांक (ID) या मोबाइल नंबर डालकर ताज़ा स्थिति देखें'
              : 'Enter your Complaint ID or 10-digit mobile number to view live progress'}
          </p>
        </div>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-earth-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                const val = e.target.value.trim().toLowerCase();
                const hit = complaints.find(
                  (c) =>
                    c.id.toLowerCase() === val || c.citizenMobile === val
                );
                if (hit) setSelectedId(hit.id);
              }}
              placeholder={
                locale === 'hi'
                  ? 'जैसे: JAB-2026-10421 या 9835210421'
                  : 'e.g. JAB-2026-10421 or 9835210421'
              }
              className="w-full min-h-touch pl-11 pr-4 py-3 bg-earth-50 border-2 border-earth-200 rounded-md text-base text-earth-700 focus:border-leaf-600 focus:bg-white"
              aria-label="Search by Complaint ID or Mobile Number"
            />
          </div>
          <button type="submit" className="btn-secondary min-h-touch px-6">
            {locale === 'hi' ? 'स्थिति देखें' : 'Check Status'}
          </button>
        </form>

        {/* Quick sample chips */}
        <div className="flex flex-wrap items-center gap-2 mb-6 text-xs">
          <span className="text-earth-500 font-medium">
            {locale === 'hi' ? 'उदाहरण ID:' : 'Sample IDs:'}
          </span>
          {complaints.slice(0, 4).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setQuery(c.id);
                setSelectedId(c.id);
              }}
              className={`px-2.5 py-1 rounded-full border font-mono transition-colors ${
                activeComplaint?.id === c.id
                  ? 'bg-leaf-600 text-white border-leaf-600'
                  : 'bg-earth-50 text-earth-700 border-earth-200 hover:bg-earth-100'
              }`}
            >
              {c.id}
            </button>
          ))}
        </div>

        {/* Multiple matches selector (e.g. searched by mobile) */}
        {matches.length > 1 && (
          <div className="mb-6 p-3 rounded-lg bg-earth-50 border border-earth-200">
            <p className="text-xs font-semibold text-earth-600 mb-2">
              {locale === 'hi'
                ? `${matches.length} शिकायतें मिलीं — चुनें:`
                : `${matches.length} complaints matched — select one:`}
            </p>
            <div className="flex flex-wrap gap-2">
              {matches.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedId(m.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium border ${
                    activeComplaint?.id === m.id
                      ? 'bg-navy-600 text-white border-navy-600'
                      : 'bg-white text-earth-700 border-earth-200'
                  }`}
                >
                  {m.id} · {m.title.slice(0, 28)}...
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Active Complaint Tracking Card */}
        {activeComplaint ? (
          <div className="card p-5 sm:p-7 space-y-6 bg-earth-50/40">
            {/* Header row */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-earth-200 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-mono text-sm font-bold text-navy-700 bg-navy-50 px-2.5 py-1 rounded">
                    {activeComplaint.id}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                      STATUS_BADGE[activeComplaint.status].cls
                    }`}
                  >
                    {STATUS_BADGE[activeComplaint.status][locale]}
                  </span>
                  <span className="text-xs text-earth-500">
                    {sectorInfo?.name[locale] || activeComplaint.sectorId}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-earth-800">
                  {activeComplaint.title}
                </h3>
                <p className="text-xs text-earth-500 mt-1">
                  {activeComplaint.location.areaType === 'rural'
                    ? locale === 'hi'
                      ? 'ग्राम पंचायत'
                      : 'Rural'
                    : locale === 'hi'
                    ? 'नगर निकाय'
                    : 'Urban'}{' '}
                  • {activeComplaint.location.districtName[locale]} •{' '}
                  {activeComplaint.location.blockOrUlbName[locale]} •{' '}
                  {activeComplaint.location.gpOrWardName[locale]}
                </p>
              </div>

              {/* Assigned officer card */}
              <div className="bg-white p-3.5 rounded-lg border border-earth-200 sm:text-right shrink-0">
                <span className="block text-[11px] uppercase tracking-wider text-earth-500 font-semibold">
                  {locale === 'hi' ? 'जिम्मेदार अधिकारी' : 'Assigned Authority'}
                </span>
                <span className="block text-sm font-bold text-earth-800 mt-0.5">
                  {activeComplaint.assignedRole[locale]}
                </span>
                <span className="block text-xs text-earth-500 mt-0.5">
                  SLA: {activeComplaint.slaDays} {locale === 'hi' ? 'दिन' : 'days'}
                </span>
              </div>
            </div>

            {/* Privacy note */}
            <div className="flex items-center gap-2 text-xs text-earth-600 bg-white px-3.5 py-2.5 rounded-md border border-earth-200">
              <Lock className="h-4 w-4 text-leaf-600 shrink-0" aria-hidden="true" />
              <span>
                {locale === 'hi'
                  ? 'गोपनीयता सुरक्षा: शिकायतकर्ता का फ़ोन नंबर और सटीक GPS स्थान केवल संबंधित अधिकारी को ही दिखाई देता है।'
                  : 'Privacy Protected: Citizen phone number and exact GPS coordinates are visible only to assigned officials.'}
              </span>
            </div>

            {/* Timeline */}
            <div>
              <h4 className="text-sm font-bold text-earth-700 mb-4 uppercase tracking-wider">
                {locale === 'hi' ? 'प्रगति विवरण' : 'Progress Timeline'}
              </h4>
              <ol className="relative border-l-2 border-leaf-300 ml-3 space-y-5">
                {activeComplaint.timeline.map((ev, i) => {
                  const isLast = i === activeComplaint.timeline.length - 1;
                  return (
                    <li key={ev.id} className="ml-6">
                      <span
                        className={`absolute -left-[11px] flex items-center justify-center w-5 h-5 rounded-full ring-4 ring-white ${
                          ev.status === 'escalated'
                            ? 'bg-danger-600 text-white'
                            : isLast
                            ? 'bg-leaf-600 text-white'
                            : 'bg-leaf-200 text-leaf-700'
                        }`}
                      >
                        {ev.status === 'resolved' ? (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        ) : ev.status === 'escalated' ? (
                          <AlertTriangle className="h-3 w-3" />
                        ) : (
                          <Clock className="h-3 w-3" />
                        )}
                      </span>
                      <div className="bg-white p-3.5 rounded-lg border border-earth-200">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-bold text-earth-800">
                            {ev.title[locale]}
                          </span>
                          <span className="text-xs text-earth-500 font-mono">
                            {ev.timestamp}
                          </span>
                        </div>
                        <p className="text-sm text-earth-600 mt-1">{ev.note}</p>
                        <p className="text-xs text-earth-400 mt-1">
                          {locale === 'hi' ? 'द्वारा:' : 'By:'} {ev.actor}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Citizen Actions: Escalate / Rate / Reopen */}
            <div className="pt-4 border-t border-earth-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {activeComplaint.status !== 'resolved' ? (
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      escalateComplaint(
                        activeComplaint.id,
                        'Citizen requested escalation due to pending resolution.',
                        'Citizen'
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-saffron-50 border border-saffron-300 text-saffron-700 text-sm font-semibold hover:bg-saffron-100 min-h-touch"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                    {locale === 'hi'
                      ? 'उच्च अधिकारी को भेजें (Escalate)'
                      : 'Escalate to Higher Authority'}
                  </button>
                </div>
              ) : (
                <div className="w-full space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    {/* Star rating */}
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-earth-700">
                        {locale === 'hi' ? 'कार्य की रेटिंग दें:' : 'Rate resolution:'}
                      </span>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => rateComplaint(activeComplaint.id, star)}
                            aria-label={`Rate ${star} stars`}
                            className="p-1 hover:scale-110 transition-transform"
                          >
                            <Star
                              className={`h-6 w-6 ${
                                (activeComplaint.rating ?? 0) >= star
                                  ? 'fill-amber-500 text-amber-500'
                                  : 'text-earth-300'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Reopen toggle */}
                    <button
                      type="button"
                      onClick={() => setShowReopenBox(!showReopenBox)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-danger-300 text-danger-700 bg-danger-50 text-xs font-semibold hover:bg-danger-100"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      {locale === 'hi'
                        ? 'संतुष्ट नहीं? पुनः खोलें'
                        : 'Not satisfied? Reopen'}
                    </button>
                  </div>

                  {showReopenBox && (
                    <div className="flex flex-col sm:flex-row gap-2 pt-2">
                      <input
                        type="text"
                        value={reopenNote}
                        onChange={(e) => setReopenNote(e.target.value)}
                        placeholder={
                          locale === 'hi'
                            ? 'पुनः खोलने का कारण लिखें...'
                            : 'Reason for reopening...'
                        }
                        className="flex-1 px-3 py-2 border border-earth-300 rounded-md text-sm bg-white"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!reopenNote.trim()) return;
                          reopenComplaint(activeComplaint.id, reopenNote.trim());
                          setReopenNote('');
                          setShowReopenBox(false);
                        }}
                        className="px-4 py-2 bg-danger-600 text-white rounded-md text-sm font-semibold hover:bg-danger-700"
                      >
                        {locale === 'hi' ? 'पुनः खोलें' : 'Submit Reopen'}
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="flex items-center gap-1.5 text-xs text-leaf-700 font-medium">
                <ShieldCheck className="h-4 w-4" />
                {locale === 'hi' ? 'SMS/WhatsApp अपडेट सक्रिय' : 'SMS / WhatsApp Alerts Active'}
              </div>
            </div>
          </div>
        ) : (
          <div className="card p-8 text-center text-earth-500">
            {locale === 'hi'
              ? 'इस ID या मोबाइल नंबर से कोई शिकायत नहीं मिली। ऊपर दिए गए उदाहरण ID आज़माएँ।'
              : 'No complaint found for that ID or mobile number. Try one of the sample IDs above.'}
          </div>
        )}
      </div>
    </section>
  );
}

