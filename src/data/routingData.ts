/**
 * Routing Logic, Escalation Chains, and Per-State Officer Role Directory.
 *
 * - Supports Rural (Gram Panchayat) and Urban (Nagar Nikay) hierarchies.
 * - Per-state directory keyed by state code ('BR' for Bihar first) so other states can be added.
 * - Any contact/data not sourced from an official open API is marked `verificationStatus: 'to be verified'`.
 */

export type AreaType = 'rural' | 'urban' | 'both';

export type EscalationTier =
  | 'ward_panchayat'
  | 'block_ulb'
  | 'district'
  | 'division';

export interface OfficerRole {
  id: string;
  stateCode: string; // e.g. 'BR'
  roleTitle: { en: string; hi: string };
  tier: EscalationTier;
  areaType: AreaType;
  districtId?: string; // optional district scope
  officerName: string;
  department: string;
  contactMasked: string;
  verificationStatus: 'verified' | 'to be verified';
}

export interface RoutingRule {
  id: string;
  sectorId: string;
  subIssueId: string; // '*' means fallback for all sub-issues in that sector
  areaType: AreaType;
  primaryRole: { en: string; hi: string };
  secondaryRole: { en: string; hi: string };
  escalationChain: {
    tier: EscalationTier;
    role: { en: string; hi: string };
    slaDays: number;
  }[];
  slaDays: number; // Days before auto/manual escalation from primary level
}

export const SUPPORTED_STATES = [
  { code: 'BR', name: { en: 'Bihar', hi: 'बिहार' }, active: true },
  { code: 'JH', name: { en: 'Jharkhand (Planned)', hi: 'झारखंड (प्रस्तावित)' }, active: false },
  { code: 'UP', name: { en: 'Uttar Pradesh (Planned)', hi: 'उत्तर प्रदेश (प्रस्तावित)' }, active: false },
];

/**
 * Per-state Officer Role Directory (Bihar first).
 * Official LGD names are used for administrative units; personal officer contacts are marked "to be verified".
 */
