'use client';

/**
 * ComplaintsContext — Shared state for complaints, routing rules, per-state
 * officer directory, and simulated SMS/WhatsApp notifications.
 *
 * Persisted in localStorage so complaints filed on the landing page immediately
 * appear in Tracking (#track) and in the Villager, Official, and Admin dashboards.
 */

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import {
  DEFAULT_ROUTING_RULES,
  DEFAULT_OFFICERS_BR,
  resolveRouting,
  type RoutingRule,
  type OfficerRole,
  type EscalationTier,
} from '@/data/routingData';

export type ComplaintStatus =
  | 'received'
  | 'assigned'
  | 'in_progress'
  | 'escalated'
  | 'resolved';

export type UrgencyLevel = 'normal' | 'urgent' | 'emergency';

export interface TimelineEvent {
  id: string;
  status: ComplaintStatus;
  title: { en: string; hi: string };
  note: string;
  actor: string;
  timestamp: string;
}

export interface ComplaintLocation {
  areaType: 'rural' | 'urban';
  stateCode: string;
  districtId: string;
  districtName: { en: string; hi: string };
  blockOrUlbName: { en: string; hi: string };
  gpOrWardName: { en: string; hi: string };
  villageOrMohalla: string;
  lgdCode?: string;
  // Precise GPS — privacy-first: shown ONLY to assigned official/admin
  latitude: number;
  longitude: number;
  accuracy?: number;
}

export interface ComplaintRecord {
  id: string; // e.g. JAB-2026-10421
  sectorId: string;
  subIssueId: string;
  title: string;
  description: string;
  urgency: UrgencyLevel;
  status: ComplaintStatus;
  escalationTier: EscalationTier;
  assignedRole: { en: string; hi: string };
  slaDays: number;
  daysOpen: number;
  location: ComplaintLocation;
  // Privacy-first: masked on public tracking, visible to official/admin
  citizenName: string;
  citizenMobile: string;
  isAnonymous: boolean;
  photoCount: number;
  photoThumbnails: string[];
  resolutionPhotoUrl?: string;
  rating?: number;
  citizenFeedback?: string;
  createdAt: string;
  updatedAt: string;
  timeline: TimelineEvent[];
}

export interface NotificationItem {
  id: string;
  channel: 'SMS' | 'WhatsApp' | 'System';
  recipient: string;
  complaintId?: string;
  title: { en: string; hi: string };
  message: { en: string; hi: string };
  timestamp: string;
  read: boolean;
}

export type UserPersona = 'villager' | 'official' | 'admin';

interface SubmitComplaintInput {
  sectorId: string;
  subIssueId: string;
  title: string;
  description: string;
  urgency: UrgencyLevel;
  location: ComplaintLocation;
  citizenName: string;
  citizenMobile: string;
  isAnonymous: boolean;
  photoThumbnails: string[];
}

interface ComplaintsContextValue {
  complaints: ComplaintRecord[];
  routingRules: RoutingRule[];
  officers: OfficerRole[];
  notifications: NotificationItem[];
  unreadCount: number;
  persona: UserPersona;
  setPersona: (p: UserPersona) => void;
  submitComplaint: (input: SubmitComplaintInput) => ComplaintRecord;
  updateComplaintStatus: (
    complaintId: string,
    newStatus: ComplaintStatus,
    note: string,
    actor: string
  ) => void;
  escalateComplaint: (complaintId: string, reason: string, actor: string) => void;
  rateComplaint: (complaintId: string, rating: number, feedback?: string) => void;
  reopenComplaint: (complaintId: string, reason: string) => void;
  upsertRoutingRule: (rule: RoutingRule) => void;
  deleteRoutingRule: (ruleId: string) => void;
  upsertOfficer: (officer: OfficerRole) => void;
  deleteOfficer: (officerId: string) => void;
  markAllNotificationsRead: () => void;
  resetDemoData: () => void;
}

const STORAGE_KEY = 'jan_awaaz_store_v1';

