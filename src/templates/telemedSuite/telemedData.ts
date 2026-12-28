export type TelemedTemplateId =
  | 'telemedicine-corporate'
  | 'telemedicine-dashboard'
  | 'telemedicine-editorial'
  | 'telemedicine-visual'
  | 'telemedicine-app-style';

export type TelemedPageId =
  | 'home'
  | 'specialities'
  | 'find-doctor'
  | 'doctor-profile'
  | 'booking-consent'
  | 'waiting-room'
  | 'consultation-room'
  | 'prescription'
  | 'patient-dashboard'
  | 'doctor-dashboard'
  | 'health-records'
  | 'help-privacy-emergency';

export interface TelemedImageSlots {
  heroVideoCall: string | null;
  clinic: string | null;
  villageHealth: string | null;
  device: string | null;
  doc1: string | null;
  doc2: string | null;
  doc3: string | null;
  patientYoung: string | null;
  patientSenior: string | null;
  specGeneral: string | null;
  specDerm: string | null;
  specPediatrics: string | null;
}

export interface TelemedDoctor {
  id: string;
  name: string;
  speciality: string;
  qualifications: string;
  languages: string[];
  feeInr: number;
  availability: 'Online Now' | 'Today' | 'Tomorrow';
  rating: number;
  photoKey: 'doc1' | 'doc2' | 'doc3';
  slots: string[];
  bio: string;
}

export interface TelemedSpeciality {
  id: string;
  name: string;
  desc: string;
  imgKey: 'specGeneral' | 'specDerm' | 'specPediatrics';
}

export interface TelemedConfig {
  id: TelemedTemplateId;
  brandName: string;
  tagline: string;
  helpline: string;
  specialFeature:
    | 'virtual-waiting-room'
    | 'family-profiles-records'
    | 'second-opinion-request'
    | 'follow-up-timeline'
    | 'rural-audio-multilingual';
  theme: {
    bg: string;
    surface: string;
    text: string;
    muted: string;
    primary: string;
    accent: string;
    heroBg: string;
    heroText: string;
    border: string;
    headingFont: string;
    bodyFont: string;
    radius: number;
  };
  heroTitle: string;
  heroSub: string;
  specialities: TelemedSpeciality[];
  doctors: TelemedDoctor[];
}

export type RuralLang = 'en' | 'ta' | 'hi';

export const RURAL_I18N: Record<
  RuralLang,
  {
    heroTitle: string;
    heroSub: string;
    bookCta: string;
    audioCta: string;
    emergencyBanner: string;
    consentNote: string;
  }
> = {
  en: {
    heroTitle: 'Doctor Calls in Tamil, Hindi & English — Even on Low-Data Audio.',
    heroSub:
      'High-contrast buttons designed for rural clinics and senior citizens. Switch cleanly to Audio-Only consultation mode anytime.',
    bookCta: 'Start Audio / Video Visit (Demo)',
    audioCta: 'Low-Data Audio Mode Active',
    emergencyBanner: 'Urgent chest pain, stroke signs, or breathing difficulty? Seek emergency hospital care (108 / 112) immediately.',
    consentNote: 'I consent to a simulated tele-consultation (no real medical diagnosis or automatic prescriptions).',
  },
  ta: {
    heroTitle: 'தமிழ், ஹிந்தி மற்றும் ஆங்கிலத்தில் மருத்துவர் அழைப்பு — குறைந்த டேட்டா ஆடியோ வசதியுடன்.',
    heroSub:
      'கிராமப்புற மருத்துவ மையங்கள் மற்றும் மூத்த குடிமக்களுக்காக பெரிய பொத்தான்கள் மற்றும் ஆடியோ-மட்டும் அழைப்பு வசதி.',
    bookCta: 'மருத்துவர் அழைப்பைத் தொடங்கு (டெமோ)',
    audioCta: 'குறைந்த டேட்டா ஆடியோ முறை',
    emergencyBanner: 'நெஞ்சு வலி, மூச்சுத் திணறல் போன்ற அவசர அறிகுறிகளுக்கு உடனே 108 / 112 அவசர மருத்துவ உதவியை நாடவும்.',
    consentNote: 'மாதிரி தொலைமருத்துவ ஆலோசனைக்கு ஒப்புக்கொள்கிறேன் (தானியங்கி மருந்து பரிந்துரை இல்லை).',
  },
  hi: {
    heroTitle: 'तमिल, हिन्दी और अंग्रेज़ी में डॉक्टर परामर्श — कम डेटा ऑडियो मोड के साथ।',
    heroSub:
      'ग्रामीण स्वास्थ्य केंद्रों और वरिष्ठ नागरिकों के लिए बड़े बटन और ऑडियो-ओनली परामर्श विकल्प।',
    bookCta: 'ऑडियो / वीडियो परामर्श शुरू करें (डेमो)',
    audioCta: 'लो-डेटा ऑडियो मोड सक्रिय',
    emergencyBanner: 'सीने में दर्द, सांस फूलने या गंभीर लक्षणों के लिए तुरंत 108 / 112 आपातकालीन सेवा या अस्पताल जाएँ।',
    consentNote: 'मैं इस डेमो टेली-परामर्श के लिए अपनी सहमति देता हूँ (कोई स्वचालित प्रिस्क्रिप्शन नहीं)।',
  },
};