export const DEFAULT_OFFICERS_BR: OfficerRole[] = [
  {
    id: 'off-br-1',
    stateCode: 'BR',
    roleTitle: { en: 'Ward Member & Mukhiya', hi: 'वार्ड सदस्य एवं मुखिया' },
    tier: 'ward_panchayat',
    areaType: 'rural',
    districtId: 'gopalganj',
    officerName: 'Gram Panchayat Representative (Dhanrajpur)',
    department: 'Panchayati Raj Department',
    contactMasked: '+91 94310-XXXXX',
    verificationStatus: 'to be verified',
  },
  {
    id: 'off-br-2',
    stateCode: 'BR',
    roleTitle: { en: 'Panchayat Rozgar Sevak (PRS)', hi: 'पंचायत रोज़गार सेवक' },
    tier: 'ward_panchayat',
    areaType: 'rural',
    districtId: 'gopalganj',
    officerName: 'Block MGNREGA Cell (Phulwaria)',
    department: 'Rural Development Department',
    contactMasked: '+91 94312-XXXXX',
    verificationStatus: 'to be verified',
  },
  {
    id: 'off-br-3',
    stateCode: 'BR',
    roleTitle: { en: 'Block Development Officer (BDO)', hi: 'प्रखंड विकास पदाधिकारी (BDO)' },
    tier: 'block_ulb',
    areaType: 'rural',
    districtId: 'patna',
    officerName: 'BDO Office (Patna Sadar)',
    department: 'Rural Development Department',
    contactMasked: '+91 94318-XXXXX',
    verificationStatus: 'to be verified',
  },
  {
    id: 'off-br-4',
    stateCode: 'BR',
    roleTitle: { en: 'Junior Engineer (Block / RWD)', hi: 'कनीय अभियंता (प्रखंड / RWD)' },
    tier: 'block_ulb',
    areaType: 'rural',
    districtId: 'gopalganj',
    officerName: 'Rural Works Dept. JE',
    department: 'Rural Works Department (RWD)',
    contactMasked: '+91 94314-XXXXX',
    verificationStatus: 'to be verified',
  },
  {
    id: 'off-br-5',
    stateCode: 'BR',
    roleTitle: { en: 'ANM / ASHA & Block Health Manager', hi: 'ANM / आशा एवं प्रखंड स्वास्थ्य प्रबंधक' },
    tier: 'ward_panchayat',
    areaType: 'rural',
    districtId: 'muzaffarpur',
    officerName: 'PHC Health Desk (Kanti)',
    department: 'Health Department, Bihar',
    contactMasked: '+91 94316-XXXXX',
    verificationStatus: 'to be verified',
  },
  {
    id: 'off-br-6',
    stateCode: 'BR',
    roleTitle: { en: 'Ward Councillor & Municipal Commissioner Office', hi: 'वार्ड पार्षद एवं नगर आयुक्त कार्यालय' },
    tier: 'ward_panchayat',
    areaType: 'urban',
    districtId: 'patna',
    officerName: 'PMC Circle Officer (Kankarbagh)',
    department: 'Urban Development & Housing Dept.',
    contactMasked: '+91 612-222XXXX',
    verificationStatus: 'to be verified',
  },
  {
    id: 'off-br-7',
    stateCode: 'BR',
    roleTitle: { en: 'Municipal / PHED Water Engineer', hi: 'नगर / PHED जल अभियंता' },
    tier: 'block_ulb',
    areaType: 'urban',
    districtId: 'patna',
    officerName: 'PHED Urban Division Patna',
    department: 'Public Health Engineering Dept. (PHED)',
    contactMasked: '+91 612-254XXXX',
    verificationStatus: 'to be verified',
  },
  {
    id: 'off-br-8',
    stateCode: 'BR',
    roleTitle: { en: 'Junior Engineer (Electricity / DISCOM)', hi: 'कनीय अभियंता (बिजली विभाग)' },
    tier: 'block_ulb',
    areaType: 'both',
    districtId: 'patna',
    officerName: 'NBPDCL / SBPDCL Section JE',
    department: 'Energy Department, Bihar',
    contactMasked: '1912 / +91 92644-XXXXX',
    verificationStatus: 'to be verified',
  },
  {
    id: 'off-br-9',
    stateCode: 'BR',
    roleTitle: { en: 'District Magistrate (DM) / DDC', hi: 'जिलाधिकारी (DM) / DDC' },
    tier: 'district',
    areaType: 'both',
    officerName: 'District Public Grievance Cell',
    department: 'District Administration',
    contactMasked: 'District Helpline (To be verified)',
    verificationStatus: 'to be verified',
  },
  {
    id: 'off-br-10',
    stateCode: 'BR',
    roleTitle: { en: 'Divisional Commissioner', hi: 'प्रमंडलीय आयुक्त' },
    tier: 'division',
    areaType: 'both',
    officerName: 'Divisional Grievance Office',
    department: 'General Administration Dept.',
    contactMasked: 'Division Office (To be verified)',
    verificationStatus: 'to be verified',
  },
];

const STANDARD_RURAL_ESCALATION = [
  { tier: 'ward_panchayat' as EscalationTier, role: { en: 'Ward Member / Mukhiya', hi: 'वार्ड सदस्य / मुखिया' }, slaDays: 3 },
  { tier: 'block_ulb' as EscalationTier, role: { en: 'Block Officer (BDO / PO)', hi: 'प्रखंड अधिकारी (BDO / PO)' }, slaDays: 5 },
  { tier: 'district' as EscalationTier, role: { en: 'District Magistrate / DDC', hi: 'जिलाधिकारी / DDC' }, slaDays: 7 },
  { tier: 'division' as EscalationTier, role: { en: 'Divisional Commissioner', hi: 'प्रमंडलीय आयुक्त' }, slaDays: 10 },
];

const STANDARD_URBAN_ESCALATION = [
  { tier: 'ward_panchayat' as EscalationTier, role: { en: 'Ward Councillor', hi: 'वार्ड पार्षद' }, slaDays: 3 },
  { tier: 'block_ulb' as EscalationTier, role: { en: 'Municipal Commissioner / EO', hi: 'नगर आयुक्त / कार्यपालक पदाधिकारी' }, slaDays: 5 },
  { tier: 'district' as EscalationTier, role: { en: 'District Magistrate (DM)', hi: 'जिलाधिकारी (DM)' }, slaDays: 7 },
  { tier: 'division' as EscalationTier, role: { en: 'Divisional Commissioner', hi: 'प्रमंडलीय आयुक्त' }, slaDays: 10 },
];