const SEED_COMPLAINTS: ComplaintRecord[] = [
  {
    id: 'JAB-2026-10421',
    sectorId: 'water',
    subIssueId: 'wat-handpump',
    title: 'Hand pump broken near Primary School Ward 3',
    description:
      'The community India Mark-II hand pump has been non-functional for 6 days. 45 families in Naktapur tola are facing severe drinking water shortage.',
    urgency: 'urgent',
    status: 'in_progress',
    escalationTier: 'ward_panchayat',
    assignedRole: { en: 'Ward Member & Mukhiya', hi: 'वार्ड सदस्य एवं मुखिया' },
    slaDays: 3,
    daysOpen: 2,
    location: {
      areaType: 'rural',
      stateCode: 'BR',
      districtId: 'gopalganj',
      districtName: { en: 'Gopalganj', hi: 'गोपालगंज' },
      blockOrUlbName: { en: 'Phulwaria', hi: 'फुलवरिया' },
      gpOrWardName: { en: 'Dhanrajpur', hi: 'धनराजपुर' },
      villageOrMohalla: 'Ward 3, Naktapur',
      lgdCode: '1001003',
      latitude: 26.4492,
      longitude: 84.3125,
      accuracy: 18,
    },
    citizenName: 'Ramesh Prasad',
    citizenMobile: '9835210421',
    isAnonymous: false,
    photoCount: 1,
    photoThumbnails: [],
    createdAt: '2026-11-09 10:15 AM',
    updatedAt: '2026-11-10 04:30 PM',
    timeline: [
      {
        id: 't1',
        status: 'received',
        title: { en: 'Complaint Received', hi: 'शिकायत प्राप्त हुई' },
        note: 'Registered via Jan Awaaz Bihar with GPS tag.',
        actor: 'System',
        timestamp: '2026-11-09 10:15 AM',
      },
      {
        id: 't2',
        status: 'assigned',
        title: { en: 'Assigned to Ward Member & Mukhiya', hi: 'वार्ड सदस्य एवं मुखिया को सौंपा गया' },
        note: 'Auto-routed via Rural Drinking Water rule (SLA: 3 days).',
        actor: 'Routing Engine',
        timestamp: '2026-11-09 10:16 AM',
      },
      {
        id: 't3',
        status: 'in_progress',
        title: { en: 'Work In Progress', hi: 'कार्य प्रगति पर है' },
        note: 'PHED mechanic inspected cylinder valve; replacement parts ordered.',
        actor: 'Mukhiya (Dhanrajpur GP)',
        timestamp: '2026-11-10 04:30 PM',
      },
    ],
  },
  {
    id: 'JAB-2026-10422',
    sectorId: 'employment',
    subIssueId: 'emp-wage-delay',
    title: 'MGNREGA wages delayed for 4 weeks (18 workers)',
    description:
      'Pond excavation work in Dhanrajpur was completed on 12 Oct. Muster roll was filled but FTO payment is still pending.',
    urgency: 'normal',
    status: 'escalated',
    escalationTier: 'block_ulb',
    assignedRole: { en: 'Block Officer (BDO / PO)', hi: 'प्रखंड अधिकारी (BDO / PO)' },
    slaDays: 5,
    daysOpen: 6,
    location: {
      areaType: 'rural',
      stateCode: 'BR',
      districtId: 'gopalganj',
      districtName: { en: 'Gopalganj', hi: 'गोपालगंज' },
      blockOrUlbName: { en: 'Phulwaria', hi: 'फुलवरिया' },
      gpOrWardName: { en: 'Dhanrajpur', hi: 'धनराजपुर' },
      villageOrMohalla: 'Ward 5, Dhanrajpur Khas',
      lgdCode: '1001005',
      latitude: 26.4531,
      longitude: 84.3189,
      accuracy: 25,
    },
    citizenName: 'Sunita Devi',
    citizenMobile: '9771450982',
    isAnonymous: false,
    photoCount: 0,
    photoThumbnails: [],
    createdAt: '2026-11-05 09:20 AM',
    updatedAt: '2026-11-10 11:00 AM',
    timeline: [
      {
        id: 't1',
        status: 'received',
        title: { en: 'Complaint Received', hi: 'शिकायत प्राप्त हुई' },
        note: 'Registered via voice input.',
        actor: 'System',
        timestamp: '2026-11-05 09:20 AM',
      },
      {
        id: 't2',
        status: 'assigned',
        title: { en: 'Assigned to Panchayat Rozgar Sevak', hi: 'पंचायत रोज़गार सेवक को सौंपा गया' },
        note: 'Routed for MGNREGA wage verification.',
        actor: 'Routing Engine',
        timestamp: '2026-11-05 09:21 AM',
      },
      {
        id: 't3',
        status: 'escalated',
        title: { en: 'Escalated to Block Programme Officer', hi: 'प्रखंड कार्यक्रम पदाधिकारी को अग्रसारित' },
        note: 'No response within 5-day SLA. Escalated automatically to Block level.',
        actor: 'SLA Monitor',
        timestamp: '2026-11-10 11:00 AM',
      },
    ],
  },
  {
    id: 'JAB-2026-10423',
    sectorId: 'environment',
    subIssueId: 'env-drainage',
    title: 'Open drain overflowing near Kankarbagh Road No. 4',
    description:
      'Main stormwater drain is blocked with plastic waste causing dirty water to enter lanes.',
    urgency: 'urgent',
    status: 'assigned',
    escalationTier: 'ward_panchayat',
    assignedRole: { en: 'Ward Councillor & Municipal Commissioner Office', hi: 'वार्ड पार्षद एवं नगर आयुक्त कार्यालय' },
    slaDays: 2,
    daysOpen: 1,
    location: {
      areaType: 'urban',
      stateCode: 'BR',
      districtId: 'patna',
      districtName: { en: 'Patna', hi: 'पटना' },
      blockOrUlbName: { en: 'Patna Municipal Corporation (Nagar Nigam)', hi: 'पटना नगर निगम' },
      gpOrWardName: { en: 'Ward 22 - Kankarbagh', hi: 'वार्ड 22 - कंकड़बाग' },
      villageOrMohalla: 'Lohia Nagar',
      lgdCode: '24950122',
      latitude: 25.5995,
      longitude: 85.1588,
      accuracy: 12,
    },
    citizenName: 'Anand Kumar',
    citizenMobile: '9431011223',
    isAnonymous: false,
    photoCount: 2,
    photoThumbnails: [],
    createdAt: '2026-11-10 02:10 PM',
    updatedAt: '2026-11-10 02:12 PM',
    timeline: [
      {
        id: 't1',
        status: 'received',
        title: { en: 'Complaint Received', hi: 'शिकायत प्राप्त हुई' },
        note: 'Urban geo-tag detected inside Patna Nagar Nigam.',
        actor: 'System',
        timestamp: '2026-11-10 02:10 PM',
      },
      {
        id: 't2',
        status: 'assigned',
        title: { en: 'Assigned to Ward Councillor & PMC', hi: 'वार्ड पार्षद एवं नगर निगम को सौंपा गया' },
        note: 'Routed to Ward 22 Sanitation Circle.',
        actor: 'Routing Engine',
        timestamp: '2026-11-10 02:12 PM',
      },
    ],
  },
  {
    id: 'JAB-2026-10424',
    sectorId: 'electricity',
    subIssueId: 'elec-transformer',
    title: '63 KVA transformer burnt in Kanti Uttar',
    description:
      'Transformer sparked last night due to overload; entire Ward 1 is without power since 14 hours.',
    urgency: 'emergency',
    status: 'assigned',
    escalationTier: 'block_ulb',
    assignedRole: { en: 'Junior Engineer (NBPDCL / SBPDCL)', hi: 'कनीय अभियंता (बिजली विभाग)' },
    slaDays: 2,
    daysOpen: 1,
    location: {
      areaType: 'rural',
      stateCode: 'BR',
      districtId: 'muzaffarpur',
      districtName: { en: 'Muzaffarpur', hi: 'मुजफ्फरपुर' },
      blockOrUlbName: { en: 'Kanti', hi: 'कांटी' },
      gpOrWardName: { en: 'Kanti Uttar', hi: 'कांटी उत्तर' },
      villageOrMohalla: 'Thermal Gate Area',
      lgdCode: '1002001',
      latitude: 26.1972,
      longitude: 85.2914,
      accuracy: 20,
    },
    citizenName: 'Anonymous Citizen',
    citizenMobile: '9934099881',
    isAnonymous: true,
    photoCount: 1,
    photoThumbnails: [],
    createdAt: '2026-11-11 07:45 AM',
    updatedAt: '2026-11-11 07:46 AM',
    timeline: [
      {
        id: 't1',
        status: 'received',
        title: { en: 'Emergency Complaint Received', hi: 'आपातकालीन शिकायत प्राप्त' },
        note: 'Filed anonymously with photo evidence.',
        actor: 'System',
        timestamp: '2026-11-11 07:45 AM',
      },
      {
        id: 't2',
        status: 'assigned',
        title: { en: 'Assigned to NBPDCL Junior Engineer', hi: 'NBPDCL कनीय अभियंता को सौंपा गया' },
        note: 'High-priority SMS alert dispatched.',
        actor: 'Routing Engine',
        timestamp: '2026-11-11 07:46 AM',
      },
    ],
  },
  {
    id: 'JAB-2026-10425',
    sectorId: 'roads',
    subIssueId: 'road-streetlight',
    title: '8 solar street lights not working on Sabbalpur main road',
    description:
      'Batteries appear dead; road is completely dark after 6 PM making movement unsafe for women and elders.',
    urgency: 'normal',
    status: 'resolved',
    escalationTier: 'ward_panchayat',
    assignedRole: { en: 'Ward Member & Mukhiya', hi: 'वार्ड सदस्य एवं मुखिया' },
    slaDays: 3,
    daysOpen: 3,
    location: {
      areaType: 'rural',
      stateCode: 'BR',
      districtId: 'patna',
      districtName: { en: 'Patna', hi: 'पटना' },
      blockOrUlbName: { en: 'Patna Sadar', hi: 'पटना सदर' },
      gpOrWardName: { en: 'Sabbalpur', hi: 'सब्बलपुर' },
      villageOrMohalla: 'Ward 1, Sabbalpur Khas',
      lgdCode: '1000101',
      latitude: 25.6311,
      longitude: 85.2112,
      accuracy: 15,
    },
    citizenName: 'Manoj Yadav',
    citizenMobile: '9835210421',
    isAnonymous: false,
    photoCount: 2,
    photoThumbnails: [],
    rating: 5,
    citizenFeedback: 'Quickly repaired within 3 days!',
    createdAt: '2026-11-02 06:00 PM',
    updatedAt: '2026-11-05 03:20 PM',
    timeline: [
      {
        id: 't1',
        status: 'received',
        title: { en: 'Complaint Received', hi: 'शिकायत प्राप्त हुई' },
        note: 'Logged via mobile web.',
        actor: 'System',
        timestamp: '2026-11-02 06:00 PM',
      },
      {
        id: 't2',
        status: 'assigned',
        title: { en: 'Assigned to Ward Member & Mukhiya', hi: 'वार्ड सदस्य एवं मुखिया को सौंपा गया' },
        note: 'Assigned to Sabbalpur GP.',
        actor: 'Routing Engine',
        timestamp: '2026-11-02 06:02 PM',
      },
      {
        id: 't3',
        status: 'in_progress',
        title: { en: 'Technician Dispatched', hi: 'तकनीशियन भेजा गया' },
        note: 'Solar maintenance vendor checked poles 1 to 8.',
        actor: 'Panchayat Secretary',
        timestamp: '2026-11-04 11:00 AM',
      },
      {
        id: 't4',
        status: 'resolved',
        title: { en: 'Resolved', hi: 'समाधान हुआ' },
        note: 'All 8 solar street lights repaired and verified working at night.',
        actor: 'Mukhiya (Sabbalpur)',
        timestamp: '2026-11-05 03:20 PM',
      },
    ],
  },
];

