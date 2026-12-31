export type LabTemplateId =
  | 'diagnostic-lab-corporate'
  | 'diagnostic-lab-dashboard'
  | 'diagnostic-lab-editorial'
  | 'diagnostic-lab-visual'
  | 'diagnostic-lab-app-style';

export type LabPageId =
  | 'home'
  | 'tests'
  | 'test-detail'
  | 'packages'
  | 'book-collection'
  | 'upload-rx'
  | 'cart-payment'
  | 'track-booking'
  | 'reports'
  | 'branches'
  | 'about'
  | 'help';

export interface LabImageSlots {
  lab: string | null;
  analysers: string | null;
  microscope: string | null;
  sampleTubes: string | null;
  homeCollection: string | null;
  reception: string | null;
  pathologist: string | null;
  technician: string | null;
  family: string | null;
  catBlood: string | null;
  catThyroid: string | null;
  catCardiac: string | null;
  catWellness: string | null;
}

export interface LabTestItem {
  id: string;
  name: string;
  category: string;
  concern: 'Fatigue' | 'Thyroid & Weight' | 'Heart Risk' | 'Senior Preventive';
  priceInr: number;
  preparation: string;
  fasting: string;
  sampleType: string;
  reportTime: string;
  parametersCount: number;
  catImgKey: 'catBlood' | 'catThyroid' | 'catCardiac' | 'catWellness';
}

export interface LabPackageItem {
  id: string;
  name: string;
  priceInr: number;
  originalInr: number;
  testsIncluded: number;
  fasting: string;
  reportTime: string;
  highlights: string[];
}

export interface LabBiomarkerRow {
  marker: string;
  value: string;
  unit: string;
  referenceRange: string;
  status: 'normal' | 'borderline' | 'high';
  plainNote: string;
  history: { quarter: string; val: number }[];
}

export interface LabChainConfig {
  id: LabTemplateId;
  brandName: string;
  tagline: string;
  helpline: string;
  whatsappLabel: string;
  specialFeature:
    | 'trend-charts'
    | 'color-coded-report'
    | 'live-collector-tracking'
    | 'family-retest-reminders'
    | 'concern-finder-compare';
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
    isDarkHero?: boolean;
  };
  heroTitle: string;
  heroSub: string;
  tests: LabTestItem[];
  packages: LabPackageItem[];
  sampleReportMarkers: LabBiomarkerRow[];
  branches: { id: string; name: string; address: string; phone: string; hours: string }[];
}

function buildTests(prefix: string): LabTestItem[] {
  return [
    {
      id: `${prefix}-t1`,
      name: 'Complete Blood Count (CBC + ESR Sample)',
      category: 'Blood & Haematology',
      concern: 'Fatigue',
      priceInr: 399,
      preparation: 'Stay hydrated with plain water prior to draw.',
      fasting: 'No fasting required',
      sampleType: 'EDTA Whole Blood (2 mL)',
      reportTime: '6 Hours Digital PDF (Sample)',
      parametersCount: 28,
      catImgKey: 'catBlood',
    },
    {
      id: `${prefix}-t2`,
      name: 'Thyroid Profile Total (T3, T4, TSH Sample)',
      category: 'Thyroid & Hormones',
      concern: 'Thyroid & Weight',
      priceInr: 549,
      preparation: 'Inform technician of ongoing thyroid supplements (ask physician).',
      fasting: 'No fasting required (morning preferred)',
      sampleType: 'Serum SST Tube (3 mL)',
      reportTime: '8 Hours Digital PDF (Sample)',
      parametersCount: 3,
      catImgKey: 'catThyroid',
    },
    {
      id: `${prefix}-t3`,
      name: 'Advanced Lipid & hs-CRP Heart Panel (Sample)',
      category: 'Cardiac Biomarkers',
      concern: 'Heart Risk',
      priceInr: 899,
      preparation: 'Avoid heavy fried meals the evening before sample pickup.',
      fasting: '10–12 Hours Fasting',
      sampleType: 'Serum SST Tube (4 mL)',
      reportTime: '12 Hours Digital PDF (Sample)',
      parametersCount: 11,
      catImgKey: 'catCardiac',
    },
    {
      id: `${prefix}-t4`,
      name: 'Vitamin D, B12 & HbA1c Wellness Trio (Sample)',
      category: 'Vitamins & Diabetes',
      concern: 'Senior Preventive',
      priceInr: 1199,
      preparation: 'No special restrictions; continue routine morning water intake.',
      fasting: '8 Hours Fasting',
      sampleType: 'EDTA + Serum SST',
      reportTime: '14 Hours Digital PDF (Sample)',
      parametersCount: 6,
      catImgKey: 'catWellness',
    },
  ];
}

