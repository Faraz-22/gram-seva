/**
 * Government schemes and portals linked from the landing page.
 * Each scheme maps to one or more sectors for filtering.
 * URLs are official government portals — external links only.
 */

export interface Scheme {
  id: string;
  name: { en: string; hi: string };
  description: { en: string; hi: string };
  url: string;
  sectorIds: string[]; // maps to Sector.id
  icon: string;        // Lucide icon name
}

export const schemes: Scheme[] = [
  {
    id: 'mgnrega',
    name: { en: 'MGNREGA', hi: 'मनरेगा' },
    description: {
      en: 'Guaranteed 100 days of wage employment per year for rural households.',
      hi: 'ग्रामीण परिवारों को प्रति वर्ष 100 दिनों के रोज़गार की गारंटी।',
    },
    url: 'https://nrega.nic.in',
    sectorIds: ['employment'],
    icon: 'Briefcase',
  },
  {
    id: 'jal-jeevan',
    name: { en: 'Jal Jeevan Mission', hi: 'जल जीवन मिशन' },
    description: {
      en: 'Piped drinking water connections to every rural household by 2024.',
      hi: 'हर ग्रामीण घर तक नल से जल पहुँचाने का मिशन।',
    },
    url: 'https://jaljeevanmission.gov.in',
    sectorIds: ['water'],
    icon: 'Droplets',
  },
  {
    id: 'swachh-bharat',
    name: { en: 'Swachh Bharat Mission (Gramin)', hi: 'स्वच्छ भारत मिशन (ग्रामीण)' },
    description: {
      en: 'Toilet construction, solid and liquid waste management in rural areas.',
      hi: 'ग्रामीण क्षेत्रों में शौचालय निर्माण और कचरा प्रबंधन।',
    },
    url: 'https://swachhbharatmission.gov.in/sbmcms/index.htm',
    sectorIds: ['water', 'environment'],
    icon: 'Sparkles',
  },
  {
    id: 'pmay-g',
    name: { en: 'PMAY-Gramin', hi: 'प्रधानमंत्री आवास योजना (ग्रामीण)' },
    description: {
      en: 'Pucca houses with basic amenities for eligible rural families.',
      hi: 'पात्र ग्रामीण परिवारों के लिए बुनियादी सुविधाओं वाला पक्का मकान।',
    },
    url: 'https://pmayg.nic.in',
    sectorIds: ['housing'],
    icon: 'Home',
  },
  {
    id: 'pmgsy',
    name: { en: 'PMGSY', hi: 'प्रधानमंत्री ग्राम सड़क योजना' },
    description: {
      en: 'All-weather road connectivity to unconnected habitations.',
      hi: 'बिना सड़क वाली बसावटों को हर मौसम की सड़क से जोड़ना।',
    },
    url: 'https://pmgsy.nic.in',
    sectorIds: ['roads'],
    icon: 'Route',
  },
  {
    id: 'pm-kisan',
    name: { en: 'PM-KISAN', hi: 'पीएम-किसान' },
    description: {
      en: '₹6,000 per year direct benefit transfer to small and marginal farmers.',
      hi: 'छोटे और सीमांत किसानों को ₹6,000 प्रति वर्ष सीधे खाते में।',
    },
    url: 'https://pmkisan.gov.in',
    sectorIds: ['agriculture'],
    icon: 'Wheat',
  },
  {
    id: 'egramswaraj',
    name: { en: 'eGramSwaraj', hi: 'ई-ग्रामस्वराज' },
    description: {
      en: 'Digital platform for decentralized planning and accounting of Panchayats.',
      hi: 'पंचायतों की विकेंद्रीकृत योजना और लेखांकन का डिजिटल मंच।',
    },
    url: 'https://egramswaraj.gov.in',
    sectorIds: ['governance'],
    icon: 'Landmark',
  },
  {
    id: 'cpgrams',
    name: { en: 'CPGRAMS', hi: 'सीपीजीआरएएमएस' },
    description: {
      en: 'Centralized public grievance portal of the Government of India.',
      hi: 'भारत सरकार का केंद्रीकृत लोक शिकायत पोर्टल।',
    },
    url: 'https://pgportal.gov.in',
    sectorIds: ['governance'],
    icon: 'FileText',
  },
  {
    id: 'ayushman',
    name: { en: 'Ayushman Bharat', hi: 'आयुष्मान भारत' },
    description: {
      en: 'Health insurance of ₹5 lakh per family per year for secondary and tertiary hospitalization.',
      hi: 'माध्यमिक और तृतीयक अस्पताल में भर्ती के लिए ₹5 लाख प्रति परिवार प्रति वर्ष स्वास्थ्य बीमा।',
    },
    url: 'https://pmjay.gov.in',
    sectorIds: ['health'],
    icon: 'HeartPulse',
  },
];