const SEED_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    channel: 'WhatsApp',
    recipient: '+91 98352-10421',
    complaintId: 'JAB-2026-10421',
    title: { en: 'Status Update: In Progress', hi: 'स्थिति अपडेट: कार्य प्रगति पर' },
    message: {
      en: 'Your complaint JAB-2026-10421 (Hand pump broken) is now In Progress. PHED mechanic inspected the site.',
      hi: 'आपकी शिकायत JAB-2026-10421 (हैंडपंप ख़राब) पर कार्य प्रगति पर है। PHED मिस्त्री ने स्थल का निरीक्षण किया।',
    },
    timestamp: '2026-11-10 04:30 PM',
    read: false,
  },
  {
    id: 'notif-2',
    channel: 'SMS',
    recipient: 'Block Officer (Phulwaria)',
    complaintId: 'JAB-2026-10422',
    title: { en: 'SLA Escalation Alert', hi: 'SLA अग्रसारण अलर्ट' },
    message: {
      en: 'Complaint JAB-2026-10422 (MGNREGA wage delay) crossed 5-day SLA and escalated to Block Programme Officer.',
      hi: 'शिकायत JAB-2026-10422 (मनरेगा मज़दूरी देरी) 5-दिन SLA पार होने पर प्रखंड कार्यक्रम पदाधिकारी को भेजी गई।',
    },
    timestamp: '2026-11-10 11:00 AM',
    read: false,
  },
];

