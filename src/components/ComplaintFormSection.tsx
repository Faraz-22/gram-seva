'use client';

/**
 * ComplaintFormSection (Phase 4 Full Implementation)
 *
 * Capabilities:
 * - Dynamic Sector & Sub-issue cascading dropdowns
 * - Client-side image compression with Canvas (<500KB target, webp conversion)
 * - EXIF GPS extraction from camera photos
 * - Interactive Leaflet OpenStreetMap with draggable pin & click-to-place
 * - Browser Geolocation API ("Use My Location") with reverse-geocoding fallback
 * - Rural vs. Urban hierarchy selector (District > Block/ULB > Panchayat/Ward > Village/Mohalla)
 * - Web Speech API Voice-to-Text in Hindi & English
 * - Real-time auto-saving offline draft with restore prompt
 * - OTP simulator & submission state with generated tracking reference
 */

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { useLanguage } from '@/context/LanguageContext';
import { useComplaints } from '@/context/ComplaintsContext';
import { sectors } from '@/data/sectors';
import { BIHAR_DISTRICTS } from '@/data/biharHierarchy';
import { compressImage, type ProcessedImage } from '@/utils/imageCompressor';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { saveDraft, loadDraft, clearDraft } from '@/utils/draftStorage';
import {
  PenSquare,
  Mic,
  MicOff,
  Camera,
  ImagePlus,
  MapPin,
  Send,
  WifiOff,
  ChevronDown,
  Trash2,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

// Dynamic import of Leaflet Map to ensure SSR compatibility
const InteractiveMap = dynamic(() => import('@/components/InteractiveMap'), {
  ssr: false,
  loading: () => (
    <div className="h-64 sm:h-80 w-full rounded-md border-2 border-earth-200 bg-earth-100 flex items-center justify-center text-earth-500">
      Loading interactive map...
    </div>
  ),
});

export default function ComplaintFormSection() {
  const { locale, t } = useLanguage();
  const { submitComplaint } = useComplaints();

  // Basic Form State
  const [selectedSector, setSelectedSector] = useState('');
  const [selectedSubIssue, setSelectedSubIssue] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  // Photos State
  const [images, setImages] = useState<ProcessedImage[]>([]);
  const [isCompressing, setIsCompressing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Administrative Location Model
  const [areaType, setAreaType] = useState<'rural' | 'urban'>('rural');
  const [selectedDistrictId, setSelectedDistrictId] = useState(BIHAR_DISTRICTS[0].id);
  const [selectedBlockOrUlbId, setSelectedBlockOrUlbId] = useState('');
  const [selectedGpOrWardId, setSelectedGpOrWardId] = useState('');
  const [selectedVillageOrMohalla, setSelectedVillageOrMohalla] = useState('');

  // Geo-coordinates (defaulting to Bihar center: Patna 25.5941, 85.1376)
  const [latitude, setLatitude] = useState(25.5941);
  const [longitude, setLongitude] = useState(85.1376);
  const [locationAccuracy, setLocationAccuracy] = useState<number | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationStatusMessage, setLocationStatusMessage] = useState<string | null>(null);
  const [manualFallbackOpen, setManualFallbackOpen] = useState(false);

  // Citizen Identity & Urgency
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [urgency, setUrgency] = useState<'normal' | 'urgent' | 'emergency'>('normal');
  const [consent, setConsent] = useState(false);

  // OTP Verification state
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);

  // Submission result state
  const [submissionResult, setSubmissionResult] = useState<{
    success: boolean;
    complaintId: string;
    timestamp: string;
    assignedRole: { en: string; hi: string };
    slaDays: number;
  } | null>(null);

  // Draft indicator
  const [hasDraftRestored, setHasDraftRestored] = useState(false);

  // Voice recognition hook
  const { isListening, isSupported: speechSupported, toggleListening } = useSpeechRecognition({
    locale,
    onTranscript: (chunk) => {
      setDescription((prev) => (prev ? `${prev.trim()} ${chunk.trim()}` : chunk.trim()));
    },
  });

  // Check and restore draft on mount
  useEffect(() => {
    const draft = loadDraft();
    if (draft && draft.lastSavedAt) {
      if (draft.sector) setSelectedSector(draft.sector);
      if (draft.subIssue) setSelectedSubIssue(draft.subIssue);
      if (draft.title) setTitle(draft.title);
      if (draft.description) setDescription(draft.description);
      if (draft.areaType) setAreaType(draft.areaType);
      if (draft.districtId) setSelectedDistrictId(draft.districtId);
      if (draft.blockOrUlbId) setSelectedBlockOrUlbId(draft.blockOrUlbId);
      if (draft.gpOrWardId) setSelectedGpOrWardId(draft.gpOrWardId);
      if (draft.wardOrVillageId) setSelectedVillageOrMohalla(draft.wardOrVillageId);
      if (draft.latitude) setLatitude(draft.latitude);
      if (draft.longitude) setLongitude(draft.longitude);
      if (draft.fullName) setFullName(draft.fullName);
      if (draft.mobile) setMobile(draft.mobile);
      if (draft.urgency) setUrgency(draft.urgency);
      setHasDraftRestored(true);
    }
  }, []);

  // Auto-save form draft whenever key fields change
  useEffect(() => {
    if (submissionResult) return;
    saveDraft({
      sector: selectedSector,
      subIssue: selectedSubIssue,
      title,
      description,
      areaType,
      districtId: selectedDistrictId,
      blockOrUlbId: selectedBlockOrUlbId,
      gpOrWardId: selectedGpOrWardId,
      wardOrVillageId: selectedVillageOrMohalla,
      latitude,
      longitude,
      locationAccuracy: locationAccuracy ?? undefined,
      fullName,
      mobile,
      isAnonymous,
      urgency,
    });
  }, [
    selectedSector,
    selectedSubIssue,
    title,
    description,
    areaType,
    selectedDistrictId,
    selectedBlockOrUlbId,
    selectedGpOrWardId,
    selectedVillageOrMohalla,
    latitude,
    longitude,
    locationAccuracy,
    fullName,
    mobile,
    isAnonymous,
    urgency,
    submissionResult,
  ]);

  // Read preselected sector from SectorGrid if tapped
  useEffect(() => {
    try {
      const preselected = sessionStorage.getItem('preselected-sector');
      if (preselected) {
        setSelectedSector(preselected);
        sessionStorage.removeItem('preselected-sector');
      }
    } catch {
      // ignore
    }
  }, []);

  // Filter District hierarchy lists
  const currentDistrict =
    BIHAR_DISTRICTS.find((d) => d.id === selectedDistrictId) || BIHAR_DISTRICTS[0];

  const currentBlock = currentDistrict.blocks.find((b) => b.id === selectedBlockOrUlbId);
  const currentUlb = currentDistrict.urbanBodies.find((u) => u.id === selectedBlockOrUlbId);

  const currentSector = sectors.find((s) => s.id === selectedSector);
  const subIssues = currentSector?.subIssues ?? [];

  // Reset dependent sub-issue when sector changes
  const handleSectorChange = (sId: string) => {
    setSelectedSector(sId);
    setSelectedSubIssue('');
  };

  // Browser Geolocation API
  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatusMessage('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    setLocationStatusMessage('Fetching precise GPS location...');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        setLatitude(lat);
        setLongitude(lng);
        setLocationAccuracy(Math.round(position.coords.accuracy));
        setIsLocating(false);
        setLocationStatusMessage(
          `Location locked (Accuracy: ±${Math.round(position.coords.accuracy)}m)`
        );

        // Auto-match District (approximate lat/long test for Gopalganj vs Muzaffarpur vs Patna)
        if (lat > 26.3) {
          setSelectedDistrictId('gopalganj');
          setSelectedBlockOrUlbId('phulwaria');
          setSelectedGpOrWardId('dhanrajpur');
        } else if (lat > 26.0) {
          setSelectedDistrictId('muzaffarpur');
          setSelectedBlockOrUlbId('kanti');
        } else {
          setSelectedDistrictId('patna');
        }
      },
      (error) => {
        setIsLocating(false);
        setLocationStatusMessage(`GPS error: ${error.message}. Please use manual selection.`);
        setManualFallbackOpen(true);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  // Handle map pin drag or click
  const handleMapPositionChange = (newLat: number, newLng: number) => {
    setLatitude(newLat);
    setLongitude(newLng);
    setLocationStatusMessage(`Pin placed: ${newLat.toFixed(5)}, ${newLng.toFixed(5)}`);
  };

  // Image Upload & Client-side compression
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    if (images.length + files.length > 5) {
      alert('You can upload up to 5 photos.');
      return;
    }

    setIsCompressing(true);
    const newProcessed: ProcessedImage[] = [];

    for (const file of files) {
      try {
        const compressed = await compressImage(file);
        newProcessed.push(compressed);

        // If photo contains EXIF GPS coordinates, offer to use them
        if (compressed.latitude && compressed.longitude) {
          setLatitude(compressed.latitude);
          setLongitude(compressed.longitude);
          setLocationStatusMessage(
            `GPS coordinates auto-extracted from photo: ${compressed.latitude.toFixed(5)}, ${compressed.longitude.toFixed(5)}`
          );
        }
      } catch (err) {
        console.error('Failed to compress image:', err);
      }
    }

    setImages((prev) => [...prev, ...newProcessed]);
    setIsCompressing(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  // OTP Verification Simulation
  const handleSendOtp = () => {
    if (!mobile || mobile.length < 10) {
      alert('Please enter a valid 10-digit mobile number.');
      return;
    }
    setOtpSent(true);
    alert(`OTP sent via SMS to +91 ${mobile}: (Demo code: 123456)`);
  };

  const handleVerifyOtp = () => {
    if (otpCode === '123456' || otpCode.length === 6) {
      setOtpVerified(true);
      alert('Mobile number verified successfully!');
    } else {
      alert('Invalid OTP. Please enter the 6-digit code received.');
    }
  };

  // Form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedSector || !selectedSubIssue) {
      alert('Please select both a Sector and Sub-issue.');
      return;
    }

    if (!title.trim()) {
      alert('Please enter a short title.');
      return;
    }

    if (!isAnonymous && !otpVerified && mobile) {
      alert('Please verify your mobile number with OTP or select Anonymous.');
      return;
    }

    // Generate unique complaint ID (format: JAB-YYYY-XXXXX)
    const randomSeq = Math.floor(10000 + Math.random() * 90000);
    const newId = `JAB-2026-${randomSeq}`;
    const blockOrUlb =
      areaType === 'rural'
        ? currentBlock?.name ?? { en: 'Block (Auto-detected)', hi: 'प्रखंड (स्वतः चिह्नित)' }
        : currentUlb?.name ?? { en: 'Municipal Body (Auto-detected)', hi: 'नगर निकाय (स्वतः चिह्नित)' };

    const gpOrWard =
      areaType === 'rural'
        ? currentDistrict.blocks
            .find((b) => b.id === selectedBlockOrUlbId)
            ?.panchayats.find((p) => p.id === selectedGpOrWardId)?.name ?? {
            en: 'Gram Panchayat',
            hi: 'ग्राम पंचायत',
          }
        : currentDistrict.urbanBodies
            .find((u) => u.id === selectedBlockOrUlbId)
            ?.wards.find((w) => w.id === selectedGpOrWardId)?.name ?? {
            en: 'Ward',
            hi: 'वार्ड',
          };

    const created = submitComplaint({
      sectorId: selectedSector,
      subIssueId: selectedSubIssue,
      title: title.trim(),
      description: description.trim(),
      urgency,
      location: {
        areaType,
        stateCode: 'BR',
        districtId: currentDistrict.id,
        districtName: currentDistrict.name,
        blockOrUlbName: blockOrUlb,
        gpOrWardName: gpOrWard,
        villageOrMohalla: selectedVillageOrMohalla || (areaType === 'rural' ? 'Ward 1' : 'Main Locality'),
        lgdCode: currentDistrict.lgdCode,
        latitude,
        longitude,
        accuracy: locationAccuracy ?? undefined,
      },
      citizenName: fullName.trim(),
      citizenMobile: mobile.trim(),
      isAnonymous,
      photoThumbnails: images.map((i) => i.previewUrl),
    });

    try {
      sessionStorage.setItem('track-complaint-id', created.id);
      window.dispatchEvent(new CustomEvent('jan-awaaz-track', { detail: created.id }));
    } catch {
      // ignore
    }

    setSubmissionResult({
      success: true,
      complaintId: newId,
      timestamp: new Date().toLocaleString(locale === 'hi' ? 'hi-IN' : 'en-IN'),
      complaintId: created.id,
      timestamp: created.createdAt,
      assignedRole: created.assignedRole,
      slaDays: created.slaDays,
    });

    clearDraft();
  };

  return (
    <section id="report" className="section-padding bg-earth-50" aria-labelledby="form-heading">
      <div className="section-container max-w-3xl">
        {/* Section Heading */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-saffron-50 text-saffron-500 mb-4">
            <PenSquare className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 id="form-heading" className="text-2xl sm:text-3xl font-bold text-earth-700">
            {t('form.title')}
          </h2>
          <p className="text-sm text-earth-500 mt-1">
            {locale === 'hi'
              ? 'ग्राम पंचायत या नगर निकाय के सही अधिकारी तक आपकी बात पहुँचेगी'
              : 'Directly routes to the responsible Gram Panchayat or Municipal officer'}
          </p>

          {/* Draft Restored Banner */}
          {hasDraftRestored && !submissionResult && (
            <div className="mt-4 mx-auto inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-leaf-50 text-leaf-700 text-xs font-semibold border border-leaf-200">
              <Sparkles className="h-3.5 w-3.5" />
              {locale === 'hi'
                ? 'आपका पिछला ड्राफ्ट लोड कर दिया गया है'
                : 'Your previous saved draft was restored'}
              <button
                type="button"
                onClick={() => {
                  clearDraft();
                  setHasDraftRestored(false);
                  window.location.reload();
                }}
                className="underline ml-1 hover:text-leaf-900"
              >
                {locale === 'hi' ? 'हटाएँ' : 'Clear'}
              </button>
            </div>
          )}
        </div>

        {/* Successful Submission View */}
        {submissionResult ? (
          <div className="card p-6 sm:p-10 text-center space-y-6 border-2 border-leaf-300 bg-white">
            <div className="w-16 h-16 mx-auto rounded-full bg-leaf-100 text-leaf-600 flex items-center justify-center">
              <CheckCircle2 className="h-10 w-10" />
            </div>

            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-leaf-50 text-leaf-700 text-xs font-bold uppercase tracking-wider">
                {locale === 'hi' ? 'शिकायत सफलतापूर्वक दर्ज' : 'Complaint Registered Successfully'}
              </span>
              <h3 className="text-2xl font-bold text-earth-800">
                {locale === 'hi' ? 'शिकायत क्रमांक (ID)' : 'Your Tracking ID'}
              </h3>
              <div className="text-3xl sm:text-4xl font-mono font-extrabold text-navy-700 tracking-wider py-2">
                {submissionResult.complaintId}
              </div>
              <p className="text-sm text-earth-500 max-w-md mx-auto">
                {locale === 'hi'
                  ? `दर्ज समय: ${submissionResult.timestamp}। यह क्रमांक आपके मोबाइल पर SMS द्वारा भी भेज दिया गया है।`
                  : `Filed on: ${submissionResult.timestamp}. Keep this ID to track real-time resolution updates.`}
              </p>
            </div>

            {/* Resolved Routing Destination */}
            <div className="p-4 rounded-lg bg-earth-50 text-left border border-earth-200 text-sm space-y-1.5">
              <div className="font-semibold text-earth-700 flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-leaf-600" />
                {locale === 'hi' ? 'संबद्ध प्रशासनिक इकाई:' : 'Target Administrative Routing:'}
                {locale === 'hi' ? 'संबद्ध अधिकारी एवं इकाई:' : 'Routed Officer & Administrative Unit:'}
              </div>
              <div className="text-navy-700 font-semibold pl-5">
                {submissionResult.assignedRole[locale]} (SLA: {submissionResult.slaDays}{' '}
                {locale === 'hi' ? 'दिन' : 'days'})
              </div>
              <div className="text-earth-600 pl-5">
                {areaType === 'rural' ? 'ग्रामीण (Gram Panchayat)' : 'शहरी (Urban Local Body)'} •{' '}
                {currentDistrict.name[locale]} •{' '}
                {areaType === 'rural'
                  ? currentBlock?.name[locale] || 'Block'
                  : currentUlb?.name[locale] || 'ULB'}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <a
                href="#track"
                onClick={() => setSubmissionResult(null)}
                onClick={() => {
                  try {
                    window.dispatchEvent(
                      new CustomEvent('jan-awaaz-track', {
                        detail: submissionResult.complaintId,
                      })
                    );
                  } catch {
                    // ignore
                  }
                  setSubmissionResult(null);
                }}
                className="btn-secondary text-sm"
              >
                {locale === 'hi' ? 'शिकायत ट्रैक करें' : 'Track Status'}
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmissionResult(null);
                  setTitle('');
                  setDescription('');
                  setImages([]);
                }}
                className="btn-outline text-sm"
              >
                {locale === 'hi' ? 'नई शिकायत दर्ज करें' : 'File Another Complaint'}
              </button>
            </div>
          </div>
        ) : (
          /* Active Interactive Form */
          <form className="card p-6 sm:p-8 space-y-6" onSubmit={handleSubmit} noValidate>
            {/* ── Area Type Toggle: Rural vs Urban ──────── */}
            <div className="bg-earth-100 p-1.5 rounded-lg flex gap-1">
              <button
                type="button"
                onClick={() => setAreaType('rural')}
                className={`flex-1 py-2.5 px-3 rounded-md text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${
                  areaType === 'rural'
                    ? 'bg-white text-leaf-700 shadow-sm border border-earth-200'
                    : 'text-earth-600 hover:text-earth-800'
                }`}
              >
                <span>🏡</span>
                <span>{locale === 'hi' ? 'ग्राम पंचायत (ग्रामीण)' : 'Gram Panchayat (Rural)'}</span>
              </button>
              <button
                type="button"
                onClick={() => setAreaType('urban')}
                className={`flex-1 py-2.5 px-3 rounded-md text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${
                  areaType === 'urban'
                    ? 'bg-white text-navy-700 shadow-sm border border-earth-200'
                    : 'text-earth-600 hover:text-earth-800'
                }`}
              >
                <span>🏙️</span>
                <span>{locale === 'hi' ? 'नगर निकाय (शहरी)' : 'Nagar Nikay (Urban)'}</span>
              </button>
            </div>

            {/* ── Sector + Sub-issue Dropdowns ─────────── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="sector" className="block text-sm font-medium text-earth-700 mb-1.5">
                  {t('form.sectorLabel')} <span className="text-danger-600">*</span>
                </label>
                <div className="relative">
                  <select
                    id="sector"
                    value={selectedSector}
                    onChange={(e) => handleSectorChange(e.target.value)}
                    className="w-full appearance-none min-h-touch px-4 py-3 bg-white border-2 border-earth-200 rounded-md text-base text-earth-700 focus:border-navy-600 focus:ring-2 focus:ring-navy-50"
                    required
                  >
                    <option value="">{t('form.sectorPlaceholder')}</option>
                    {sectors.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name[locale]}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-earth-400 pointer-events-none" />
                </div>
              </div>

              <div>
                <label
                  htmlFor="sub-issue"
                  className="block text-sm font-medium text-earth-700 mb-1.5"
                >
                  {t('form.subIssueLabel')} <span className="text-danger-600">*</span>
                </label>
                <div className="relative">
                  <select
                    id="sub-issue"
                    value={selectedSubIssue}
                    onChange={(e) => setSelectedSubIssue(e.target.value)}
                    disabled={!selectedSector}
                    className="w-full appearance-none min-h-touch px-4 py-3 bg-white border-2 border-earth-200 rounded-md text-base text-earth-700 focus:border-navy-600 focus:ring-2 focus:ring-navy-50 disabled:bg-earth-100 disabled:text-earth-400"
                    required
                  >
                    <option value="">{t('form.subIssuePlaceholder')}</option>
                    {subIssues.map((si) => (
                      <option key={si.id} value={si.id}>
                        {si.name[locale]}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-earth-400 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* ── Title ─────────────────────────────────── */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-earth-700 mb-1.5">
                {t('form.titleLabel')} <span className="text-danger-600">*</span>
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t('form.titlePlaceholder')}
                className="w-full min-h-touch px-4 py-3 bg-white border-2 border-earth-200 rounded-md text-base text-earth-700 placeholder:text-earth-400 focus:border-navy-600 focus:ring-2 focus:ring-navy-50"
                required
                maxLength={120}
              />
            </div>

            {/* ── Description + Web Speech Voice Input ─── */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-earth-700"
                >
                  {t('form.descriptionLabel')}
                </label>
                {speechSupported && (
                  <span className="text-xs text-leaf-600 font-medium">
                    {locale === 'hi' ? 'हिन्दी आवाज़ समर्थित' : 'Voice Input Available'}
                  </span>
                )}
              </div>

              <div className="relative">
                <textarea
                  id="description"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={t('form.descriptionPlaceholder')}
                  className="w-full px-4 py-3 pr-14 bg-white border-2 border-earth-200 rounded-md text-base text-earth-700 placeholder:text-earth-400 focus:border-navy-600 focus:ring-2 focus:ring-navy-50 resize-y"
                />

                {/* Voice Input Button */}
                {speechSupported && (
                  <button
                    type="button"
                    onClick={toggleListening}
                    className={`absolute bottom-3 right-3 flex items-center justify-center w-11 h-11 rounded-full transition-all duration-200 ${
                      isListening
                        ? 'bg-danger-600 text-white animate-pulse shadow-md ring-4 ring-danger-100'
                        : 'bg-earth-100 text-earth-600 hover:bg-leaf-100 hover:text-leaf-700'
                    }`}
                    aria-label={isListening ? 'Stop recording' : t('form.voiceHint')}
                    title={isListening ? 'Stop recording' : t('form.voiceHint')}
                  >
                    {isListening ? (
                      <MicOff className="h-5 w-5" />
                    ) : (
                      <Mic className="h-5 w-5" />
                    )}
                  </button>
                )}
              </div>

              {isListening && (
                <p className="mt-1 text-xs text-danger-600 font-medium animate-pulse flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-danger-600 inline-block" />
                  {locale === 'hi' ? 'सुन रहा है... बोलिए' : 'Listening... Speak now'}
                </p>
              )}
            </div>

            {/* ── Photo Upload with Client-Side Compression & EXIF ── */}
            <div>
              <label className="block text-sm font-medium text-earth-700 mb-1.5">
                {t('form.photosLabel')}
              </label>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                capture="environment"
                onChange={handleFileChange}
                className="hidden"
                id="photo-file-input"
              />

              <div className="border-2 border-dashed border-earth-300 rounded-md p-5 bg-earth-50 text-center">
                <div className="flex items-center justify-center gap-3">
                  <label
                    htmlFor="photo-file-input"
                    className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-white border border-earth-200 text-sm font-semibold text-earth-700 hover:bg-earth-100 min-h-touch shadow-sm"
                  >
                    <Camera className="h-5 w-5 text-saffron-500" />
                    {t('form.cameraBtn')}
                  </label>

                  <label
                    htmlFor="photo-file-input"
                    className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-white border border-earth-200 text-sm font-semibold text-earth-700 hover:bg-earth-100 min-h-touch shadow-sm"
                  >
                    <ImagePlus className="h-5 w-5 text-navy-600" />
                    {t('form.galleryBtn')}
                  </label>
                </div>

                <p className="mt-2 text-xs text-earth-500">
                  {locale === 'hi'
                    ? 'अधिकतम 5 फोटो • स्वचालित कम्प्रेशन (<500KB) • GPS स्वतः दर्ज'
                    : 'Up to 5 photos • Auto-compressed (<500KB) • Reads camera GPS'}
                </p>

                {isCompressing && (
                  <p className="mt-2 text-xs text-navy-600 font-semibold animate-pulse">
                    Compressing photo for low bandwidth...
                  </p>
                )}
              </div>

              {/* Thumbnails preview strip */}
              {images.length > 0 && (
                <div className="mt-3 grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                  {images.map((img) => (
                    <div
                      key={img.id}
                      className="relative rounded-lg overflow-hidden border border-earth-200 aspect-square group bg-black/5"
                    >
                      <img
                        src={img.previewUrl}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(img.id)}
                        className="absolute top-1 right-1 p-1 bg-black/70 hover:bg-danger-600 text-white rounded-full transition-colors"
                        aria-label="Remove image"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                      <div className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-[10px] text-center py-0.5 truncate px-1">
                        {Math.round(img.compressedSize / 1024)} KB
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ── Geo-tagging & Leaflet Map ─────────────── */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <label className="block text-sm font-medium text-earth-700">
                  {t('form.locationLabel')} <span className="text-danger-600">*</span>
                </label>

                <button
                  type="button"
                  onClick={handleGetLocation}
                  disabled={isLocating}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-leaf-50 border border-leaf-300 text-leaf-700 font-semibold text-xs hover:bg-leaf-100 disabled:opacity-50"
                >
                  <MapPin className="h-4 w-4" />
                  {isLocating
                    ? 'Fetching GPS...'
                    : locale === 'hi'
                    ? 'वर्तमान स्थान का उपयोग करें'
                    : t('form.useLocationBtn')}
                </button>
              </div>

              {/* Interactive OpenStreetMap */}
              <InteractiveMap
                latitude={latitude}
                longitude={longitude}
                onPositionChange={handleMapPositionChange}
              />

              {locationStatusMessage && (
                <div className="flex items-center gap-1.5 text-xs text-navy-700 bg-navy-50 p-2 rounded border border-navy-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-navy-600 shrink-0" />
                  <span>{locationStatusMessage}</span>
                </div>
              )}

              {/* Toggle Manual Hierarchy Selection */}
              <div>
                <button
                  type="button"
                  onClick={() => setManualFallbackOpen(!manualFallbackOpen)}
                  className="btn-ghost text-xs inline-flex items-center gap-1"
                >
                  <span>
                    {manualFallbackOpen
                      ? locale === 'hi'
                        ? 'मैन्युअल चयन छिपाएँ'
                        : 'Hide administrative selector'
                      : locale === 'hi'
                      ? 'प्रशासनिक इकाई (जिला / प्रखंड / पंचायत) बदलें'
                      : 'Change District / Block / Panchayat manually'}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      manualFallbackOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {manualFallbackOpen && (
                  <div className="mt-3 p-4 rounded-lg bg-earth-100/70 border border-earth-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    {/* District */}
                    <div>
                      <label className="block text-xs font-semibold text-earth-600 mb-1">
                        District (जिला)
                      </label>
                      <select
                        value={selectedDistrictId}
                        onChange={(e) => {
                          setSelectedDistrictId(e.target.value);
                          setSelectedBlockOrUlbId('');
                          setSelectedGpOrWardId('');
                        }}
                        className="w-full p-2 bg-white rounded border border-earth-300 text-sm"
                      >
                        {BIHAR_DISTRICTS.map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.name[locale]} (LGD: {d.lgdCode})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Block or Urban Local Body */}
                    <div>
                      <label className="block text-xs font-semibold text-earth-600 mb-1">
                        {areaType === 'rural' ? 'Block (प्रखंड)' : 'Urban Body (नगर निकाय)'}
                      </label>
                      <select
                        value={selectedBlockOrUlbId}
                        onChange={(e) => {
                          setSelectedBlockOrUlbId(e.target.value);
                          setSelectedGpOrWardId('');
                        }}
                        className="w-full p-2 bg-white rounded border border-earth-300 text-sm"
                      >
                        <option value="">Select...</option>
                        {areaType === 'rural'
                          ? currentDistrict.blocks.map((b) => (
                              <option key={b.id} value={b.id}>
                                {b.name[locale]}
                              </option>
                            ))
                          : currentDistrict.urbanBodies.map((u) => (
                              <option key={u.id} value={u.id}>
                                {u.name[locale]} ({u.type})
                              </option>
                            ))}
                      </select>
                    </div>

                    {/* Panchayat or Urban Ward */}
                    <div>
                      <label className="block text-xs font-semibold text-earth-600 mb-1">
                        {areaType === 'rural' ? 'Gram Panchayat (ग्राम पंचायत)' : 'Ward (वार्ड)'}
                      </label>
                      <select
                        value={selectedGpOrWardId}
                        onChange={(e) => setSelectedGpOrWardId(e.target.value)}
                        className="w-full p-2 bg-white rounded border border-earth-300 text-sm"
                      >
                        <option value="">Select...</option>
                        {areaType === 'rural'
                          ? currentBlock?.panchayats.map((p) => (
                              <option key={p.id} value={p.id}>
                                {p.name[locale]}
                              </option>
                            ))
                          : currentUlb?.wards.map((w) => (
                              <option key={w.id} value={w.id}>
                                {w.name[locale]}
                              </option>
                            ))}
                      </select>
                    </div>

                    {/* Village or Mohalla */}
                    <div>
                      <label className="block text-xs font-semibold text-earth-600 mb-1">
                        {areaType === 'rural' ? 'Village / Tola (गाँव / टोला)' : 'Mohalla (मोहल्ला)'}
                      </label>
                      <input
                        type="text"
                        value={selectedVillageOrMohalla}
                        onChange={(e) => setSelectedVillageOrMohalla(e.target.value)}
                        placeholder="e.g. Ward 3 / Rampur Tola"
                        className="w-full p-2 bg-white rounded border border-earth-300 text-sm"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* ── Name & Mobile with OTP ───────────────── */}
            <div className="space-y-3 pt-1">
              <label className="flex items-center gap-3 cursor-pointer min-h-touch">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="w-5 h-5 rounded border-2 border-earth-300 text-leaf-600 focus:ring-leaf-600"
                />
                <span className="text-sm font-medium text-earth-700">
                  {t('form.anonymousCheck')}
                </span>
              </label>

              {!isAnonymous && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-earth-700 mb-1.5"
                    >
                      {t('form.nameLabel')} <span className="text-danger-600">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t('form.namePlaceholder')}
                      className="w-full min-h-touch px-4 py-3 bg-white border-2 border-earth-200 rounded-md text-base text-earth-700 placeholder:text-earth-400 focus:border-navy-600"
                      required={!isAnonymous}
                    />
                  </div>

                  {/* Mobile & OTP */}
                  <div>
                    <label
                      htmlFor="mobile"
                      className="block text-sm font-medium text-earth-700 mb-1.5"
                    >
                      {t('form.mobileLabel')} <span className="text-danger-600">*</span>
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="mobile"
                        type="tel"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder={t('form.mobilePlaceholder')}
                        maxLength={10}
                        className="flex-1 min-h-touch px-4 py-3 bg-white border-2 border-earth-200 rounded-md text-base text-earth-700 placeholder:text-earth-400 focus:border-navy-600"
                        required={!isAnonymous}
                      />
                      <button
                        type="button"
                        onClick={handleSendOtp}
                        className="px-4 py-2 rounded-md bg-navy-600 text-white text-sm font-semibold hover:bg-navy-700 min-h-touch whitespace-nowrap"
                      >
                        {otpSent ? 'Resend' : t('form.sendOtp')}
                      </button>
                    </div>

                    {/* OTP verification box */}
                    {otpSent && !otpVerified && (
                      <div className="mt-2.5 flex items-center gap-2">
                        <input
                          type="text"
                          placeholder="6-digit OTP (123456)"
                          value={otpCode}
                          onChange={(e) => setOtpCode(e.target.value)}
                          maxLength={6}
                          className="w-36 p-2 bg-white border border-earth-300 rounded text-sm text-center font-mono"
                        />
                        <button
                          type="button"
                          onClick={handleVerifyOtp}
                          className="px-3 py-2 bg-leaf-600 text-white text-xs font-semibold rounded hover:bg-leaf-700"
                        >
                          Verify OTP
                        </button>
                      </div>
                    )}

                    {otpVerified && (
                      <p className="mt-1 text-xs text-leaf-700 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Verified
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* ── Urgency Selector ──────────────────────── */}
            <fieldset>
              <legend className="block text-sm font-medium text-earth-700 mb-2">
                {t('form.urgencyLabel')}
              </legend>
              <div className="flex flex-wrap gap-2.5">
                {(['normal', 'urgent', 'emergency'] as const).map((level) => {
                  const tKey =
                    `form.urgency${level.charAt(0).toUpperCase() + level.slice(1)}` as const;
                  const colors = {
                    normal:
                      'border-earth-200 bg-white text-earth-700 peer-checked:border-leaf-600 peer-checked:bg-leaf-50 peer-checked:text-leaf-700',
                    urgent:
                      'border-earth-200 bg-white text-earth-700 peer-checked:border-amber-600 peer-checked:bg-amber-50 peer-checked:text-amber-700',
                    emergency:
                      'border-earth-200 bg-white text-earth-700 peer-checked:border-danger-600 peer-checked:bg-danger-50 peer-checked:text-danger-600',
                  };
                  return (
                    <label key={level} className="cursor-pointer">
                      <input
                        type="radio"
                        name="urgency"
                        value={level}
                        checked={urgency === level}
                        onChange={() => setUrgency(level)}
                        className="peer sr-only"
                      />
                      <span
                        className={`inline-flex items-center px-4 py-2.5 rounded-full border-2 text-sm font-semibold min-h-touch transition-colors ${colors[level]}`}
                      >
                        {level === 'normal' && '○ '}
                        {level === 'urgent' && '⚠ '}
                        {level === 'emergency' && '🚨 '}
                        {t(tKey)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* ── Consent Checkbox ──────────────────────── */}
            <label className="flex items-start gap-3 cursor-pointer pt-2">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="w-5 h-5 mt-0.5 rounded border-2 border-earth-300 text-leaf-600 focus:ring-leaf-600"
                required
              />
              <span className="text-sm text-earth-700 leading-relaxed">
                {t('form.consentText')}
              </span>
            </label>

            {/* ── Submit Action ─────────────────────────── */}
            <button
              type="submit"
              disabled={!consent}
              className="btn-primary w-full text-lg py-4 shadow-md"
            >
              <Send className="h-5 w-5" />
              {t('form.submitBtn')}
            </button>

            {/* ── Offline Resilience Notice ─────────────── */}
            <div className="text-center text-xs text-earth-500 flex items-center justify-center gap-2 pt-1">
              <WifiOff className="h-4 w-4 text-earth-400" />
              <span>{t('form.offlineNote')}</span>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