const SHARED_SAMPLE_MARKERS: LabBiomarkerRow[] = [
  {
    marker: 'HbA1c (Sample Biomarker)',
    value: '5.9',
    unit: '%',
    referenceRange: '4.0 – 5.6 %',
    status: 'borderline',
    plainNote: 'Indicates average glucose balance over 3 months; borderline range shown for sample illustration only—consult your doctor.',
    history: [
      { quarter: 'Q1', val: 6.2 },
      { quarter: 'Q2', val: 6.0 },
      { quarter: 'Q3', val: 5.9 },
    ],
  },
  {
    marker: 'Total Cholesterol (Sample)',
    value: '176',
    unit: 'mg/dL',
    referenceRange: '< 200 mg/dL',
    status: 'normal',
    plainNote: 'Within standard sample reference bounds. Review with your physician alongside full lipid fractions.',
    history: [
      { quarter: 'Q1', val: 194 },
      { quarter: 'Q2', val: 184 },
      { quarter: 'Q3', val: 176 },
    ],
  },
  {
    marker: 'Vitamin D (25-OH Sample)',
    value: '18.4',
    unit: 'ng/mL',
    referenceRange: '30.0 – 100.0 ng/mL',
    status: 'high',
    plainNote: 'Outside sample reference target; please consult your doctor before making any dietary or supplement decisions.',
    history: [
      { quarter: 'Q1', val: 14.0 },
      { quarter: 'Q2', val: 16.5 },
      { quarter: 'Q3', val: 18.4 },
    ],
  },
];

