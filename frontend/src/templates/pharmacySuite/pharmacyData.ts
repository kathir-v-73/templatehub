export type PharmacyTemplateId =
  | 'pharmacy-corporate'
  | 'pharmacy-dashboard'
  | 'pharmacy-editorial'
  | 'pharmacy-visual'
  | 'pharmacy-app-style';

export type PharmacyPageId =
  | 'home'
  | 'categories'
  | 'products'
  | 'product-detail'
  | 'upload-rx'
  | 'cart'
  | 'checkout'
  | 'tracking'
  | 'account'
  | 'lab-tests'
  | 'consult'
  | 'offers'
  | 'stores'
  | 'help';

export interface PharmacyImageSlots {
  storefront: string | null;
  pharmacist: string | null;
  shelves: string | null;
  delivery: string | null;
  packaging: string | null;
  lab: string | null;
  doctor: string | null;
  catCardiac: string | null;
  catWellness: string | null;
  catDevices: string | null;
  prod1: string | null;
  prod2: string | null;
  prod3: string | null;
  prod4: string | null;
}

export interface PharmacyProduct {
  id: string;
  name: string;
  composition: string;
  category: string;
  priceInr: number;
  mrpInr: number;
  rxRequired: boolean;
  packSize: string;
  manufacturer: string;
  imageKey: 'prod1' | 'prod2' | 'prod3' | 'prod4';
  substituteGroup: {
    name: string;
    priceInr: number;
    maker: string;
  }[];
  usageNote: string;
  stockStores: Record<string, number>;
}

export interface PharmacyLabTest {
  id: string;
  name: string;
  priceInr: number;
  parameters: number;
  turnaround: string;
  fasting: string;
}

export interface PharmacyStore {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  pickupWindow: string;
}

export interface PharmacyChainConfig {
  id: PharmacyTemplateId;
  brandName: string;
  tagline: string;
  helpline: string;
  specialFeature:
    | 'medicine-info-substitute'
    | 'consult-to-eprescription'
    | 'pill-reminders-refill'
    | 'monthly-scheduler'
    | 'store-stock-rewards';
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
  categories: { id: string; name: string; count: string; imgKey: 'catCardiac' | 'catWellness' | 'catDevices' }[];
  products: PharmacyProduct[];
  labTests: PharmacyLabTest[];
  stores: PharmacyStore[];
  offers: { code: string; title: string; desc: string; minOrderInr: number }[];
}

function makeProducts(prefix: string): PharmacyProduct[] {
  return [
    {
      id: `${prefix}-med1`,
      name: 'CardioCalm-XR (Demo Salt)',
      composition: 'Demo Salt A + Demo Excipient B (Fictional)',
      category: 'Cardiac & BP Support',
      priceInr: 245,
      mrpInr: 290,
      rxRequired: true,
      packSize: 'Strip of 15 Tablets (Sample)',
      manufacturer: `${prefix} Lab Formulations`,
      imageKey: 'prod1',
      substituteGroup: [
        { name: 'VasoShield-XR (Demo Generic)', priceInr: 185, maker: 'ClearSalt Bio (Demo)' },
        { name: 'BeatSafe-XR (Demo Variant)', priceInr: 220, maker: 'MediCore Labs (Demo)' },
      ],
      usageNote: 'Prescription required. Ask your doctor or pharmacist before starting or switching; no dosing advice is provided in this demo.',
      stockStores: { s1: 28, s2: 14, s3: 9 },
    },
    {
      id: `${prefix}-med2`,
      name: 'GlucoBalance-SR (Demo Salt)',
      composition: 'Demo Salt C Extended Matrix (Fictional)',
      category: 'Diabetes Care',
      priceInr: 310,
      mrpInr: 360,
      rxRequired: true,
      packSize: 'Bottle of 30 Tablets (Sample)',
      manufacturer: `${prefix} Lab Formulations`,
      imageKey: 'prod2',
      substituteGroup: [
        { name: 'SugarNorm-SR (Demo Generic)', priceInr: 215, maker: 'ClearSalt Bio (Demo)' },
        { name: 'GlycoAid-SR (Demo Variant)', priceInr: 275, maker: 'NovaForm Pharma (Demo)' },
      ],
      usageNote: 'Prescription required and pharmacist verification mandatory before checkout. Ask your doctor or pharmacist.',
      stockStores: { s1: 19, s2: 24, s3: 12 },
    },
    {
      id: `${prefix}-med3`,
      name: 'VitaShield-D3 Wellness (Demo OTC)',
      composition: 'Fictional Botanical & Vitamin Blend (OTC Sample)',
      category: 'Daily Vitamins & Wellness',
      priceInr: 399,
      mrpInr: 499,
      rxRequired: false,
      packSize: '60 Vegetarian Capsules (Sample)',
      manufacturer: `${prefix} Wellness Division`,
      imageKey: 'prod3',
      substituteGroup: [
        { name: 'SunPure-D3 Essentials (Demo OTC)', priceInr: 320, maker: 'PureLeaf Nutraceuticals (Demo)' },
      ],
      usageNote: 'Over-the-counter sample supplement. Read pack label and consult a qualified healthcare professional if pregnant or on medication.',
      stockStores: { s1: 42, s2: 31, s3: 25 },
    },
    {
      id: `${prefix}-med4`,
      name: 'PulseCheck Digital BP Monitor (Sample)',
      composition: 'Oscillometric Arm Cuff + LED Display (Demo Device)',
      category: 'Health Devices',
      priceInr: 1890,
      mrpInr: 2450,
      rxRequired: false,
      packSize: '1 Monitor Unit + Cuff (Sample)',
      manufacturer: `${prefix} MedTech`,
      imageKey: 'prod4',
      substituteGroup: [
        { name: 'SmartCuff Compact Monitor (Demo)', priceInr: 1590, maker: 'KareDevice Co. (Demo)' },
      ],
      usageNote: 'Home monitoring device for demonstration. Calibrate periodically per clinical advice.',
      stockStores: { s1: 11, s2: 7, s3: 16 },
    },
  ];
}

