/**
 * i18n translations for Jan Awaaz Bihar.
 *
 * Structure: flat dot-separated keys grouped by section.
 * Currently supports English (en) and Hindi (hi).
 * To add a language (e.g. Bhojpuri, Bengali, Tamil):
 *   1. Add a new key to TranslationsMap (e.g. "bho")
 *   2. Copy the English object and translate every value
 *   3. Add the locale option in LanguageSwitcher.tsx
 */

export type Locale = 'en' | 'hi';

export interface TranslationStrings {
  [key: string]: string | TranslationStrings;
}

const en: TranslationStrings = {
  // ── Navigation ──────────────────────────────
  nav: {
    home: 'Home',
    report: 'Report a Problem',
    track: 'Track Complaint',
    sectors: 'Sectors',
    schemes: 'Schemes & Portals',
    notices: 'Notices',
    contact: 'Contact',
    login: 'Login',
    register: 'Register',
    loginRegister: 'Login / Register',
    menu: 'Menu',
    close: 'Close menu',
    rural: 'Gram Panchayat',
    urban: 'Nagar Nikay',
  },

  // ── Hero ────────────────────────────────────
  hero: {
    headline: 'Your village. Your voice.',
    subline:
      "Report problems in your area — it reaches the right officer, and you can track every step until it's resolved.",
    reportBtn: 'Report a Problem',
    trackBtn: 'Track Your Complaint',
    trustLine: 'Trusted by 12,000+ citizens across Bihar',
  },

  // ── How It Works ────────────────────────────
  howItWorks: {
    title: 'How does it work?',
    step1Title: 'Choose Sector',
    step1Desc: 'Select the type of problem — roads, water, electricity, and more.',
    step2Title: 'Describe & Add Photo',
    step2Desc: 'Write a brief description or use voice input. Attach photos.',
    step3Title: 'Location Auto-tagged',
    step3Desc: 'Your GPS location is captured automatically. Verify on the map.',
    step4Title: 'Reaches the Right Officer',
    step4Desc: 'Your complaint is routed to the responsible official instantly.',
  },

  // ── Sector Grid ─────────────────────────────
  sectors: {
    title: 'What is your complaint about?',
    subtitle: 'Tap a sector to file your complaint directly',
  },

  // ── Live Stats ──────────────────────────────
  stats: {
    raisedCount: '12,450',
    raisedLabel: 'Complaints Raised',
    resolvedCount: '9,832',
    resolvedLabel: 'Resolved',
    resolvedPercent: '(79%)',
    avgTimeCount: '4.2',
    avgTimeLabel: 'Avg. Resolution (days)',
  },

  // ── Complaint Form Teaser ───────────────────
  form: {
    title: 'Report Your Problem',
    sectorLabel: 'Sector',
    sectorPlaceholder: 'Select a sector...',
    subIssueLabel: 'Sub-issue',
    subIssuePlaceholder: 'Select sub-issue...',
    titleLabel: 'Title',
    titlePlaceholder: 'Brief summary of the problem',
    descriptionLabel: 'Description',
    descriptionPlaceholder: 'Describe the issue in detail...',
    voiceHint: 'Tap to speak',
    photosLabel: 'Photos (up to 5)',
    cameraBtn: 'Camera',
    galleryBtn: 'Gallery',
    locationLabel: 'Location',
    useLocationBtn: 'Use My Current Location',
    locationDetected: 'Detected location',
    editManually: 'Edit manually',
    nameLabel: 'Your Name',
    namePlaceholder: 'Enter your full name',
    mobileLabel: 'Mobile Number',
    mobilePlaceholder: 'Enter 10-digit mobile number',
    sendOtp: 'Send OTP',
    anonymousCheck: 'Report anonymously (your details stay private)',
    urgencyLabel: 'Urgency',
    urgencyNormal: 'Normal',
    urgencyUrgent: 'Urgent',
    urgencyEmergency: 'Emergency',
    consentText:
      'I confirm this complaint is genuine and I consent to sharing my location with the assigned official.',
    submitBtn: 'Submit Complaint',
    offlineNote:
      "No internet? Your report will be saved and sent automatically when you're back online.",
  },

  // ── Schemes & Portals ──────────────────────
  schemes: {
    title: 'Government Schemes & Portals',
    visitPortal: 'Visit Portal',
  },

  // ── Resolved Issues ─────────────────────────
  resolved: {
    title: 'Recently Resolved Issues',
    before: 'Before',
    after: 'After',
    resolvedIn: 'Resolved in',
    days: 'days',
  },

  // ── FAQ ─────────────────────────────────────
  faq: {
    title: 'Frequently Asked Questions',
    q1: 'How do I file a complaint?',
    a1: 'Tap "Report a Problem," choose a sector, describe the issue (you can use voice input), add photos, and submit. Your location is captured automatically.',
    q2: 'Is my identity kept private?',
    a2: 'Yes. Your name and phone number are visible only to the assigned official. You can also choose to report anonymously.',
    q3: 'How long does resolution take?',
    a3: 'Most issues are resolved within 3–7 days. If there is no response, the complaint is automatically escalated to higher authorities.',
    q4: "What if I don't have GPS or internet?",
    a4: 'You can select your location manually using dropdowns (State → District → Block → Panchayat). Your complaint is saved offline and submitted when connectivity returns.',
    q5: 'Can I file a complaint for someone else?',
    a5: 'Yes. You can file on behalf of a family or community member. Just provide the correct location of the problem.',
    q6: 'Which officers can see my complaint?',
    a6: 'Only the official assigned to handle your issue can see your personal details. The complaint summary (without your identity) may be visible on public dashboards.',
  },

  // ── Help Strip ──────────────────────────────
  help: {
    title: 'Need help?',
    callBtn: 'Call Helpline',
    whatsappBtn: 'WhatsApp Us',
    hours: 'Available Mon–Sat, 9 AM – 6 PM',
    phone: '1800-345-0012',
  },

  // ── Footer ──────────────────────────────────
  footer: {
    about: 'About Us',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    contact: 'Contact',
    helpline: 'Helpline',
    email: 'help@janaawaaz.in',
    portalsTitle: 'Official Portals',
    disclaimer:
      'Disclaimer: This is a citizen platform. It is not an official government website unless explicitly authorized by the Government of Bihar.',
    copyright: '© 2026 Jan Awaaz Bihar. All rights reserved.',
  },
};