export const LAB_CHAINS: Record<LabTemplateId, LabChainConfig> = {
  'diagnostic-lab-corporate': {
    id: 'diagnostic-lab-corporate',
    brandName: 'VeriLine Clinical Labs',
    tagline: 'Clinical Trust Edition · Multi-Visit Health Trend Analytics (Sample)',
    helpline: '+91 44 4200 5500',
    whatsappLabel: 'WhatsApp Home Pickup Desk (Demo)',
    specialFeature: 'trend-charts',
    theme: {
      bg: '#FFFFFF',
      surface: '#F8FAFC',
      text: '#0F1E3D',
      muted: '#475569',
      primary: '#1E3A8A',
      accent: '#2563EB',
      heroBg: '#0F1E3D',
      heroText: '#FFFFFF',
      border: '#E2E8F0',
      headingFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      bodyFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      radius: 10,
      isDarkHero: true,
    },
    heroTitle: 'Clinical Trust Diagnostics With Multi-Visit Health Trend Charts.',
    heroSub:
      'Compare sample biomarker trends across quarters with NABL/CAP-model calibration and 6:00 AM doorstep phlebotomy.',
    tests: buildTests('VeriLine'),
    packages: [
      { id: 'vl-p1', name: 'VeriLine Essential 60 (Sample)', priceInr: 1299, originalInr: 2200, testsIncluded: 60, fasting: '10 hrs', reportTime: '12 hrs', highlights: ['CBC & ESR', 'HbA1c', 'Lipid & Liver', 'Kidney Profile'] },
      { id: 'vl-p2', name: 'VeriLine Executive Heart + Thyroid', priceInr: 2199, originalInr: 3600, testsIncluded: 78, fasting: '12 hrs', reportTime: '16 hrs', highlights: ['All Essential 60', 'hs-CRP & ApoB', 'Free T3/T4/TSH', 'Vitamin D'] },
      { id: 'vl-p3', name: 'VeriLine Senior Master Panel', priceInr: 2899, originalInr: 4500, testsIncluded: 92, fasting: '12 hrs', reportTime: '20 hrs', highlights: ['Full Cardiac & Metabolic', 'Vitamin B12 & Iron', 'Urine Microalbumin', 'Sample Physician Note'] },
    ],
    sampleReportMarkers: SHARED_SAMPLE_MARKERS,
    branches: [
      { id: 'b1', name: 'VeriLine Central — Nungambakkam, Chennai', address: 'Khader Nawaz Khan Rd, Chennai', phone: '+91 44 4200 5501', hours: '6:00 AM – 8:30 PM' },
      { id: 'b2', name: 'VeriLine — Indiranagar, Bengaluru', address: 'CMH Road, Indiranagar, Bengaluru', phone: '+91 80 4200 5502', hours: '6:00 AM – 8:30 PM' },
      { id: 'b3', name: 'VeriLine — Banjara Hills, Hyderabad', address: 'Road No. 3, Banjara Hills, Hyderabad', phone: '+91 40 4200 5503', hours: '6:30 AM – 8:00 PM' },
    ],
  },

  'diagnostic-lab-dashboard': {
    id: 'diagnostic-lab-dashboard',
    brandName: 'ClarityPath Smart Diagnostics',
    tagline: 'Smart Report Edition · Colour-Coded Biomarker Cards (Sample)',
    helpline: '+91 80 4500 6600',
    whatsappLabel: 'WhatsApp Lab Concierge (Demo)',
    specialFeature: 'color-coded-report',
    theme: {
      bg: '#F0FDFA',
      surface: '#FFFFFF',
      text: '#0F172A',
      muted: '#475569',
      primary: '#0D9488',
      accent: '#14B8A6',
      heroBg: '#134E4A',
      heroText: '#FFFFFF',
      border: '#CCFBF1',
      headingFont: "'Space Grotesk', system-ui, sans-serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      radius: 12,
      isDarkHero: true,
    },
    heroTitle: 'Teal Modular Lab Hub & Colour-Coded Plain-Language Reports.',
    heroSub:
      'Every sample parameter shows clear green, amber, or red visual indicators with plain educational notes—never a diagnosis, always doctor-guided.',
    tests: buildTests('ClarityPath'),
    packages: [
      { id: 'cp-p1', name: 'SmartReport Core Check (Sample)', priceInr: 1099, originalInr: 1950, testsIncluded: 52, fasting: '10 hrs', reportTime: '8 hrs', highlights: ['Smart Colour Summary', 'CBC & Sugar', 'Lipid & Renal'] },
      { id: 'cp-p2', name: 'SmartReport Metabolic 74', priceInr: 1999, originalInr: 3200, testsIncluded: 74, fasting: '12 hrs', reportTime: '12 hrs', highlights: ['Thyroid Complete', 'HbA1c & Insulin', 'Vitamin D & B12'] },
      { id: 'cp-p3', name: 'SmartReport Comprehensive 95', priceInr: 2999, originalInr: 4800, testsIncluded: 95, fasting: '12 hrs', reportTime: '18 hrs', highlights: ['Full Body + Iron Studies', 'Cardiac Biomarkers', 'Downloadable PDF'] },
    ],
    sampleReportMarkers: SHARED_SAMPLE_MARKERS,
    branches: [
      { id: 'b1', name: 'ClarityPath — Koramangala, Bengaluru', address: '80 Feet Rd, Koramangala, Bengaluru', phone: '+91 80 4500 6601', hours: '6:00 AM – 9:00 PM' },
      { id: 'b2', name: 'ClarityPath — Powai, Mumbai', address: 'Hiranandani Business Park, Mumbai', phone: '+91 22 4500 6602', hours: '6:00 AM – 8:30 PM' },
      { id: 'b3', name: 'ClarityPath — Sector 44, Gurugram', address: 'Institutional Area, Gurugram', phone: '+91 124 450 6603', hours: '6:30 AM – 8:00 PM' },
    ],
  },

  'diagnostic-lab-editorial': {
    id: 'diagnostic-lab-editorial',
    brandName: 'HomePulse Rapid Labs',
    tagline: 'Home Care Edition · Live Phlebotomist Tracking & Big Tap Buttons (Sample)',
    helpline: '+91 22 5200 7700',
    whatsappLabel: 'WhatsApp Live Collector Ping (Demo)',
    specialFeature: 'live-collector-tracking',
    theme: {
      bg: '#FFF8F6',
      surface: '#FFFFFF',
      text: '#1F2937',
      muted: '#6B7280',
      primary: '#E11D48',
      accent: '#FB7185',
      heroBg: '#881337',
      heroText: '#FFFFFF',
      border: '#FECDD3',
      headingFont: "'Playfair Display', Georgia, serif",
      bodyFont: "'DM Sans', system-ui, sans-serif",
      radius: 14,
      isDarkHero: true,
    },
    heroTitle: '6 AM Doorstep Blood Collection With Live Collector Tracking.',
    heroSub:
      'Designed around effortless home care: large accessible action buttons, sterile vacutainer barcodes, and simulated real-time collector ETAs.',
    tests: buildTests('HomePulse'),
    packages: [
      { id: 'hp-p1', name: 'HomeCare Morning Essentials (Sample)', priceInr: 999, originalInr: 1800, testsIncluded: 48, fasting: '8–10 hrs', reportTime: '8 hrs', highlights: ['Free Home Pickup', 'CBC, Glucose & Kidney', 'SMS PDF Link'] },
      { id: 'hp-p2', name: 'HomeCare Senior Comfort Panel', priceInr: 2299, originalInr: 3700, testsIncluded: 80, fasting: '12 hrs', reportTime: '14 hrs', highlights: ['Gentle Phlebotomy Slot', 'Cardiac & Bone Panel', 'Electrolytes'] },
      { id: 'hp-p3', name: 'HomeCare Complete Shield', priceInr: 2699, originalInr: 4200, testsIncluded: 90, fasting: '12 hrs', reportTime: '18 hrs', highlights: ['Hormone + Vitamins', 'Liver & Lipid', 'Priority Dispatch'] },
    ],
    sampleReportMarkers: SHARED_SAMPLE_MARKERS,
    branches: [
      { id: 'b1', name: 'HomePulse Dispatch — Bandra West, Mumbai', address: 'Hill Road, Bandra, Mumbai', phone: '+91 22 5200 7701', hours: '5:30 AM – 9:00 PM' },
      { id: 'b2', name: 'HomePulse Dispatch — Viman Nagar, Pune', address: 'Datta Mandir Rd, Pune', phone: '+91 20 5200 7702', hours: '6:00 AM – 8:30 PM' },
      { id: 'b3', name: 'HomePulse Dispatch — Satellite, Ahmedabad', address: '100 Feet Anand Nagar Rd, Ahmedabad', phone: '+91 79 5200 7703', hours: '6:00 AM – 8:30 PM' },
    ],
  },

  'diagnostic-lab-visual': {
    id: 'diagnostic-lab-visual',
    brandName: 'GreenLeaf Family Diagnostics',
    tagline: 'Family Wellness Edition · Household Profiles & Retest Reminders (Sample)',
    helpline: '+91 11 4700 8800',
    whatsappLabel: 'WhatsApp Family Care (Demo)',
    specialFeature: 'family-retest-reminders',
    theme: {
      bg: '#F0FDF4',
      surface: '#FFFFFF',
      text: '#14532D',
      muted: '#4D7C0F',
      primary: '#16A34A',
      accent: '#22C55E',
      heroBg: '#14532D',
      heroText: '#FFFFFF',
      border: '#BBF7D0',
      headingFont: "'Outfit', system-ui, sans-serif",
      bodyFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      radius: 16,
      isDarkHero: true,
    },
    heroTitle: 'One Calm Preventive Hub for Your Parents, Partner & Children.',
    heroSub:
      'Switch between household sample profiles, keep previous reports organised, and schedule gentle 3- or 6-month retest reminders.',
    tests: buildTests('GreenLeaf'),
    packages: [
      { id: 'gl-p1', name: 'Family Duo Checkup (2 Members Sample)', priceInr: 2399, originalInr: 4000, testsIncluded: 62, fasting: '10 hrs', reportTime: '12 hrs', highlights: ['Includes 2 Sample Draws', 'Lipid, HbA1c, Liver & Thyroid', 'Combined Retest Log'] },
      { id: 'gl-p2', name: 'Kids Immunity & Anaemia Check', priceInr: 899, originalInr: 1450, testsIncluded: 24, fasting: 'No fasting', reportTime: '8 hrs', highlights: ['Paediatric-Friendly Butterfly Needle', 'CBC, Iron & Vitamin D'] },
      { id: 'gl-p3', name: 'Parents Annual Preventive 85', priceInr: 2599, originalInr: 4100, testsIncluded: 85, fasting: '12 hrs', reportTime: '16 hrs', highlights: ['Cardiac + Renal + Bone', 'Calcium, Uric Acid & B12'] },
    ],
    sampleReportMarkers: SHARED_SAMPLE_MARKERS,
    branches: [
      { id: 'b1', name: 'GreenLeaf — Greater Kailash I, New Delhi', address: 'M-Block Market, GK-1, New Delhi', phone: '+91 11 4700 8801', hours: '6:30 AM – 8:30 PM' },
      { id: 'b2', name: 'GreenLeaf — Sector 17, Chandigarh', address: 'SCO 82, Sector 17-E, Chandigarh', phone: '+91 172 470 8802', hours: '6:30 AM – 8:00 PM' },
      { id: 'b3', name: 'GreenLeaf — Malviya Nagar, Jaipur', address: 'Gaurav Tower Marg, Jaipur', phone: '+91 141 470 8803', hours: '6:30 AM – 8:00 PM' },
    ],
  },

  'diagnostic-lab-app-style': {
    id: 'diagnostic-lab-app-style',
    brandName: 'AurumGenomics & Executive Lab',
    tagline: 'Premium Edition · Dark Navy & Gold Concern Finder + Package Matrix (Sample)',
    helpline: '+91 80 9900 1100',
    whatsappLabel: 'WhatsApp VIP Executive Desk (Demo)',
    specialFeature: 'concern-finder-compare',
    theme: {
      bg: '#0B132B',
      surface: '#16213E',
      text: '#F8FAFC',
      muted: '#CBD5E1',
      primary: '#D97706',
      accent: '#FBBF24',
      heroBg: '#090E20',
      heroText: '#FFFFFF',
      border: '#2A395B',
      headingFont: "'Playfair Display', Georgia, serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      radius: 14,
      isDarkHero: true,
    },
    heroTitle: 'Find Tests by Health Concern & Compare Executive Panels Side by Side.',
    heroSub:
      'Flagship executive diagnostics in dark navy and warm gold: match panels to Fatigue, Heart Risk, or Thyroid goals and compare coverage clearly.',
    tests: buildTests('Aurum'),
    packages: [
      { id: 'au-p1', name: 'Aurum Signature 75 (Sample)', priceInr: 2499, originalInr: 3900, testsIncluded: 75, fasting: '12 hrs', reportTime: '12 hrs', highlights: ['Executive Metabolic Core', 'Thyroid & Vitamin D/B12', 'Priority Home Draw'] },
      { id: 'au-p2', name: 'Aurum Platinum Heart & Longevity', priceInr: 4499, originalInr: 6800, testsIncluded: 102, fasting: '12 hrs', reportTime: '18 hrs', highlights: ['ApoB, Lp(a) & hs-CRP', 'High-Sensitivity Troponin (Sample)', 'Insulin Resistance Index'] },
      { id: 'au-p3', name: 'Aurum Royal Whole-Body 120', priceInr: 6499, originalInr: 9500, testsIncluded: 120, fasting: '12 hrs', reportTime: '24 hrs', highlights: ['Complete Biomarker Spectrum', 'Tumour Marker Screen (Sample)', 'Dedicated Phlebotomist'] },
    ],
    sampleReportMarkers: SHARED_SAMPLE_MARKERS,
    branches: [
      { id: 'b1', name: 'Aurum Lounge — Lavelle Road, Bengaluru', address: 'Level 2, Lavelle Rd, Bengaluru', phone: '+91 80 9900 1101', hours: '6:00 AM – 9:00 PM' },
      { id: 'b2', name: 'Aurum Lounge — Worli Sea Face, Mumbai', address: 'Dr Annie Besant Rd, Worli, Mumbai', phone: '+91 22 9900 1102', hours: '6:00 AM – 9:00 PM' },
      { id: 'b3', name: 'Aurum Lounge — Boat Club Road, Chennai', address: 'Boat Club Rd, RA Puram, Chennai', phone: '+91 44 9900 1103', hours: '6:30 AM – 8:30 PM' },
    ],
  },
};