function makeDocs(prefix: string): TelemedDoctor[] {
  return [
    {
      id: `${prefix}-doc1`,
      name: 'Dr. Kavitha Balaji',
      speciality: 'General Medicine',
      qualifications: 'MBBS, MD (Internal Medicine)',
      languages: ['English', 'Tamil'],
      feeInr: 499,
      availability: 'Online Now',
      rating: 4.9,
      photoKey: 'doc1',
      slots: ['In 4 mins (Live)', '11:30 AM', '04:00 PM'],
      bio: 'Primary tele-physician guiding non-emergency adult wellness reviews and chronic follow-ups (Sample Profile).',
    },
    {
      id: `${prefix}-doc2`,
      name: 'Dr. Farhan Siddiqui',
      speciality: 'Dermatology',
      qualifications: 'MBBS, MD (Dermatology)',
      languages: ['English', 'Hindi'],
      feeInr: 699,
      availability: 'Today',
      rating: 4.8,
      photoKey: 'doc2',
      slots: ['02:15 PM', '03:45 PM', '06:00 PM'],
      bio: 'Clinical dermatologist reviewing chronic skin & scalp concerns via high-resolution video consults (Sample Profile).',
    },
    {
      id: `${prefix}-doc3`,
      name: 'Dr. Sowmya Narayan',
      speciality: 'Paediatrics',
      qualifications: 'MBBS, DCH, DNB',
      languages: ['English', 'Tamil', 'Hindi'],
      feeInr: 599,
      availability: 'Tomorrow',
      rating: 4.9,
      photoKey: 'doc3',
      slots: ['10:00 AM', '12:30 PM', '05:15 PM'],
      bio: 'Child wellness, nutrition counselling, and parental guidance specialist (Sample Profile).',
    },
  ];
}

function makeSpecs(prefix: string): TelemedSpeciality[] {
  return [
    { id: 'gen', name: 'General Medicine', desc: `${prefix} routine fever, cough, and non-urgent medical follow-ups.`, imgKey: 'specGeneral' },
    { id: 'derm', name: 'Dermatology', desc: `${prefix} rash evaluations, chronic skin care, and tele-reviews.`, imgKey: 'specDerm' },
    { id: 'ped', name: 'Paediatrics', desc: `${prefix} child milestone checks and caregiver consultations.`, imgKey: 'specPediatrics' },
  ];
}