/**
 * Default Admin-Editable Routing Table
 * Maps (sectorId + subIssueId + areaType) -> Responsible Roles & Escalation SLA
 */
export const DEFAULT_ROUTING_RULES: RoutingRule[] = [
  // Drinking Water (Rural & Urban)
  {
    id: 'rule-wat-rural-handpump',
    sectorId: 'water',
    subIssueId: 'wat-handpump',
    areaType: 'rural',
    primaryRole: { en: 'Ward Member & Mukhiya', hi: 'वार्ड सदस्य एवं मुखिया' },
    secondaryRole: { en: 'Block JE (PHED / Jal Jeevan)', hi: 'प्रखंड कनीय अभियंता (PHED)' },
    escalationChain: STANDARD_RURAL_ESCALATION,
    slaDays: 3,
  },
  {
    id: 'rule-wat-rural-all',
    sectorId: 'water',
    subIssueId: '*',
    areaType: 'rural',
    primaryRole: { en: 'Ward Member & Mukhiya', hi: 'वार्ड सदस्य एवं मुखिया' },
    secondaryRole: { en: 'Block PHED Engineer', hi: 'प्रखंड PHED अभियंता' },
    escalationChain: STANDARD_RURAL_ESCALATION,
    slaDays: 3,
  },
  {
    id: 'rule-wat-urban-all',
    sectorId: 'water',
    subIssueId: '*',
    areaType: 'urban',
    primaryRole: { en: 'Municipal / PHED Engineer', hi: 'नगर / PHED जल अभियंता' },
    secondaryRole: { en: 'Ward Councillor & Municipal Commissioner', hi: 'वार्ड पार्षद एवं नगर आयुक्त' },
    escalationChain: STANDARD_URBAN_ESCALATION,
    slaDays: 3,
  },
  // Employment & Wages (MGNREGA)
  {
    id: 'rule-emp-rural-wage',
    sectorId: 'employment',
    subIssueId: '*',
    areaType: 'rural',
    primaryRole: { en: 'Panchayat Rozgar Sevak & Programme Officer (Block)', hi: 'पंचायत रोज़गार सेवक एवं कार्यक्रम पदाधिकारी (प्रखंड)' },
    secondaryRole: { en: 'District Programme Coordinator (DDC)', hi: 'जिला कार्यक्रम समन्वयक (DDC)' },
    escalationChain: STANDARD_RURAL_ESCALATION,
    slaDays: 5,
  },
  {
    id: 'rule-emp-urban',
    sectorId: 'employment',
    subIssueId: '*',
    areaType: 'urban',
    primaryRole: { en: 'Urban Livelihoods Officer (DAY-NULM)', hi: 'शहरी आजीविका पदाधिकारी' },
    secondaryRole: { en: 'Municipal Commissioner / EO', hi: 'नगर आयुक्त / कार्यपालक पदाधिकारी' },
    escalationChain: STANDARD_URBAN_ESCALATION,
    slaDays: 5,
  },
  // Roads & Streetlights
  {
    id: 'rule-roads-rural-light',
    sectorId: 'roads',
    subIssueId: 'road-streetlight',
    areaType: 'rural',
    primaryRole: { en: 'Ward Member & Mukhiya', hi: 'वार्ड सदस्य एवं मुखिया' },
    secondaryRole: { en: 'BDO / Block Engineer', hi: 'BDO / प्रखंड अभियंता' },
    escalationChain: STANDARD_RURAL_ESCALATION,
    slaDays: 3,
  },
  {
    id: 'rule-roads-rural-damage',
    sectorId: 'roads',
    subIssueId: '*',
    areaType: 'rural',
    primaryRole: { en: 'Block Junior Engineer (RWD / PMGSY)', hi: 'प्रखंड कनीय अभियंता (RWD / PMGSY)' },
    secondaryRole: { en: 'Executive Engineer (RWD)', hi: 'कार्यपालक अभियंता (RWD)' },
    escalationChain: STANDARD_RURAL_ESCALATION,
    slaDays: 5,
  },
  {
    id: 'rule-roads-urban',
    sectorId: 'roads',
    subIssueId: '*',
    areaType: 'urban',
    primaryRole: { en: 'Ward Councillor & Municipal Commissioner Office', hi: 'वार्ड पार्षद एवं नगर आयुक्त कार्यालय' },
    secondaryRole: { en: 'Municipal Executive Engineer', hi: 'नगर कार्यपालक अभियंता' },
    escalationChain: STANDARD_URBAN_ESCALATION,
    slaDays: 3,
  },
  // Environment & Waste (Garbage / Drainage)
  {
    id: 'rule-env-urban',
    sectorId: 'environment',
    subIssueId: '*',
    areaType: 'urban',
    primaryRole: { en: 'Ward Councillor & Municipal Commissioner Office', hi: 'वार्ड पार्षद एवं नगर आयुक्त कार्यालय' },
    secondaryRole: { en: 'Sanitation Inspector (ULB)', hi: 'स्वच्छता निरीक्षक (नगर निकाय)' },
    escalationChain: STANDARD_URBAN_ESCALATION,
    slaDays: 2,
  },
  {
    id: 'rule-env-rural',
    sectorId: 'environment',
    subIssueId: '*',
    areaType: 'rural',
    primaryRole: { en: 'Swachhata Supervisor & Mukhiya', hi: 'स्वच्छता पर्यवेक्षक एवं मुखिया' },
    secondaryRole: { en: 'Block Coordinator (Lohiya Swachh Bihar)', hi: 'प्रखंड समन्वयक (लोहिया स्वच्छ बिहार)' },
    escalationChain: STANDARD_RURAL_ESCALATION,
    slaDays: 3,
  },
  // Housing
  {
    id: 'rule-housing-rural',
    sectorId: 'housing',
    subIssueId: '*',
    areaType: 'rural',
    primaryRole: { en: 'Gramin Awas Sahayak & Panchayat Secretary', hi: 'ग्रामीण आवास सहायक एवं पंचायत सचिव' },
    secondaryRole: { en: 'Block Development Officer (BDO)', hi: 'प्रखंड विकास पदाधिकारी (BDO)' },
    escalationChain: STANDARD_RURAL_ESCALATION,
    slaDays: 5,
  },
  {
    id: 'rule-housing-urban',
    sectorId: 'housing',
    subIssueId: '*',
    areaType: 'urban',
    primaryRole: { en: 'PMAY-U Nodal Officer (ULB)', hi: 'PMAY-U नोडल पदाधिकारी (नगर निकाय)' },
    secondaryRole: { en: 'Municipal Commissioner / EO', hi: 'नगर आयुक्त / कार्यपालक पदाधिकारी' },
    escalationChain: STANDARD_URBAN_ESCALATION,
    slaDays: 5,
  },
  // Agriculture
  {
    id: 'rule-agri-all',
    sectorId: 'agriculture',
    subIssueId: '*',
    areaType: 'both',
    primaryRole: { en: 'Kisan Salahkar & Agriculture Coordinator', hi: 'किसान सलाहकार एवं कृषि समन्वयक' },
    secondaryRole: { en: 'Block Agriculture Officer (BAO)', hi: 'प्रखंड कृषि पदाधिकारी (BAO)' },
    escalationChain: STANDARD_RURAL_ESCALATION,
    slaDays: 5,
  },
  // Health
  {
    id: 'rule-health-all',
    sectorId: 'health',
    subIssueId: '*',
    areaType: 'both',
    primaryRole: { en: 'ANM / ASHA & Block Health Manager', hi: 'ANM / आशा एवं प्रखंड स्वास्थ्य प्रबंधक' },
    secondaryRole: { en: 'Medical Officer In-Charge (MOIC) / Civil Surgeon', hi: 'प्रभारी चिकित्सा पदाधिकारी / सिविल सर्जन' },
    escalationChain: STANDARD_RURAL_ESCALATION,
    slaDays: 2,
  },
  // Education
  {
    id: 'rule-edu-all',
    sectorId: 'education',
    subIssueId: '*',
    areaType: 'both',
    primaryRole: { en: 'Head Teacher & Block Education Officer (BEO)', hi: 'प्रधानाध्यापक एवं प्रखंड शिक्षा पदाधिकारी (BEO)' },
    secondaryRole: { en: 'District Education Officer (DEO)', hi: 'जिला शिक्षा पदाधिकारी (DEO)' },
    escalationChain: STANDARD_RURAL_ESCALATION,
    slaDays: 4,
  },
  // Electricity
  {
    id: 'rule-elec-all',
    sectorId: 'electricity',
    subIssueId: '*',
    areaType: 'both',
    primaryRole: { en: 'Junior Engineer (NBPDCL / SBPDCL)', hi: 'कनीय अभियंता (बिजली विभाग)' },
    secondaryRole: { en: 'Assistant Electrical Engineer', hi: 'सहायक विद्युत अभियंता' },
    escalationChain: STANDARD_RURAL_ESCALATION,
    slaDays: 2,
  },
  // Social Welfare & Pensions
  {
    id: 'rule-welfare-all',
    sectorId: 'welfare',
    subIssueId: '*',
    areaType: 'both',
    primaryRole: { en: 'Panchayat Secretary / Ward Clerk & BDO / EO', hi: 'पंचायत सचिव / वार्ड लिपिक एवं BDO / EO' },
    secondaryRole: { en: 'District Social Security / Supply Officer', hi: 'जिला सामाजिक सुरक्षा / आपूर्ति पदाधिकारी' },
    escalationChain: STANDARD_RURAL_ESCALATION,
    slaDays: 5,
  },
  // Panchayat Governance
  {
    id: 'rule-gov-all',
    sectorId: 'governance',
    subIssueId: '*',
    areaType: 'both',
    primaryRole: { en: 'Block Panchayati Raj Officer (BPRO) & BDO', hi: 'प्रखंड पंचायती राज पदाधिकारी एवं BDO' },
    secondaryRole: { en: 'District Panchayati Raj Officer (DPRO) / DDC', hi: 'जिला पंचायती राज पदाधिकारी / DDC' },
    escalationChain: STANDARD_RURAL_ESCALATION,
    slaDays: 5,
  },
  // Livestock & Fisheries
  {
    id: 'rule-live-all',
    sectorId: 'livestock',
    subIssueId: '*',
    areaType: 'both',
    primaryRole: { en: 'Block Veterinary Officer', hi: 'प्रखंड पशु चिकित्सा पदाधिकारी' },
    secondaryRole: { en: 'District Animal Husbandry Officer', hi: 'जिला पशुपालन पदाधिकारी' },
    escalationChain: STANDARD_RURAL_ESCALATION,
    slaDays: 4,
  },
  // Safety & Law
  {
    id: 'rule-safety-all',
    sectorId: 'safety',
    subIssueId: '*',
    areaType: 'both',
    primaryRole: { en: 'Local SHO / Women Helpline (181 / 112)', hi: 'स्थानीय थानाध्यक्ष / महिला हेल्पलाइन (181 / 112)' },
    secondaryRole: { en: 'SDPO & Sub-Divisional Magistrate (SDM)', hi: 'अनुमंडल पुलिस पदाधिकारी एवं SDM' },
    escalationChain: STANDARD_RURAL_ESCALATION,
    slaDays: 1,
  },
  // Other
  {
    id: 'rule-other-all',
    sectorId: 'other',
    subIssueId: '*',
    areaType: 'both',
    primaryRole: { en: 'Block / Municipal Grievance Nodal Officer', hi: 'प्रखंड / नगर शिकायत नोडल पदाधिकारी' },
    secondaryRole: { en: 'District Public Grievance Redressal Officer', hi: 'जिला लोक शिकायत निवारण पदाधिकारी' },
    escalationChain: STANDARD_RURAL_ESCALATION,
    slaDays: 5,
  },
];

/**
 * Resolve which officer role should handle a complaint based on (sector, subIssue, areaType).
 * Priority: exact sub-issue + exact areaType > wildcard sub-issue + exact areaType > wildcard + 'both'.
 */
export function resolveRouting(
  sectorId: string,
  subIssueId: string,
  areaType: 'rural' | 'urban',
  rules: RoutingRule[] = DEFAULT_ROUTING_RULES
): RoutingRule {
  const exactMatch = rules.find(
    (r) => r.sectorId === sectorId && r.subIssueId === subIssueId && (r.areaType === areaType || r.areaType === 'both')
  );
  if (exactMatch) return exactMatch;

  const sectorAreaMatch = rules.find(
    (r) => r.sectorId === sectorId && r.subIssueId === '*' && r.areaType === areaType
  );
  if (sectorAreaMatch) return sectorAreaMatch;

  const sectorBothMatch = rules.find(
    (r) => r.sectorId === sectorId && r.subIssueId === '*' && r.areaType === 'both'
  );
  if (sectorBothMatch) return sectorBothMatch;

  // Fallback rule
  return rules[rules.length - 1];
}