const hi: TranslationStrings = {
  // ── Navigation ──────────────────────────────
  nav: {
    home: 'होम',
    report: 'शिकायत दर्ज करें',
    track: 'शिकायत ट्रैक करें',
    sectors: 'विषय',
    schemes: 'सरकारी योजनाएं',
    notices: 'सूचनाएं',
    contact: 'संपर्क',
    login: 'लॉगिन',
    register: 'रजिस्टर',
    loginRegister: 'लॉगिन / रजिस्टर',
    menu: 'मेनू',
    close: 'मेनू बंद करें',
    rural: 'ग्राम पंचायत',
    urban: 'नगर निकाय',
  },

  // ── Hero ────────────────────────────────────
  hero: {
    headline: 'आपका गाँव। आपकी आवाज़।',
    subline:
      'अपने क्षेत्र की समस्या दर्ज करें — यह सही अधिकारी तक पहुँचेगी, और आप हर कदम पर नज़र रख सकते हैं।',
    reportBtn: 'शिकायत दर्ज करें',
    trackBtn: 'शिकायत ट्रैक करें',
    trustLine: 'बिहार के 12,000+ नागरिकों का भरोसा',
  },

  // ── How It Works ────────────────────────────
  howItWorks: {
    title: 'यह कैसे काम करता है?',
    step1Title: 'विषय चुनें',
    step1Desc: 'समस्या का प्रकार चुनें — सड़क, पानी, बिजली, और बहुत कुछ।',
    step2Title: 'विवरण और फोटो जोड़ें',
    step2Desc: 'संक्षिप्त विवरण लिखें या आवाज़ से बोलें। फोटो लगाएं।',
    step3Title: 'स्थान स्वतः चिह्नित',
    step3Desc: 'आपका GPS स्थान अपने आप दर्ज हो जाता है। मानचित्र पर जाँचें।',
    step4Title: 'सही अधिकारी तक पहुँचे',
    step4Desc: 'आपकी शिकायत तुरंत जिम्मेदार अधिकारी को भेज दी जाती है।',
  },

  // ── Sector Grid ─────────────────────────────
  sectors: {
    title: 'आपकी शिकायत किस विषय में है?',
    subtitle: 'सीधे शिकायत दर्ज करने के लिए विषय पर टैप करें',
  },

  // ── Live Stats ──────────────────────────────
  stats: {
    raisedCount: '12,450',
    raisedLabel: 'शिकायतें दर्ज',
    resolvedCount: '9,832',
    resolvedLabel: 'समाधान हुआ',
    resolvedPercent: '(79%)',
    avgTimeCount: '4.2',
    avgTimeLabel: 'औसत समाधान (दिन)',
  },

  // ── Complaint Form Teaser ───────────────────
  form: {
    title: 'अपनी शिकायत दर्ज करें',
    sectorLabel: 'विषय',
    sectorPlaceholder: 'विषय चुनें...',
    subIssueLabel: 'उप-समस्या',
    subIssuePlaceholder: 'उप-समस्या चुनें...',
    titleLabel: 'शीर्षक',
    titlePlaceholder: 'समस्या का संक्षिप्त विवरण',
    descriptionLabel: 'विवरण',
    descriptionPlaceholder: 'समस्या का विस्तार से वर्णन करें...',
    voiceHint: 'बोलने के लिए दबाएँ',
    photosLabel: 'फोटो (अधिकतम 5)',
    cameraBtn: 'कैमरा',
    galleryBtn: 'गैलरी',
    locationLabel: 'स्थान',
    useLocationBtn: 'मेरा वर्तमान स्थान',
    locationDetected: 'पता चला स्थान',
    editManually: 'मैन्युअल रूप से बदलें',
    nameLabel: 'आपका नाम',
    namePlaceholder: 'पूरा नाम लिखें',
    mobileLabel: 'मोबाइल नंबर',
    mobilePlaceholder: '10 अंकों का मोबाइल नंबर',
    sendOtp: 'OTP भेजें',
    anonymousCheck: 'गुमनाम रूप से शिकायत करें (आपकी पहचान गोपनीय रहेगी)',
    urgencyLabel: 'तात्कालिकता',
    urgencyNormal: 'सामान्य',
    urgencyUrgent: 'अति आवश्यक',
    urgencyEmergency: 'आपातकालीन',
    consentText:
      'मैं पुष्टि करता/करती हूँ कि यह शिकायत वास्तविक है और मैं अपना स्थान सौंपे गए अधिकारी के साथ साझा करने की सहमति देता/देती हूँ।',
    submitBtn: 'शिकायत जमा करें',
    offlineNote:
      'इंटरनेट नहीं है? आपकी शिकायत सुरक्षित रहेगी और कनेक्शन आने पर स्वचालित रूप से जमा हो जाएगी।',
  },

  // ── Schemes & Portals ──────────────────────
  schemes: {
    title: 'सरकारी योजनाएं और पोर्टल',
    visitPortal: 'पोर्टल पर जाएं',
  },

  // ── Resolved Issues ─────────────────────────
  resolved: {
    title: 'हाल में हल हुई समस्याएं',
    before: 'पहले',
    after: 'बाद में',
    resolvedIn: 'समाधान',
    days: 'दिन में',
  },

  // ── FAQ ─────────────────────────────────────
  faq: {
    title: 'अक्सर पूछे जाने वाले सवाल',
    q1: 'शिकायत कैसे दर्ज करें?',
    a1: '"शिकायत दर्ज करें" पर टैप करें, विषय चुनें, समस्या का विवरण लिखें (आवाज़ से भी बोल सकते हैं), फोटो जोड़ें और जमा करें। आपका स्थान अपने आप दर्ज हो जाएगा।',
    q2: 'क्या मेरी पहचान गोपनीय रहेगी?',
    a2: 'हाँ। आपका नाम और फोन नंबर केवल संबंधित अधिकारी को दिखेगा। आप गुमनाम रूप से भी शिकायत कर सकते हैं।',
    q3: 'समाधान में कितना समय लगता है?',
    a3: 'अधिकतर समस्याओं का समाधान 3–7 दिनों में हो जाता है। यदि कोई जवाब नहीं आता, तो शिकायत स्वचालित रूप से उच्च अधिकारियों को भेज दी जाती है।',
    q4: 'अगर GPS या इंटरनेट नहीं है तो?',
    a4: 'आप मैन्युअल रूप से ड्रॉपडाउन से अपना स्थान चुन सकते हैं (राज्य → जिला → प्रखंड → पंचायत)। आपकी शिकायत ऑफलाइन सुरक्षित रहेगी और कनेक्शन आने पर जमा हो जाएगी।',
    q5: 'क्या मैं किसी और की तरफ से शिकायत कर सकता/सकती हूँ?',
    a5: 'हाँ। आप अपने परिवार या समुदाय के सदस्य की ओर से शिकायत कर सकते हैं। बस समस्या का सही स्थान बताएं।',
    q6: 'मेरी शिकायत कौन-कौन देख सकता है?',
    a6: 'केवल आपकी समस्या से संबंधित अधिकारी आपकी व्यक्तिगत जानकारी देख सकता है। शिकायत का सारांश (बिना पहचान के) सार्वजनिक डैशबोर्ड पर दिख सकता है।',
  },

  // ── Help Strip ──────────────────────────────
  help: {
    title: 'मदद चाहिए?',
    callBtn: 'हेल्पलाइन पर कॉल करें',
    whatsappBtn: 'व्हाट्सएप करें',
    hours: 'सोमवार–शनिवार, सुबह 9 – शाम 6 बजे',
    phone: '1800-345-0012',
  },

  // ── Footer ──────────────────────────────────
  footer: {
    about: 'हमारे बारे में',
    privacy: 'गोपनीयता नीति',
    terms: 'उपयोग की शर्तें',
    contact: 'संपर्क',
    helpline: 'हेल्पलाइन',
    email: 'help@janaawaaz.in',
    portalsTitle: 'सरकारी पोर्टल',
    disclaimer:
      'अस्वीकरण: यह एक नागरिक मंच है। यह बिहार सरकार द्वारा स्पष्ट रूप से अधिकृत होने तक आधिकारिक सरकारी वेबसाइट नहीं है।',
    copyright: '© 2026 जन आवाज़ बिहार। सर्वाधिकार सुरक्षित।',
  },
};

export const translations: Record<Locale, TranslationStrings> = { en, hi };