export const TELEMED_CHAINS: Record<TelemedTemplateId, TelemedConfig> = {
  'telemedicine-corporate': {
    id: 'telemedicine-corporate',
    brandName: 'QuickCall TeleClinic',
    tagline: 'Instant Care Edition · Blue & White Virtual Waiting Room (Sample)',
    helpline: '+91 44 4900 1122',
    specialFeature: 'virtual-waiting-room',
    theme: {
      bg: '#F8FAFC',
      surface: '#FFFFFF',
      text: '#0F172A',
      muted: '#475569',
      primary: '#0284C7',
      accent: '#2563EB',
      heroBg: '#0369A1',
      heroText: '#FFFFFF',
      border: '#E2E8F0',
      headingFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      bodyFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      radius: 12,
    },
    heroTitle: 'Instant Care Consultations With a Live Virtual Waiting Room.',
    heroSub:
      'Complete patient consent, check audio/video readiness, and watch your real-time queue position move before entering your encrypted consult room.',
    specialities: makeSpecs('QuickCall'),
    doctors: makeDocs('QuickCall'),
  },

  'telemedicine-dashboard': {
    id: 'telemedicine-dashboard',
    brandName: 'KinCare Virtual Health',
    tagline: 'Family Health Edition · Household Profiles & Health Records (Sample)',
    helpline: '+91 80 4100 2233',
    specialFeature: 'family-profiles-records',
    theme: {
      bg: '#F0FDF4',
      surface: '#FFFFFF',
      text: '#14532D',
      muted: '#3F6212',
      primary: '#15803D',
      accent: '#16A34A',
      heroBg: '#14532D',
      heroText: '#FFFFFF',
      border: '#BBF7D0',
      headingFont: "'Space Grotesk', system-ui, sans-serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      radius: 14,
    },
    heroTitle: 'Connected Household Telemedicine for Parents, Kids & Seniors.',
    heroSub:
      'Manage family profiles, past consultations, and uploaded reports under one green card-based dashboard. Simulated care only — seek ER care for emergencies.',
    specialities: makeSpecs('KinCare'),
    doctors: makeDocs('KinCare'),
  },

  'telemedicine-editorial': {
    id: 'telemedicine-editorial',
    brandName: 'ApexBoard Second Opinion',
    tagline: 'Specialist Connect Edition · Navy Academic Second Opinions (Sample)',
    helpline: '+91 22 4300 3344',
    specialFeature: 'second-opinion-request',
    theme: {
      bg: '#F8FAFC',
      surface: '#FFFFFF',
      text: '#0F172A',
      muted: '#475569',
      primary: '#1E293B',
      accent: '#0284C7',
      heroBg: '#0B132B',
      heroText: '#FFFFFF',
      border: '#CBD5E1',
      headingFont: "'Playfair Display', Georgia, serif",
      bodyFont: "'DM Sans', system-ui, sans-serif",
      radius: 10,
    },
    heroTitle: 'Thoughtful Specialist Second Opinions From Senior Consultants.',
    heroSub:
      'Submit a structured second-opinion request with prior reports for a deliberate specialist tele-review—never automated diagnoses.',
    specialities: makeSpecs('ApexBoard'),
    doctors: makeDocs('ApexBoard'),
  },

  'telemedicine-visual': {
    id: 'telemedicine-visual',
    brandName: 'ContinuumCare TeleHealth',
    tagline: 'Care Continuity Edition · Purple Chronological Follow-Up Timeline (Sample)',
    helpline: '+91 11 4600 4455',
    specialFeature: 'follow-up-timeline',
    theme: {
      bg: '#FAF5FF',
      surface: '#FFFFFF',
      text: '#2E1065',
      muted: '#6B21A8',
      primary: '#6D28D9',
      accent: '#8B5CF6',
      heroBg: '#3B0764',
      heroText: '#FFFFFF',
      border: '#E9D5FF',
      headingFont: "'Outfit', system-ui, sans-serif",
      bodyFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      radius: 16,
    },
    heroTitle: 'Never Lose Track After a Visit: Unified Follow-Up Timeline.',
    heroSub:
      'Track every tele-visit, lab follow-up date, and upcoming clinician check-in on a clean chronological continuity timeline.',
    specialities: makeSpecs('Continuum'),
    doctors: makeDocs('Continuum'),
  },

  'telemedicine-app-style': {
    id: 'telemedicine-app-style',
    brandName: 'GraminHealth Reach',
    tagline: 'Rural Reach Edition · High Contrast · Tamil / Hindi / English · Audio-Only',
    helpline: '+91 44 7100 5566',
    specialFeature: 'rural-audio-multilingual',
    theme: {
      bg: '#FFFBEB',
      surface: '#FFFFFF',
      text: '#0F172A',
      muted: '#334155',
      primary: '#0F766E',
      accent: '#D97706',
      heroBg: '#0F172A',
      heroText: '#FFFFFF',
      border: '#FDE68A',
      headingFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      bodyFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      radius: 14,
    },
    heroTitle: 'Doctor Calls in Tamil, Hindi & English — Even on Low-Data Audio.',
    heroSub:
      'High-contrast buttons designed for rural clinics and senior citizens. Switch cleanly to Audio-Only consultation mode anytime.',
    specialities: makeSpecs('GraminHealth'),
    doctors: makeDocs('GraminHealth'),
  },
};