const ComplaintsContext = createContext<ComplaintsContextValue | undefined>(undefined);

function formatNow(): string {
  return new Date().toLocaleString('en-IN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function ComplaintsProvider({ children }: { children: ReactNode }) {
  const [complaints, setComplaints] = useState<ComplaintRecord[]>(SEED_COMPLAINTS);
  const [routingRules, setRoutingRules] = useState<RoutingRule[]>(DEFAULT_ROUTING_RULES);
  const [officers, setOfficers] = useState<OfficerRole[]>(DEFAULT_OFFICERS_BR);
  const [notifications, setNotifications] = useState<NotificationItem[]>(SEED_NOTIFICATIONS);
  const [persona, setPersona] = useState<UserPersona>('villager');
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.complaints)) setComplaints(parsed.complaints);
        if (Array.isArray(parsed.routingRules)) setRoutingRules(parsed.routingRules);
        if (Array.isArray(parsed.officers)) setOfficers(parsed.officers);
        if (Array.isArray(parsed.notifications)) setNotifications(parsed.notifications);
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist to localStorage after hydration
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ complaints, routingRules, officers, notifications })
      );
    } catch {
      // ignore quota errors
    }
  }, [complaints, routingRules, officers, notifications, hydrated]);

  const pushNotification = useCallback((item: Omit<NotificationItem, 'id' | 'timestamp' | 'read'>) => {
    const newNotif: NotificationItem = {
      ...item,
      id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: formatNow(),
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  }, []);

  const submitComplaint = useCallback(
    (input: SubmitComplaintInput): ComplaintRecord => {
      const rule = resolveRouting(
        input.sectorId,
        input.subIssueId,
        input.location.areaType,
        routingRules
      );
      const randomSeq = Math.floor(10000 + Math.random() * 90000);
      const id = `JAB-2026-${randomSeq}`;
      const now = formatNow();

      const newRecord: ComplaintRecord = {
        id,
        sectorId: input.sectorId,
        subIssueId: input.subIssueId,
        title: input.title,
        description: input.description,
        urgency: input.urgency,
        status: 'assigned',
        escalationTier: 'ward_panchayat',
        assignedRole: rule.primaryRole,
        slaDays: rule.slaDays,
        daysOpen: 0,
        location: input.location,
        citizenName: input.isAnonymous ? 'Anonymous Citizen' : input.citizenName || 'Citizen',
        citizenMobile: input.citizenMobile || '0000000000',
        isAnonymous: input.isAnonymous,
        photoCount: input.photoThumbnails.length,
        photoThumbnails: input.photoThumbnails,
        createdAt: now,
        updatedAt: now,
        timeline: [
          {
            id: `tl-${Date.now()}-1`,
            status: 'received',
            title: { en: 'Complaint Received', hi: 'शिकायत प्राप्त हुई' },
            note: `Registered in ${input.location.areaType === 'rural' ? 'Gram Panchayat' : 'Nagar Nikay'} mode.`,
            actor: 'System',
            timestamp: now,
          },
          {
            id: `tl-${Date.now()}-2`,
            status: 'assigned',
            title: {
              en: `Assigned to ${rule.primaryRole.en}`,
              hi: `${rule.primaryRole.hi} को सौंपा गया`,
            },
            note: `Auto-routed via rule (${rule.id}). Escalation SLA: ${rule.slaDays} days.`,
            actor: 'Routing Engine',
            timestamp: now,
          },
        ],
      };

      setComplaints((prev) => [newRecord, ...prev]);

      // Notify Citizen (SMS/WhatsApp simulation)
      if (input.citizenMobile) {
        pushNotification({
          channel: 'WhatsApp',
          recipient: `+91 ${input.citizenMobile}`,
          complaintId: id,
          title: {
            en: 'Complaint Registered Confirmation',
            hi: 'शिकायत दर्ज होने की पुष्टि',
          },
          message: {
            en: `Complaint ${id} registered & assigned to ${rule.primaryRole.en}. Track at Jan Awaaz Bihar.`,
            hi: `शिकायत ${id} दर्ज हो गई है और ${rule.primaryRole.hi} को भेज दी गई है।`,
          },
        });
      }

      // Notify Assigned Official
      pushNotification({
        channel: 'SMS',
        recipient: rule.primaryRole.en,
        complaintId: id,
        title: {
          en: `New ${input.urgency.toUpperCase()} Issue Assigned`,
          hi: `नई शिकायत प्राप्त (${input.urgency})`,
        },
        message: {
          en: `${id}: "${input.title}" in ${input.location.districtName.en} (${input.location.gpOrWardName.en}).`,
          hi: `${id}: "${input.title}" — ${input.location.districtName.hi} (${input.location.gpOrWardName.hi})।`,
        },
      });

      return newRecord;
    },
    [routingRules, pushNotification]
  );

  const updateComplaintStatus = useCallback(
    (complaintId: string, newStatus: ComplaintStatus, note: string, actor: string) => {
      const now = formatNow();
      const statusLabels: Record<ComplaintStatus, { en: string; hi: string }> = {
        received: { en: 'Received', hi: 'प्राप्त' },
        assigned: { en: 'Assigned', hi: 'सौंपा गया' },
        in_progress: { en: 'Work In Progress', hi: 'कार्य प्रगति पर' },
        escalated: { en: 'Escalated', hi: 'उच्च अधिकारी को अग्रसारित' },
        resolved: { en: 'Issue Resolved', hi: 'समस्या का समाधान हुआ' },
      };

      setComplaints((prev) =>
        prev.map((c) => {
          if (c.id !== complaintId) return c;
          const updated: ComplaintRecord = {
            ...c,
            status: newStatus,
            updatedAt: now,
            timeline: [
              ...c.timeline,
              {
                id: `tl-${Date.now()}`,
                status: newStatus,
                title: statusLabels[newStatus],
                note: note || `Status updated to ${newStatus}.`,
                actor,
                timestamp: now,
              },
            ],
          };
          return updated;
        })
      );

      pushNotification({
        channel: 'SMS',
        recipient: complaintId,
        complaintId,
        title: statusLabels[newStatus],
        message: {
          en: `${complaintId} updated to "${statusLabels[newStatus].en}" by ${actor}. Note: ${note}`,
          hi: `${complaintId} की स्थिति "${statusLabels[newStatus].hi}" हो गई है (${actor})।`,
        },
      });
    },
    [pushNotification]
  );

  const escalateComplaint = useCallback(
    (complaintId: string, reason: string, actor: string) => {
      const now = formatNow();
      const tierOrder: EscalationTier[] = [
        'ward_panchayat',
        'block_ulb',
        'district',
        'division',
      ];
      const tierLabels: Record<EscalationTier, { en: string; hi: string }> = {
        ward_panchayat: { en: 'Ward Member / Mukhiya', hi: 'वार्ड सदस्य / मुखिया' },
        block_ulb: { en: 'Block Officer / Municipal Commissioner', hi: 'प्रखंड अधिकारी / नगर आयुक्त' },
        district: { en: 'District Magistrate (DM / DDC)', hi: 'जिलाधिकारी (DM / DDC)' },
        division: { en: 'Divisional Commissioner', hi: 'प्रमंडलीय आयुक्त' },
      };

      let nextRoleForNotif = tierLabels.block_ulb;

      setComplaints((prev) =>
        prev.map((c) => {
          if (c.id !== complaintId) return c;
          const currentIdx = tierOrder.indexOf(c.escalationTier);
          const nextTier = tierOrder[Math.min(currentIdx + 1, tierOrder.length - 1)];
          const nextRole = tierLabels[nextTier];
          nextRoleForNotif = nextRole;

          return {
            ...c,
            status: 'escalated',
            escalationTier: nextTier,
            assignedRole: nextRole,
            updatedAt: now,
            timeline: [
              ...c.timeline,
              {
                id: `tl-${Date.now()}`,
                status: 'escalated',
                title: {
                  en: `Escalated to ${nextRole.en}`,
                  hi: `${nextRole.hi} को अग्रसारित`,
                },
                note: reason || 'Escalated for higher-level intervention.',
                actor,
                timestamp: now,
              },
            ],
          };
        })
      );

      pushNotification({
        channel: 'System',
        recipient: nextRoleForNotif.en,
        complaintId,
        title: { en: 'Complaint Escalated', hi: 'शिकायत अग्रसारित' },
        message: {
          en: `${complaintId} has been escalated to ${nextRoleForNotif.en}. Reason: ${reason}`,
          hi: `शिकायत ${complaintId} को ${nextRoleForNotif.hi} के पास भेजा गया है।`,
        },
      });
    },
    [pushNotification]
  );

  const rateComplaint = useCallback((complaintId: string, rating: number, feedback?: string) => {
    setComplaints((prev) =>
      prev.map((c) =>
        c.id === complaintId ? { ...c, rating, citizenFeedback: feedback } : c
      )
    );
  }, []);

  const reopenComplaint = useCallback(
    (complaintId: string, reason: string) => {
      updateComplaintStatus(
        complaintId,
        'escalated',
        `Reopened by citizen: ${reason}`,
        'Citizen'
      );
    },
    [updateComplaintStatus]
  );

  const upsertRoutingRule = useCallback((rule: RoutingRule) => {
    setRoutingRules((prev) => {
      const exists = prev.some((r) => r.id === rule.id);
      if (exists) return prev.map((r) => (r.id === rule.id ? rule : r));
      return [rule, ...prev];
    });
  }, []);

  const deleteRoutingRule = useCallback((ruleId: string) => {
    setRoutingRules((prev) => prev.filter((r) => r.id !== ruleId));
  }, []);

  const upsertOfficer = useCallback((officer: OfficerRole) => {
    setOfficers((prev) => {
      const exists = prev.some((o) => o.id === officer.id);
      if (exists) return prev.map((o) => (o.id === officer.id ? officer : o));
      return [officer, ...prev];
    });
  }, []);

  const deleteOfficer = useCallback((officerId: string) => {
    setOfficers((prev) => prev.filter((o) => o.id !== officerId));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const resetDemoData = useCallback(() => {
    setComplaints(SEED_COMPLAINTS);
    setRoutingRules(DEFAULT_ROUTING_RULES);
    setOfficers(DEFAULT_OFFICERS_BR);
    setNotifications(SEED_NOTIFICATIONS);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <ComplaintsContext.Provider
      value={{
        complaints,
        routingRules,
        officers,
        notifications,
        unreadCount,
        persona,
        setPersona,
        submitComplaint,
        updateComplaintStatus,
        escalateComplaint,
        rateComplaint,
        reopenComplaint,
        upsertRoutingRule,
        deleteRoutingRule,
        upsertOfficer,
        deleteOfficer,
        markAllNotificationsRead,
        resetDemoData,
      }}
    >
      {children}
    </ComplaintsContext.Provider>
  );
}

export function useComplaints(): ComplaintsContextValue {
  const ctx = useContext(ComplaintsContext);
  if (!ctx) throw new Error('useComplaints must be used within <ComplaintsProvider>');
  return ctx;
}
