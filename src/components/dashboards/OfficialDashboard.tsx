'use client';

/**
 * OfficialDashboard — Panchayat / Municipal / Block Officer workspace.
 *
 * - Queue sorted by Urgency (Emergency > Urgent > Normal) and days open.
 * - Shows precise GPS coordinates & citizen contact ONLY to authorized officials.
 * - Allows updating status (In Progress / Resolved) with action notes or Escalating.
 */

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useComplaints, type ComplaintRecord, type ComplaintStatus } from '@/context/ComplaintsContext';
import { sectors } from '@/data/sectors';
import {
  AlertCircle,
  CheckCircle2,
  MapPin,
  Phone,
  ArrowUpRight,
  ExternalLink,
  Clock,
  Shield,
} from 'lucide-react';

const URGENCY_RANK: Record<ComplaintRecord['urgency'], number> = {
  emergency: 0,
  urgent: 1,
  normal: 2,
};

export default function OfficialDashboard() {
  const { locale } = useLanguage();
  const { complaints, updateComplaintStatus, escalateComplaint } = useComplaints();

  const sorted = [...complaints].sort((a, b) => {
    if (a.status === 'resolved' && b.status !== 'resolved') return 1;
    if (a.status !== 'resolved' && b.status === 'resolved') return -1;
    const uDiff = URGENCY_RANK[a.urgency] - URGENCY_RANK[b.urgency];
    if (uDiff !== 0) return uDiff;
    return b.daysOpen - a.daysOpen;
  });

  const [selectedId, setSelectedId] = useState<string>(sorted[0]?.id || '');
  const [actionNote, setActionNote] = useState('');
  const [actorTitle, setActorTitle] = useState('Mukhiya / Ward Officer');

  const active = sorted.find((c) => c.id === selectedId) || sorted[0] || null;
  const activeSector = active ? sectors.find((s) => s.id === active.sectorId) : null;

  const handleUpdate = (status: ComplaintStatus) => {
    if (!active) return;
    if (!actionNote.trim()) {
      alert(
        locale === 'hi'
          ? 'कृपया की गई कार्रवाई का विवरण लिखें।'
          : 'Please enter an action note before updating.'
      );
      return;
    }
    updateComplaintStatus(active.id, status, actionNote.trim(), actorTitle);
    setActionNote('');
  };

  const handleEscalate = () => {
    if (!active) return;
    escalateComplaint(
      active.id,
      actionNote.trim() || 'Requires higher engineering/financial sanction.',
      actorTitle
    );
    setActionNote('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left column: Assigned queue */}
      <div className="lg:col-span-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-earth-800">
            {locale === 'hi' ? 'सौंपी गई शिकायतें (प्राथमिकता अनुसार)' : 'Assigned Queue (By Urgency)'}
          </h3>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-navy-50 text-navy-700">
            {complaints.filter((c) => c.status !== 'resolved').length}{' '}
            {locale === 'hi' ? 'सक्रिय' : 'Open'}
          </span>
        </div>

        <div className="space-y-2.5 max-h-[650px] overflow-y-auto pr-1">
          {sorted.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedId(c.id)}
              className={`w-full text-left p-4 rounded-lg border transition-all ${
                active?.id === c.id
                  ? 'bg-leaf-50/70 border-leaf-500 shadow-sm'
                  : 'bg-white border-earth-200 hover:bg-earth-50'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-xs font-bold text-navy-700">{c.id}</span>
                <div className="flex items-center gap-1.5">
                  {c.urgency === 'emergency' && (
                    <span className="px-2 py-0.5 rounded-full bg-danger-600 text-white text-[10px] font-bold uppercase">
                      Emergency
                    </span>
                  )}
                  {c.urgency === 'urgent' && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold uppercase">
                      Urgent
                    </span>
                  )}
                  <span className="px-2 py-0.5 rounded-full bg-earth-100 text-earth-700 text-[10px] font-semibold">
                    {c.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
              <p className="text-sm font-bold text-earth-800 line-clamp-1">{c.title}</p>
              <p className="text-xs text-earth-500 mt-1">
                {c.location.districtName[locale]} • {c.location.gpOrWardName[locale]}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Right column: Detail & Official Action Panel */}
      <div className="lg:col-span-7">
        {active ? (
          <div className="card p-5 sm:p-6 bg-white space-y-5">
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-earth-200 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-navy-50 text-navy-700">
                    {active.id}
                  </span>
                  <span className="text-xs font-semibold text-earth-600">
                    {activeSector?.name[locale]}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-earth-800">{active.title}</h3>
              </div>
              <div className="text-xs text-earth-500 flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                SLA: {active.slaDays}d ({active.daysOpen}d elapsed)
              </div>
            </div>

            {/* Description */}
            <div className="text-sm text-earth-700 leading-relaxed bg-earth-50 p-3.5 rounded-md border border-earth-200">
              {active.description}
            </div>

            {/* Authorized Location & Citizen Contact (Privacy-first: Official Only) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-lg border border-leaf-200 bg-leaf-50/40 space-y-1.5">
                <div className="font-bold text-leaf-800 flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  {locale === 'hi' ? 'सटीक GPS स्थान (अधिकारी दृश्य)' : 'Exact GPS (Official View)'}
                </div>
                <p className="text-earth-700">
                  {active.location.districtName[locale]} &gt; {active.location.blockOrUlbName[locale]} &gt;{' '}
                  {active.location.gpOrWardName[locale]} &gt; {active.location.villageOrMohalla}
                </p>
                <p className="font-mono text-earth-600">
                  Lat/Lng: {active.location.latitude.toFixed(5)}, {active.location.longitude.toFixed(5)}
                  {active.location.accuracy ? ` (±${active.location.accuracy}m)` : ''}
                </p>
                <a
                  href={`https://www.openstreetmap.org/?mlat=${active.location.latitude}&mlon=${active.location.longitude}#map=16/${active.location.latitude}/${active.location.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-navy-700 font-semibold hover:underline pt-1"
                >
                  Open on OpenStreetMap <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="p-3.5 rounded-lg border border-navy-200 bg-navy-50/40 space-y-1.5">
                <div className="font-bold text-navy-800 flex items-center gap-1.5">
                  <Shield className="h-4 w-4" />
                  {locale === 'hi' ? 'शिकायतकर्ता विवरण' : 'Citizen Details'}
                </div>
                {active.isAnonymous ? (
                  <p className="text-earth-600 italic">
                    {locale === 'hi'
                      ? 'नागरिक ने गुमनाम (Anonymous) विकल्प चुना है।'
                      : 'Filed anonymously — citizen identity protected.'}
                  </p>
                ) : (
                  <>
                    <p className="text-earth-800 font-semibold">{active.citizenName}</p>
                    <p className="inline-flex items-center gap-1 font-mono text-earth-700">
                      <Phone className="h-3.5 w-3.5 text-navy-600" />
                      +91 {active.citizenMobile}
                    </p>
                  </>
                )}
                <p className="text-earth-500 pt-1">
                  Assigned: <strong>{active.assignedRole[locale]}</strong>
                </p>
              </div>
            </div>

            {/* Action Panel */}
            <div className="border-t border-earth-200 pt-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <label className="text-sm font-bold text-earth-800">
                  {locale === 'hi' ? 'कार्रवाई दर्ज करें' : 'Official Action & Status Update'}
                </label>
                <select
                  value={actorTitle}
                  onChange={(e) => setActorTitle(e.target.value)}
                  className="text-xs px-2.5 py-1.5 rounded border border-earth-300 bg-white"
                  aria-label="Acting official role"
                >
                  <option value="Mukhiya / Ward Officer">Mukhiya / Ward Member</option>
                  <option value="Panchayat Secretary">Panchayat Secretary</option>
                  <option value="Block Development Officer (BDO)">BDO / Programme Officer</option>
                  <option value="Junior Engineer (PHED / RWD)">Junior Engineer (PHED/RWD)</option>
                  <option value="Ward Councillor / Municipal EO">Ward Councillor / Municipal EO</option>
                </select>
              </div>

              <textarea
                rows={3}
                value={actionNote}
                onChange={(e) => setActionNote(e.target.value)}
                placeholder={
                  locale === 'hi'
                    ? 'स्थल निरीक्षण, मरम्मत या अग्रसारण का विवरण लिखें...'
                    : 'Enter inspection findings, work order, or resolution summary...'
                }
                className="w-full p-3 rounded-md border-2 border-earth-200 text-sm focus:border-navy-600"
              />

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => handleUpdate('in_progress')}
                  className="px-4 py-2.5 rounded-md bg-navy-600 text-white text-sm font-semibold hover:bg-navy-700 min-h-touch"
                >
                  {locale === 'hi' ? 'कार्य प्रगति पर चिह्नित करें' : 'Mark In Progress'}
                </button>
                <button
                  type="button"
                  onClick={() => handleUpdate('resolved')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-leaf-600 text-white text-sm font-semibold hover:bg-leaf-700 min-h-touch"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {locale === 'hi' ? 'समाधान (Resolved) चिह्नित करें' : 'Mark Resolved'}
                </button>
                <button
                  type="button"
                  onClick={handleEscalate}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-saffron-50 border border-saffron-300 text-saffron-700 text-sm font-semibold hover:bg-saffron-100 min-h-touch"
                >
                  <ArrowUpRight className="h-4 w-4" />
                  {locale === 'hi' ? 'ब्लॉक / जिला स्तर पर भेजें' : 'Escalate Upward'}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="card p-8 text-center text-earth-500">
            <AlertCircle className="h-8 w-8 mx-auto mb-2 opacity-50" />
            No complaints selected.
          </div>
        )}
      </div>
    </div>
  );
}

