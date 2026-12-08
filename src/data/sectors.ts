/**
 * Sector and sub-issue taxonomy for Jan Awaaz Bihar.
 *
 * Each sector has inline translations (en/hi) so adding a new sector
 * doesn't require touching the i18n translation files.
 *
 * icon: Lucide icon component name (imported in SectorGrid.tsx)
 * colorClass: Tailwind classes for the icon container accent
 */

export interface SubIssue {
  id: string;
  name: { en: string; hi: string };
}

export interface Sector {
  id: string;
  name: { en: string; hi: string };
  icon: string;
  colorClass: string;       // bg for icon container
  iconColorClass: string;   // text color for the icon
  subIssues: SubIssue[];
}

export const sectors: Sector[] = [
  {
    id: 'employment',
    name: { en: 'Employment & Wages', hi: 'रोज़गार और मज़दूरी' },
    icon: 'Briefcase',
    colorClass: 'bg-saffron-50',
    iconColorClass: 'text-saffron-500',
    subIssues: [
      { id: 'emp-jobcard',     name: { en: 'Job card not issued', hi: 'जॉब कार्ड नहीं मिला' } },
      { id: 'emp-wage-delay',  name: { en: 'Wage payment delayed', hi: 'मज़दूरी भुगतान में देरी' } },
      { id: 'emp-work-demand', name: { en: 'Demand for work not accepted', hi: 'काम की माँग स्वीकार नहीं' } },
      { id: 'emp-safety',      name: { en: 'Work-site safety issue', hi: 'कार्यस्थल पर सुरक्षा समस्या' } },
      { id: 'emp-muster',      name: { en: 'Fake muster roll', hi: 'फर्ज़ी हाज़िरी रजिस्टर' } },
      { id: 'emp-workdays',    name: { en: 'Workdays not recorded', hi: 'कार्यदिवस दर्ज नहीं' } },
    ],
  },
  {
    id: 'water',
    name: { en: 'Drinking Water & Sanitation', hi: 'पेयजल और स्वच्छता' },
    icon: 'Droplets',
    colorClass: 'bg-navy-50',
    iconColorClass: 'text-navy-600',
    subIssues: [
      { id: 'wat-handpump',    name: { en: 'Hand pump broken', hi: 'हैंडपंप ख़राब' } },
      { id: 'wat-pipe',        name: { en: 'Piped water not reaching', hi: 'नल का पानी नहीं आ रहा' } },
      { id: 'wat-quality',     name: { en: 'Water quality / contamination', hi: 'पानी की गुणवत्ता / दूषण' } },
      { id: 'wat-toilet',      name: { en: 'Toilet construction incomplete', hi: 'शौचालय निर्माण अधूरा' } },
      { id: 'wat-opendefec',   name: { en: 'Open defecation area', hi: 'खुले में शौच क्षेत्र' } },
      { id: 'wat-drain',       name: { en: 'Drain blockage', hi: 'नाली बंद / अवरुद्ध' } },
    ],
  },
  {
    id: 'housing',
    name: { en: 'Housing', hi: 'आवास' },
    icon: 'Home',
    colorClass: 'bg-saffron-50',
    iconColorClass: 'text-saffron-500',
    subIssues: [
      { id: 'hou-pmay-pending', name: { en: 'PMAY-G application pending', hi: 'PMAY-G आवेदन लंबित' } },
      { id: 'hou-stalled',      name: { en: 'House construction stalled', hi: 'घर का निर्माण रुका' } },
      { id: 'hou-installment',  name: { en: 'Installment not received', hi: 'किस्त नहीं मिली' } },
      { id: 'hou-quality',      name: { en: 'Quality of construction poor', hi: 'निर्माण की गुणवत्ता ख़राब' } },
      { id: 'hou-land',         name: { en: 'Land allotment issue', hi: 'भूमि आवंटन समस्या' } },
    ],
  },
  {
    id: 'roads',
    name: { en: 'Roads & Connectivity', hi: 'सड़कें और संपर्क' },
    icon: 'Route',
    colorClass: 'bg-earth-100',
    iconColorClass: 'text-earth-700',
    subIssues: [
      { id: 'road-pothole',     name: { en: 'Road damaged / potholes', hi: 'सड़क क्षतिग्रस्त / गड्ढे' } },
      { id: 'road-bridge',      name: { en: 'Bridge in poor condition', hi: 'पुल ख़राब हालत में' } },
      { id: 'road-streetlight', name: { en: 'Street light not working', hi: 'स्ट्रीट लाइट काम नहीं कर रही' } },
      { id: 'road-sanctioned',  name: { en: 'Road not built as sanctioned', hi: 'स्वीकृत अनुसार सड़क नहीं बनी' } },
      { id: 'road-waterlog',    name: { en: 'Waterlogging on road', hi: 'सड़क पर जलभराव' } },
    ],
  },
  {
    id: 'agriculture',
    name: { en: 'Agriculture & Irrigation', hi: 'कृषि और सिंचाई' },
    icon: 'Wheat',
    colorClass: 'bg-leaf-50',
    iconColorClass: 'text-leaf-600',
    subIssues: [
      { id: 'agri-pmkisan',     name: { en: 'PM-KISAN installment not received', hi: 'PM-KISAN की किस्त नहीं मिली' } },
      { id: 'agri-insurance',   name: { en: 'Crop insurance claim pending', hi: 'फसल बीमा दावा लंबित' } },
      { id: 'agri-canal',       name: { en: 'Canal water not reaching', hi: 'नहर का पानी नहीं आ रहा' } },
      { id: 'agri-borewell',    name: { en: 'Borewell / tubewell not working', hi: 'बोरवेल / ट्यूबवेल ख़राब' } },
      { id: 'agri-seed',        name: { en: 'Seed / fertilizer shortage', hi: 'बीज / उर्वरक की कमी' } },
      { id: 'agri-damage',      name: { en: 'Crop damage assessment delayed', hi: 'फसल क्षति आकलन में देरी' } },
    ],
  },
  {
    id: 'health',
    name: { en: 'Health & Nutrition', hi: 'स्वास्थ्य और पोषण' },
    icon: 'HeartPulse',
    colorClass: 'bg-danger-50',
    iconColorClass: 'text-danger-600',
    subIssues: [
      { id: 'hea-phc-closed',   name: { en: 'PHC / sub-centre closed', hi: 'PHC / उप-केंद्र बंद' } },
      { id: 'hea-doctor',       name: { en: 'Doctor / ANM absent', hi: 'डॉक्टर / ANM अनुपस्थित' } },
      { id: 'hea-medicine',     name: { en: 'Medicine not available', hi: 'दवाई उपलब्ध नहीं' } },
      { id: 'hea-anganwadi',    name: { en: 'Anganwadi not functioning', hi: 'आंगनवाड़ी काम नहीं कर रही' } },
      { id: 'hea-vaccine',      name: { en: 'Vaccination drive missed', hi: 'टीकाकरण अभियान छूट गया' } },
      { id: 'hea-ambulance',    name: { en: 'Ambulance not available', hi: 'एम्बुलेंस उपलब्ध नहीं' } },
      { id: 'hea-malnutrition', name: { en: 'Malnutrition case', hi: 'कुपोषण का मामला' } },
    ],
  },
  {
    id: 'education',
    name: { en: 'Education', hi: 'शिक्षा' },
    icon: 'GraduationCap',
    colorClass: 'bg-navy-50',
    iconColorClass: 'text-navy-600',
    subIssues: [
      { id: 'edu-building',  name: { en: 'School building damaged', hi: 'विद्यालय भवन क्षतिग्रस्त' } },
      { id: 'edu-teacher',   name: { en: 'Teacher absent', hi: 'शिक्षक अनुपस्थित' } },
      { id: 'edu-mdm',       name: { en: 'Mid-day meal issue', hi: 'मध्याह्न भोजन की समस्या' } },
      { id: 'edu-scholarship', name: { en: 'Scholarship not received', hi: 'छात्रवृत्ति नहीं मिली' } },
      { id: 'edu-facilities', name: { en: 'Toilet / water not available in school', hi: 'विद्यालय में शौचालय / पानी नहीं' } },
      { id: 'edu-books',     name: { en: 'Books / uniforms not distributed', hi: 'किताबें / यूनिफॉर्म नहीं मिली' } },
    ],
  },
  {
    id: 'electricity',
    name: { en: 'Electricity', hi: 'बिजली' },
    icon: 'Zap',
    colorClass: 'bg-amber-50',
    iconColorClass: 'text-amber-600',
    subIssues: [
      { id: 'elec-outage',     name: { en: 'Power outage (prolonged)', hi: 'लंबे समय से बिजली गुल' } },
      { id: 'elec-transformer', name: { en: 'Transformer fault', hi: 'ट्रांसफॉर्मर ख़राब' } },
      { id: 'elec-connection', name: { en: 'New connection pending', hi: 'नया कनेक्शन लंबित' } },
      { id: 'elec-billing',   name: { en: 'Billing dispute', hi: 'बिल विवाद' } },
      { id: 'elec-streetlight', name: { en: 'Streetlight not working', hi: 'स्ट्रीट लाइट बंद' } },
      { id: 'elec-unsafe',    name: { en: 'Unsafe wiring / pole', hi: 'असुरक्षित तार / खंभा' } },
    ],
  },
  {
    id: 'welfare',
    name: { en: 'Social Welfare & Pensions', hi: 'समाज कल्याण और पेंशन' },
    icon: 'HandHeart',
    colorClass: 'bg-leaf-50',
    iconColorClass: 'text-leaf-600',
    subIssues: [
      { id: 'wel-oldage',    name: { en: 'Old-age pension not received', hi: 'वृद्धावस्था पेंशन नहीं मिली' } },
      { id: 'wel-widow',     name: { en: 'Widow pension not received', hi: 'विधवा पेंशन नहीं मिली' } },
      { id: 'wel-disability', name: { en: 'Disability pension issue', hi: 'विकलांगता पेंशन समस्या' } },
      { id: 'wel-ration',    name: { en: 'Ration card not issued', hi: 'राशन कार्ड नहीं बना' } },
      { id: 'wel-pds',       name: { en: 'PDS ration not received', hi: 'PDS राशन नहीं मिला' } },
      { id: 'wel-bpl',       name: { en: 'BPL list dispute', hi: 'BPL सूची विवाद' } },
    ],
  },
  {
    id: 'governance',
    name: { en: 'Panchayat Governance', hi: 'पंचायत शासन' },
    icon: 'Landmark',
    colorClass: 'bg-navy-50',
    iconColorClass: 'text-navy-600',
    subIssues: [
      { id: 'gov-gramsabha', name: { en: 'Gram Sabha not held', hi: 'ग्राम सभा आयोजित नहीं' } },
      { id: 'gov-funds',     name: { en: 'Funds misuse alleged', hi: 'धन के दुरुपयोग का आरोप' } },
      { id: 'gov-ward',      name: { en: 'Ward meeting not happening', hi: 'वार्ड बैठक नहीं हो रही' } },
      { id: 'gov-office',    name: { en: 'Panchayat office closed', hi: 'पंचायत कार्यालय बंद' } },
      { id: 'gov-egramswaraj', name: { en: 'eGramSwaraj data mismatch', hi: 'eGramSwaraj डेटा मेल नहीं खाता' } },
      { id: 'gov-devwork',   name: { en: 'Development work quality issue', hi: 'विकास कार्य की गुणवत्ता ख़राब' } },
    ],
  },
  {
    id: 'environment',
    name: { en: 'Environment & Waste', hi: 'पर्यावरण और कचरा' },
    icon: 'TreePine',
    colorClass: 'bg-leaf-50',
    iconColorClass: 'text-leaf-600',
    subIssues: [
      { id: 'env-garbage',   name: { en: 'Garbage not collected', hi: 'कचरा नहीं उठाया गया' } },
      { id: 'env-drainage',  name: { en: 'Drainage overflow', hi: 'नाला उफान पर' } },
      { id: 'env-tree',      name: { en: 'Illegal tree cutting', hi: 'अवैध पेड़ कटाई' } },
      { id: 'env-water-pol', name: { en: 'Water body pollution', hi: 'जल स्रोत प्रदूषण' } },
      { id: 'env-industrial', name: { en: 'Industrial / construction pollution', hi: 'औद्योगिक / निर्माण प्रदूषण' } },
      { id: 'env-carcass',   name: { en: 'Animal carcass disposal', hi: 'पशु शव निपटान' } },
    ],
  },
  {
    id: 'livestock',
    name: { en: 'Livestock & Fisheries', hi: 'पशुपालन और मत्स्य' },
    icon: 'Beef',
    colorClass: 'bg-saffron-50',
    iconColorClass: 'text-saffron-500',
    subIssues: [
      { id: 'live-vet',       name: { en: 'Veterinary service unavailable', hi: 'पशु चिकित्सा सेवा उपलब्ध नहीं' } },
      { id: 'live-vaccine',   name: { en: 'Animal vaccination pending', hi: 'पशु टीकाकरण लंबित' } },
      { id: 'live-stray',     name: { en: 'Stray animal menace', hi: 'आवारा पशुओं का उपद्रव' } },
      { id: 'live-fishpond',  name: { en: 'Fish pond encroachment', hi: 'मछली तालाब पर अतिक्रमण' } },
      { id: 'live-cattlefeed', name: { en: 'Cattle feed shortage', hi: 'पशु चारे की कमी' } },
    ],
  },
  {
    id: 'safety',
    name: { en: 'Safety & Law', hi: 'सुरक्षा और कानून' },
    icon: 'Shield',
    colorClass: 'bg-danger-50',
    iconColorClass: 'text-danger-600',
    subIssues: [
      { id: 'safe-women',      name: { en: 'Women\'s safety concern', hi: 'महिला सुरक्षा चिंता' } },
      { id: 'safe-domestic',   name: { en: 'Domestic violence (181/112)', hi: 'घरेलू हिंसा (181/112)' } },
      { id: 'safe-land',       name: { en: 'Local dispute / land encroachment', hi: 'स्थानीय विवाद / भूमि अतिक्रमण' } },
      { id: 'safe-childlabor', name: { en: 'Child labour / marriage report', hi: 'बाल श्रम / बाल विवाह रिपोर्ट' } },
      { id: 'safe-liquor',     name: { en: 'Illegal liquor / gambling', hi: 'अवैध शराब / जुआ' } },
      { id: 'safe-missing',    name: { en: 'Missing person', hi: 'लापता व्यक्ति' } },
    ],
  },
  {
    id: 'other',
    name: { en: 'Other', hi: 'अन्य' },
    icon: 'ClipboardList',
    colorClass: 'bg-earth-100',
    iconColorClass: 'text-earth-500',
    subIssues: [
      { id: 'other-general', name: { en: 'General complaint', hi: 'सामान्य शिकायत' } },
      { id: 'other-suggestion', name: { en: 'Suggestion / feedback', hi: 'सुझाव / प्रतिक्रिया' } },
      { id: 'other-info', name: { en: 'Information request', hi: 'सूचना अनुरोध' } },
      { id: 'other-appreciation', name: { en: 'Appreciation for good work', hi: 'अच्छे कार्य की सराहना' } },
    ],
  },
];