export const PHARMACY_CHAINS: Record<PharmacyTemplateId, PharmacyChainConfig> = {
  'pharmacy-corporate': {
    id: 'pharmacy-corporate',
    brandName: 'MedVault Care Pharmacy',
    tagline: 'Trusted National Online Pharmacy & Certified Salt Library (Sample)',
    helpline: '+91 44 6600 7700',
    specialFeature: 'medicine-info-substitute',
    theme: {
      bg: '#F8FAFC',
      surface: '#FFFFFF',
      text: '#0F172A',
      muted: '#475569',
      primary: '#059669',
      accent: '#0284C7',
      heroBg: '#064E3B',
      heroText: '#FFFFFF',
      border: '#E2E8F0',
      headingFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      bodyFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      radius: 12,
    },
    heroTitle: 'Verified Medicines & Clear Substitute Comparisons, Pharmacist-Reviewed.',
    heroSub:
      'Compare sample compositions side-by-side without automatic swaps. Every Rx order requires a valid prescription upload and pharmacist sign-off.',
    categories: [
      { id: 'cardiac', name: 'Cardiac & BP Support', count: '140+ Sample Items', imgKey: 'catCardiac' },
      { id: 'wellness', name: 'Vitamins & Daily OTC', count: '210+ Sample Items', imgKey: 'catWellness' },
      { id: 'devices', name: 'BP & Diagnostic Devices', count: '65+ Sample Items', imgKey: 'catDevices' },
    ],
    products: makeProducts('MedVault'),
    labTests: [
      { id: 'lt1', name: 'Full Body Preventive Blood Panel (Sample)', priceInr: 1299, parameters: 62, turnaround: '18 hrs digital PDF', fasting: '10 hrs fasting' },
      { id: 'lt2', name: 'HbA1c & Fasting Glucose Check (Sample)', priceInr: 499, parameters: 6, turnaround: '8 hrs digital PDF', fasting: '8–10 hrs fasting' },
      { id: 'lt3', name: 'Thyroid Profile Total (T3, T4, TSH Sample)', priceInr: 599, parameters: 3, turnaround: '12 hrs digital PDF', fasting: 'No fasting needed' },
    ],
    stores: [
      { id: 's1', name: 'MedVault — Anna Salai, Chennai', address: '118 Anna Salai, Thousand Lights, Chennai', phone: '+91 44 6600 7701', hours: '7:00 AM – 11:00 PM', pickupWindow: '45 min Ready' },
      { id: 's2', name: 'MedVault — Koramangala, Bengaluru', address: '60 Feet Rd, Koramangala, Bengaluru', phone: '+91 80 6600 7702', hours: '24×7 Dispensary', pickupWindow: '30 min Ready' },
      { id: 's3', name: 'MedVault — Jubilee Hills, Hyderabad', address: 'Road No. 36, Jubilee Hills, Hyderabad', phone: '+91 40 6600 7703', hours: '8:00 AM – 10:30 PM', pickupWindow: '45 min Ready' },
    ],
    offers: [
      { code: 'DEMO15', title: '15% Off First OTC Basket', desc: 'Simulated promo code on non-Rx wellness items above ₹500 (Sample).', minOrderInr: 500 },
      { code: 'LAB100', title: '₹100 Off Sample Home Phlebotomy', desc: 'Applies on preventive sample diagnostic bookings (Demo).', minOrderInr: 999 },
    ],
  },

  'pharmacy-dashboard': {
    id: 'pharmacy-dashboard',
    brandName: 'CurePulse Rx Network',
    tagline: 'Integrated E-Prescription Tele-Consult & Cold-Chain Pharmacy (Sample)',
    helpline: '+91 80 7700 8800',
    specialFeature: 'consult-to-eprescription',
    theme: {
      bg: '#F1F5F9',
      surface: '#FFFFFF',
      text: '#0F172A',
      muted: '#475569',
      primary: '#0F766E',
      accent: '#D97706',
      heroBg: '#0F172A',
      heroText: '#FFFFFF',
      border: '#CBD5E1',
      headingFont: "'Space Grotesk', system-ui, sans-serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      radius: 10,
    },
    heroTitle: 'Consult a Doctor Online, Receive a Sample E-Prescription & Order Safely.',
    heroSub:
      'Command-center pharmacy linking tele-consultations, sample e-prescription approval, lab sample collection, and live cold-chain dispatch tracking.',
    categories: [
      { id: 'cardiac', name: 'Chronic Maintenance Care', count: '180+ Sample Items', imgKey: 'catCardiac' },
      { id: 'wellness', name: 'Nutritional & Immunity', count: '160+ Sample Items', imgKey: 'catWellness' },
      { id: 'devices', name: 'Home Monitoring Kits', count: '52+ Sample Items', imgKey: 'catDevices' },
    ],
    products: makeProducts('CurePulse'),
    labTests: [
      { id: 'cp-l1', name: 'Executive Lipid & Liver Screening (Sample)', priceInr: 1499, parameters: 58, turnaround: '24 hrs', fasting: '12 hrs fasting' },
      { id: 'cp-l2', name: 'Vitamin D + B12 Wellness Duo (Sample)', priceInr: 899, parameters: 2, turnaround: '14 hrs', fasting: 'Not required' },
      { id: 'cp-l3', name: 'Renal Function & Electrolytes (Sample)', priceInr: 649, parameters: 9, turnaround: '10 hrs', fasting: 'Not required' },
    ],
    stores: [
      { id: 's1', name: 'CurePulse — Whitefield Hub, Bengaluru', address: 'ITPL Rd, Whitefield, Bengaluru', phone: '+91 80 7700 8801', hours: '24×7 Dispatch Hub', pickupWindow: '30 min Ready' },
      { id: 's2', name: 'CurePulse — CyberHub, Gurugram', address: 'DLF Phase II, Gurugram', phone: '+91 124 770 8802', hours: '8:00 AM – 11:00 PM', pickupWindow: '45 min Ready' },
      { id: 's3', name: 'CurePulse — Powai, Mumbai', address: 'Hiranandani Gardens, Mumbai', phone: '+91 22 7700 8803', hours: '7:30 AM – 11:00 PM', pickupWindow: '40 min Ready' },
    ],
    offers: [
      { code: 'RXFREE', title: 'Free Simulated Doctor Review', desc: 'Applies to sample tele-consult e-prescription workflow (Demo).', minOrderInr: 300 },
      { code: 'CARE200', title: '₹200 Off Home Lab + Pharmacy Bundle', desc: 'Demo bundle savings on diagnostic + OTC orders.', minOrderInr: 1500 },
    ],
  },

  'pharmacy-editorial': {
    id: 'pharmacy-editorial',
    brandName: 'BotanicaRx Apothecary & Wellness',
    tagline: 'Thoughtful Chronic Refill Care & Calm Pill Reminders (Sample)',
    helpline: '+91 22 6800 5500',
    specialFeature: 'pill-reminders-refill',
    theme: {
      bg: '#FAF8F5',
      surface: '#FFFFFF',
      text: '#1C1917',
      muted: '#57534E',
      primary: '#7C2D12',
      accent: '#B45309',
      heroBg: '#292524',
      heroText: '#FAF8F5',
      border: '#E7E5E4',
      headingFont: "'Playfair Display', Georgia, serif",
      bodyFont: "'DM Sans', system-ui, sans-serif",
      radius: 8,
    },
    heroTitle: 'Refills Without Last-Minute Rush, Guided by Gentle Pill Reminders.',
    heroSub:
      'Designed around chronic care calm: manage your sample Pill Reminder schedule, opt into auto-refill cadences, and verify prescriptions with licensed apothecaries.',
    categories: [
      { id: 'cardiac', name: 'Heart & Metabolic Care', count: '120+ Sample Items', imgKey: 'catCardiac' },
      { id: 'wellness', name: 'Botanicals & Supplements', count: '190+ Sample Items', imgKey: 'catWellness' },
      { id: 'devices', name: 'Precision Care Devices', count: '44+ Sample Items', imgKey: 'catDevices' },
    ],
    products: makeProducts('BotanicaRx'),
    labTests: [
      { id: 'br-l1', name: 'Complete Metabolic Morning Panel (Sample)', priceInr: 1399, parameters: 54, turnaround: '20 hrs', fasting: '10 hrs fasting' },
      { id: 'br-l2', name: 'Iron & Complete Haemogram (Sample)', priceInr: 699, parameters: 28, turnaround: '12 hrs', fasting: 'Not required' },
      { id: 'br-l3', name: 'Women Wellness Hormone Screen (Sample)', priceInr: 1699, parameters: 14, turnaround: '24 hrs', fasting: 'Morning sample' },
    ],
    stores: [
      { id: 's1', name: 'BotanicaRx — Bandra West, Mumbai', address: '16th Road, Bandra, Mumbai', phone: '+91 22 6800 5501', hours: '8:30 AM – 10:30 PM', pickupWindow: '45 min Ready' },
      { id: 's2', name: 'BotanicaRx — Koregaon Park, Pune', address: 'Lane 5, Koregaon Park, Pune', phone: '+91 20 6800 5502', hours: '9:00 AM – 10:00 PM', pickupWindow: '45 min Ready' },
      { id: 's3', name: 'BotanicaRx — Lavelle Road, Bengaluru', address: 'Lavelle Rd, Bengaluru', phone: '+91 80 6800 5503', hours: '8:30 AM – 10:30 PM', pickupWindow: '40 min Ready' },
    ],
    offers: [
      { code: 'REFILL10', title: '10% Recurring Refill Benefit', desc: 'Simulated discount when scheduling 60-day OTC refill subscriptions.', minOrderInr: 400 },
      { code: 'CALMCARE', title: 'Free Courier on ₹799+', desc: 'Demo complimentary insulated pouch delivery.', minOrderInr: 799 },
    ],
  },

  'pharmacy-visual': {
    id: 'pharmacy-visual',
    brandName: 'VeloceMed 30-Min Pharmacy',
    tagline: 'Rapid Dispatch & Monthly Medicine Delivery Scheduler (Sample)',
    helpline: '+91 11 4900 6600',
    specialFeature: 'monthly-scheduler',
    theme: {
      bg: '#F8FAFC',
      surface: '#FFFFFF',
      text: '#0F172A',
      muted: '#475569',
      primary: '#4338CA',
      accent: '#10B981',
      heroBg: '#090D1F',
      heroText: '#FFFFFF',
      border: '#E2E8F0',
      headingFont: "'Outfit', system-ui, sans-serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      radius: 16,
    },
    heroTitle: 'Set Your Monthly Medicine Delivery Date Once. Never Miss a Refill Window.',
    heroSub:
      'High-speed dark-store pharmacy network with automated monthly delivery day scheduling, verified tamper-proof pouches, and 24×7 pharmacist oversight.',
    categories: [
      { id: 'cardiac', name: 'Monthly Care Packs', count: '165+ Sample Items', imgKey: 'catCardiac' },
      { id: 'wellness', name: 'Family Immunity & Hydration', count: '230+ Sample Items', imgKey: 'catWellness' },
      { id: 'devices', name: 'Digital Monitors & Nebulisers', count: '70+ Sample Items', imgKey: 'catDevices' },
    ],
    products: makeProducts('VeloceMed'),
    labTests: [
      { id: 'vm-l1', name: 'Delhi NCR Comprehensive Shield (Sample)', priceInr: 1599, parameters: 70, turnaround: '16 hrs', fasting: '10 hrs fasting' },
      { id: 'vm-l2', name: 'Allergy & Lung Immunity Panel (Sample)', priceInr: 1199, parameters: 18, turnaround: '24 hrs', fasting: 'Not required' },
      { id: 'vm-l3', name: 'Senior Cardiac Biomarker Check (Sample)', priceInr: 1799, parameters: 24, turnaround: '18 hrs', fasting: '10 hrs fasting' },
    ],
    stores: [
      { id: 's1', name: 'VeloceMed — Connaught Place, Delhi', address: 'Block H, Connaught Place, New Delhi', phone: '+91 11 4900 6601', hours: '24×7 Express Hub', pickupWindow: '20 min Ready' },
      { id: 's2', name: 'VeloceMed — Sector 18, Noida', address: 'Sector 18 Market, Noida', phone: '+91 120 490 6602', hours: '7:00 AM – 11:30 PM', pickupWindow: '30 min Ready' },
      { id: 's3', name: 'VeloceMed — South City, Gurugram', address: 'Sohna Road, Gurugram', phone: '+91 124 490 6603', hours: '24×7 Express Hub', pickupWindow: '25 min Ready' },
    ],
    offers: [
      { code: 'MONTHLY12', title: '12% Off Scheduled Monthly Pouches', desc: 'Simulated savings for monthly OTC schedule bookings.', minOrderInr: 600 },
      { code: 'FAST30', title: 'Express Priority Courier (Demo)', desc: 'Simulated zero dispatch fee on first tracking demo order.', minOrderInr: 499 },
    ],
  },

  'pharmacy-app-style': {
    id: 'pharmacy-app-style',
    brandName: 'ApnaPharma Express & Stores',
    tagline: 'Click-and-Pick Neighbourhood Counters, Live Stock & HealthPoints (Sample)',
    helpline: '+91 80 8100 9100',
    specialFeature: 'store-stock-rewards',
    theme: {
      bg: '#ECFDF5',
      surface: '#FFFFFF',
      text: '#0F172A',
      muted: '#475569',
      primary: '#0284C7',
      accent: '#059669',
      heroBg: '#0C4A6E',
      heroText: '#FFFFFF',
      border: '#BAE6FD',
      headingFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      bodyFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      radius: 18,
    },
    heroTitle: 'Check Live Store Stock Nearby, Pick Up in 2 Hours & Earn Reward Points.',
    heroSub:
      'Built mobile-first for neighbourhood pharmacies: verify sample store inventory by branch, reserve Click-and-Pick counters, and redeem HealthPoints at demo checkout.',
    categories: [
      { id: 'cardiac', name: 'Chronic Essentials', count: '150+ Sample Items', imgKey: 'catCardiac' },
      { id: 'wellness', name: 'Everyday Wellness & Baby', count: '260+ Sample Items', imgKey: 'catWellness' },
      { id: 'devices', name: 'First Aid & Monitors', count: '85+ Sample Items', imgKey: 'catDevices' },
    ],
    products: makeProducts('ApnaPharma'),
    labTests: [
      { id: 'ap-l1', name: 'QuickWalk Annual Blood Check (Sample)', priceInr: 1099, parameters: 52, turnaround: '18 hrs', fasting: '10 hrs fasting' },
      { id: 'ap-l2', name: 'Fever & Infection Home Screen (Sample)', priceInr: 799, parameters: 16, turnaround: '6 hrs', fasting: 'Not required' },
      { id: 'ap-l3', name: 'Diabetes Trend Check (HbA1c Sample)', priceInr: 449, parameters: 4, turnaround: '8 hrs', fasting: 'Not required' },
    ],
    stores: [
      { id: 's1', name: 'ApnaPharma — Indiranagar, Bengaluru', address: '12th Main, HAL 2nd Stage, Bengaluru', phone: '+91 80 8100 9101', hours: '8:00 AM – 11:00 PM', pickupWindow: '2-Hr Locker Ready' },
      { id: 's2', name: 'ApnaPharma — Adyar, Chennai', address: 'Gandhi Nagar, Adyar, Chennai', phone: '+91 44 8100 9102', hours: '8:00 AM – 10:30 PM', pickupWindow: '2-Hr Locker Ready' },
      { id: 's3', name: 'ApnaPharma — Salt Lake, Kolkata', address: 'Sector V, Salt Lake, Kolkata', phone: '+91 33 8100 9103', hours: '8:30 AM – 10:30 PM', pickupWindow: '2-Hr Locker Ready' },
    ],
    offers: [
      { code: 'PICKUP50', title: 'Earn 2× HealthPoints on Click-and-Pick', desc: 'Simulated 200 bonus demo reward points on pickup orders.', minOrderInr: 400 },
      { code: 'POINTS100', title: 'Redeem Up to ₹100 HealthPoints', desc: 'Toggle demo points slider at Cart / Checkout.', minOrderInr: 500 },
    ],
  },
};
