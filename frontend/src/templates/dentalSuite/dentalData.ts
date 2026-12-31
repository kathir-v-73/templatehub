import { DENTAL_IMAGES, DentalImageSet, DentalTemplateId } from './dentalImages';

export type DentalPageId =
  | 'home'
  | 'about'
  | 'treatments'
  | 'treatment-detail'
  | 'dentists'
  | 'dentist-profile'
  | 'appointments'
  | 'prices-plans'
  | 'smile-gallery'
  | 'online-consult'
  | 'international'
  | 'branches';

export interface DentalTreatment {
  id: string;
  name: string;
  summary: string;
  priceInr: number;
  duration: string;
  warranty: string;
  imageKey: keyof DentalImageSet;
  steps: string[];
  faqs: { q: string; a: string }[];
}

export interface DentalDentist {
  id: string;
  name: string;
  role: string;
  qualifications: string;
  experienceYears: number;
  branch: string;
  languages: string[];
  timings: string;
  rating: number;
  photoKey: 'doc1' | 'doc2' | 'doc3' | 'doc4';
  slots: string[];
  bio: string;
}

export interface DentalPlan {
  id: string;
  name: string;
  priceInr: string;
  badge?: string;
  perks: string[];
}

export interface DentalChainConfig {
  id: DentalTemplateId;
  brandName: string;
  tagline: string;
  helpline: string;
  specialFeature:
    | 'membership-plans'
    | 'cost-estimator'
    | 'online-consult-flow'
    | 'emi-insurance'
    | 'smile-slider-overseas';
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
  images: DentalImageSet;
  heroTitle: string;
  heroSub: string;
  whyChooseUs: { title: string; desc: string; imgKey: keyof DentalImageSet }[];
  treatments: DentalTreatment[];
  dentists: DentalDentist[];
  plans: DentalPlan[];
  branches: { name: string; address: string; phone: string; hours: string }[];
}

function makeTreatments(brand: string): DentalTreatment[] {
  return [
    {
      id: 'root-canal',
      name: 'Microscopic Root Canal (RCT)',
      summary: `${brand} single-sitting rotary endodontics under 25× magnification.`,
      priceInr: 4900,
      duration: '45 mins · 1 Visit',
      warranty: '5-Year Crown Guarantee (Sample)',
      imageKey: 'trtRootCanal',
      steps: ['Digital RVG X-Ray', 'Pain-free topical & local numbing', 'Rotary canal shaping & bioceramic seal'],
      faqs: [{ q: 'Is single-sitting RCT painful?', a: 'Performed under local anaesthesia with apex locators for comfort (Sample).' }],
    },
    {
      id: 'implants',
      name: 'Swiss & Titanium Dental Implants',
      summary: '3D CBCT-guided keyhole implants for permanent single or full-arch tooth replacement.',
      priceInr: 28000,
      duration: '60 mins Placement',
      warranty: '10-Year Implant Fixture Warranty (Sample)',
      imageKey: 'trtImplants',
      steps: ['3D CBCT bone density scan', 'Computer-guided titanium post', 'Custom zirconia crown loading'],
      faqs: [{ q: 'Can overseas patients get immediate implants?', a: 'Yes, guided Swiss protocols suit 5–7 day international schedules (Sample).' }],
    },
    {
      id: 'aligners',
      name: '3D Invisible Clear Aligners',
      summary: 'Custom AI-planned transparent trays crafted from zero-gag intraoral scans.',
      priceInr: 58000,
      duration: '6–12 Months',
      warranty: 'Zero-Cost EMI Available (Sample)',
      imageKey: 'trtAligners',
      steps: ['5-min 3D Intraoral Scan', 'Digital smile simulation preview', 'Bi-weekly custom aligner sets'],
      faqs: [{ q: 'Do aligners work for crowding and gaps?', a: 'Yes, effective for mild-to-moderate spacing and deep bites (Sample).' }],
    },
    {
      id: 'whitening',
      name: 'Laser Teeth Whitening & Veneers',
      summary: '45-minute LED chairside enamel brightening up to 6 shades lighter.',
      priceInr: 8500,
      duration: '45 mins',
      warranty: 'Sensitivity-Safe Gel (Sample)',
      imageKey: 'trtWhitening',
      steps: ['Enamel shade mapping', 'Gingival barrier protection', '3×15 min LED activation cycles'],
      faqs: [{ q: 'How long does whitening last?', a: 'Typically 12–18 months with routine scaling (Sample).' }],
    },
  ];
}

export const DENTAL_CHAINS: Record<DentalTemplateId, DentalChainConfig> = {
  'dental-clinic-corporate': {
    id: 'dental-clinic-corporate',
    brandName: 'PearlCrest Dental Hospitals',
    tagline: 'Trusted Family & Multispeciality Dental Chain · 42 Clinics (Sample)',
    helpline: '+91 44 6100 2200',
    specialFeature: 'membership-plans',
    theme: {
      bg: '#F8FAFC',
      surface: '#FFFFFF',
      text: '#0F172A',
      muted: '#475569',
      primary: '#1D4ED8',
      accent: '#0EA5E9',
      heroBg: '#0F172A',
      heroText: '#FFFFFF',
      border: '#E2E8F0',
      headingFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      bodyFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      radius: 12,
    },
    images: DENTAL_IMAGES['dental-clinic-corporate'],
    heroTitle: 'Gentle, Standardised Dental Care Across Every Neighbourhood.',
    heroSub:
      '7-step Class-B autoclave sterilisation, transparent sample INR tariffs, and annual Dental Health Membership Plans for individuals, kids, and seniors.',
    whyChooseUs: [
      { title: 'Class-B Autoclave Sterilisation', desc: '134°C barcoded pouch sealing before every patient chair.', imgKey: 'sterilisation' },
      { title: 'Ergonomic Operatory Suites', desc: 'Zero-glare overhead optics and digital RVG sensors.', imgKey: 'dentalChair' },
      { title: '3D CBCT & Intraoral Scans', desc: 'Radiation-optimised full-jaw imaging on site.', imgKey: 'equipment' },
    ],
    treatments: makeTreatments('PearlCrest'),
    dentists: [
      { id: 'pc-d1', name: 'Dr. Aarthi Subramanian', role: 'Chief Prosthodontist', qualifications: 'MDS (Prosthodontics)', experienceYears: 18, branch: 'Adyar, Chennai', languages: ['English', 'Tamil'], timings: 'Mon–Sat · 9:30 AM – 6:00 PM', rating: 4.9, photoKey: 'doc1', slots: ['10:00 AM', '11:30 AM', '04:00 PM'], bio: 'Full-mouth rehabilitation & ceramic veneer specialist (Sample).' },
      { id: 'pc-d2', name: 'Dr. Rohit Deshpande', role: 'Lead Orthodontist', qualifications: 'MDS (Orthodontics)', experienceYears: 14, branch: 'Indiranagar, Bengaluru', languages: ['English', 'Hindi'], timings: 'Mon–Sat · 10:00 AM – 6:30 PM', rating: 4.9, photoKey: 'doc2', slots: ['10:30 AM', '02:00 PM', '05:00 PM'], bio: 'Clear aligner and adolescent jaw growth specialist (Sample).' },
      { id: 'pc-d3', name: 'Dr. Sneha Menon', role: 'Senior Endodontist', qualifications: 'MDS (Endodontics)', experienceYears: 12, branch: 'Adyar, Chennai', languages: ['English', 'Tamil'], timings: 'Tue–Sun · 9:00 AM – 5:00 PM', rating: 4.8, photoKey: 'doc3', slots: ['09:30 AM', '12:00 PM', '03:30 PM'], bio: 'Microscope-assisted single-sitting RCT clinician (Sample).' },
      { id: 'pc-d4', name: 'Dr. Vikramaditya Rao', role: 'Implant & Oral Surgeon', qualifications: 'MDS (OMFS)', experienceYears: 16, branch: 'Banjara Hills, Hyderabad', languages: ['English', 'Hindi'], timings: 'Mon–Sat · 10:00 AM – 5:30 PM', rating: 4.9, photoKey: 'doc4', slots: ['11:00 AM', '01:30 PM', '04:30 PM'], bio: 'Keyhole titanium implantologist & impacted wisdom tooth surgeon (Sample).' },
    ],
    plans: [
      { id: 'mem-ind', name: 'PearlCare Individual Annual Plan', priceInr: '₹1,499 / yr', perks: ['2 Free Checkups & Digital X-Rays', '1 Ultrasonic Scaling & Polishing', '20% Off RCT, Crowns & Fillings (Sample)'] },
      { id: 'mem-fam', name: 'PearlCare Family (Up to 4 Members)', priceInr: '₹3,999 / yr', badge: 'Best Value', perks: ['8 Checkups + Child Fluoride Shield', '4 Scaling Sessions Included', '25% Off All Restorative Care (Sample)'] },
      { id: 'mem-snr', name: 'Senior Citizen Denture & Gum Plan', priceInr: '₹2,499 / yr', perks: ['Quarterly Gum & Denture Fit Review', 'Free OPG X-Ray Once a Year', '30% Off Implant Overdentures (Sample)'] },
    ],
    branches: [
      { name: 'PearlCrest — Adyar, Chennai', address: 'LB Road, Adyar, Chennai 600020', phone: '+91 44 6100 2201', hours: 'Mon–Sun · 9:00 AM – 8:30 PM' },
      { name: 'PearlCrest — Indiranagar, Bengaluru', address: '100 Feet Road, Indiranagar, Bengaluru 560038', phone: '+91 80 6100 2202', hours: 'Mon–Sun · 9:30 AM – 8:30 PM' },
      { name: 'PearlCrest — Banjara Hills, Hyderabad', address: 'Road No. 12, Banjara Hills, Hyderabad 500034', phone: '+91 40 6100 2203', hours: 'Mon–Sat · 9:00 AM – 8:00 PM' },
    ],
  },

  'dental-clinic-dashboard': {
    id: 'dental-clinic-dashboard',
    brandName: 'DentGrid Clinical Network',
    tagline: 'Transparent Clinical Pricing & Digital Endodontic Chain (Sample)',
    helpline: '+91 80 7200 3300',
    specialFeature: 'cost-estimator',
    theme: {
      bg: '#F0FDFA',
      surface: '#FFFFFF',
      text: '#0F172A',
      muted: '#475569',
      primary: '#0D9488',
      accent: '#F59E0B',
      heroBg: '#111827',
      heroText: '#FFFFFF',
      border: '#CCFBF1',
      headingFont: "'Space Grotesk', system-ui, sans-serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      radius: 10,
    },
    images: DENTAL_IMAGES['dental-clinic-dashboard'],
    heroTitle: 'Know Your Exact Dental Estimate Before You Sit in the Chair.',
    heroSub:
      'Use our interactive Treatment Cost Estimator to combine procedures, view transparent sample INR totals, and book a free diagnostic consultation in one click.',
    whyChooseUs: [
      { title: 'Itemised Clinical Tariffs', desc: 'Uniform printed pricing across every city clinic.', imgKey: 'reception' },
      { title: 'Digital RVG & OPG Diagnostics', desc: 'Instant low-dose chairside radiography.', imgKey: 'xray' },
      { title: 'B-Class Vacuum Sterilisation', desc: 'Automated spore-tested autoclave protocols.', imgKey: 'sterilisation' },
    ],
    treatments: makeTreatments('DentGrid'),
    dentists: [
      { id: 'dg-d1', name: 'Dr. Karthikeya Hegde', role: 'Endodontics Director', qualifications: 'MDS (Endodontics)', experienceYears: 19, branch: 'Koramangala, Bengaluru', languages: ['English', 'Hindi'], timings: 'Mon–Sat · 9:30 AM – 6:30 PM', rating: 4.9, photoKey: 'doc1', slots: ['09:45 AM', '12:15 PM', '04:00 PM'], bio: 'Painless microscope root canal and retreatment specialist (Sample).' },
      { id: 'dg-d2', name: 'Dr. Anjali Venkatesh', role: 'Cosmetic Dentist', qualifications: 'MDS (Esthetic Dentistry)', experienceYears: 11, branch: 'Jayanagar, Bengaluru', languages: ['English', 'Tamil'], timings: 'Mon–Sat · 10:00 AM – 7:00 PM', rating: 4.8, photoKey: 'doc2', slots: ['10:30 AM', '02:30 PM', '05:30 PM'], bio: 'Minimally invasive ceramic veneers & teeth brightening expert (Sample).' },
      { id: 'dg-d3', name: 'Dr. Siddharth Bansal', role: 'Orthodontist', qualifications: 'MDS (Orthodontics)', experienceYears: 13, branch: 'Gurugram DLF Phase IV', languages: ['English', 'Hindi'], timings: 'Tue–Sun · 10:00 AM – 6:30 PM', rating: 4.9, photoKey: 'doc3', slots: ['11:00 AM', '03:00 PM', '05:00 PM'], bio: 'Digital self-ligating braces and aligner architect (Sample).' },
      { id: 'dg-d4', name: 'Dr. Meenakshi Iyer', role: 'Implant Prosthodontist', qualifications: 'MDS (Prosthodontics)', experienceYears: 15, branch: 'Koramangala, Bengaluru', languages: ['English', 'Tamil'], timings: 'Mon–Sat · 9:30 AM – 5:30 PM', rating: 4.9, photoKey: 'doc4', slots: ['10:00 AM', '01:00 PM', '04:15 PM'], bio: 'All-on-4 implant dentures and zirconia crown specialist (Sample).' },
    ],
    plans: [
      { id: 'dg-p1', name: 'Single Tooth Restorative Bundle', priceInr: '₹8,900', perks: ['Single-Sitting Root Canal', 'Digital RVG X-Rays', 'PFM Crown Included (Sample)'] },
      { id: 'dg-p2', name: 'Zirconia Crown Upgrade Bundle', priceInr: '₹12,900', badge: 'Popular', perks: ['Microscopic RCT', 'Metal-Free 3M Zirconia Crown', '5-Year Card Warranty (Sample)'] },
      { id: 'dg-p3', name: 'Full-Arch Implant Rehab', priceInr: '₹1,45,000', perks: ['4 Titanium Implants + CBCT', 'Temporary Fixed Bridge Same Week', 'Final Screw-Retained Arch (Sample)'] },
    ],
    branches: [
      { name: 'DentGrid — Koramangala, Bengaluru', address: '80 Feet Road, 4th Block, Bengaluru 560034', phone: '+91 80 7200 3301', hours: 'Mon–Sun · 9:00 AM – 9:00 PM' },
      { name: 'DentGrid — Jayanagar, Bengaluru', address: '11th Main, Jayanagar, Bengaluru 560011', phone: '+91 80 7200 3302', hours: 'Mon–Sat · 9:30 AM – 8:30 PM' },
      { name: 'DentGrid — DLF Phase IV, Gurugram', address: 'Galleria Market Rd, Gurugram 122009', phone: '+91 124 720 3303', hours: 'Mon–Sun · 10:00 AM – 8:30 PM' },
    ],
  },

  'dental-clinic-editorial': {
    id: 'dental-clinic-editorial',
    brandName: 'IvoryArch Cosmetic & Implant Studio',
    tagline: 'Boutique Smile Design & Guided Teledentistry · Mumbai & Pune (Sample)',
    helpline: '+91 22 4400 8800',
    specialFeature: 'online-consult-flow',
    theme: {
      bg: '#FAF7F2',
      surface: '#FFFFFF',
      text: '#292524',
      muted: '#57534E',
      primary: '#7C2D12',
      accent: '#D97706',
      heroBg: '#292524',
      heroText: '#FAF7F2',
      border: '#E7E5E4',
      headingFont: "'Playfair Display', Georgia, serif",
      bodyFont: "'DM Sans', system-ui, sans-serif",
      radius: 8,
    },
    images: DENTAL_IMAGES['dental-clinic-editorial'],
    heroTitle: 'Restorative Dentistry Designed Like Architecture.',
    heroSub:
      'Start from home with our 4-Step Online Dentist Consultation Flow — triage your dental concern, upload a sample photo note, and connect with our Mumbai prosthodontists.',
    whyChooseUs: [
      { title: 'Boutique Lounge Atmosphere', desc: 'Quiet acoustic suites and unhurried appointments.', imgKey: 'waitingArea' },
      { title: 'Digital Smile Mockups', desc: 'Preview tooth proportions before veneer prep.', imgKey: 'equipment' },
      { title: 'Strict Hospital Asepsis', desc: 'Single-use burs and Class-B steam cycles.', imgKey: 'sterilisation' },
    ],
    treatments: makeTreatments('IvoryArch'),
    dentists: [
      { id: 'ia-d1', name: 'Dr. Natasha Parekh', role: 'Smile Design Director', qualifications: 'MDS, AACD Member (Sample)', experienceYears: 17, branch: 'Bandra West, Mumbai', languages: ['English', 'Hindi'], timings: 'Mon–Sat · 10:00 AM – 6:30 PM', rating: 4.9, photoKey: 'doc1', slots: ['10:30 AM', '12:30 PM', '04:00 PM'], bio: 'Ultra-thin porcelain veneers and minimal-prep smile makeovers (Sample).' },
      { id: 'ia-d2', name: 'Dr. Cyrus Irani', role: 'Implant & Rehab Lead', qualifications: 'MDS (Prosthodontics)', experienceYears: 20, branch: 'Colaba, Mumbai', languages: ['English', 'Hindi'], timings: 'Mon–Fri · 9:30 AM – 5:30 PM', rating: 4.9, photoKey: 'doc2', slots: ['10:00 AM', '01:00 PM', '03:30 PM'], bio: 'Guided Swiss implants & digital occlusion reconstruction (Sample).' },
      { id: 'ia-d3', name: 'Dr. Shruti Kulkarni', role: 'Orthodontic Specialist', qualifications: 'MDS (Orthodontics)', experienceYears: 12, branch: 'Koregaon Park, Pune', languages: ['English', 'Hindi'], timings: 'Tue–Sat · 10:30 AM – 6:30 PM', rating: 4.8, photoKey: 'doc3', slots: ['11:00 AM', '02:30 PM', '05:00 PM'], bio: 'Adult discreet aligners and lingual orthodontics (Sample).' },
      { id: 'ia-d4', name: 'Dr. Kabir Malhotra', role: 'Endodontist', qualifications: 'MDS (Endodontics)', experienceYears: 11, branch: 'Bandra West, Mumbai', languages: ['English', 'Hindi'], timings: 'Mon–Sat · 9:30 AM – 6:00 PM', rating: 4.8, photoKey: 'doc4', slots: ['09:30 AM', '11:45 AM', '04:30 PM'], bio: 'Micro-endodontics and biomimetic tooth preservation (Sample).' },
    ],
    plans: [
      { id: 'ia-p1', name: 'Porcelain Veneer Smile Trio', priceInr: '₹42,000', perks: ['4 Hand-Layered E-max Veneers', 'Digital Mockup Trial Included', 'Laser Whitening of Lower Arch (Sample)'] },
      { id: 'ia-p2', name: 'IvoryArch Aligner Signature', priceInr: '₹68,000', badge: 'Editor Choice', perks: ['3D Intraoral Scan + Simulation', 'Full Aligner Set + Retainers', 'Bi-Monthly Video Check-Ins (Sample)'] },
      { id: 'ia-p3', name: 'Annual Studio Hygiene Pass', priceInr: '₹2,999 / yr', perks: ['2 Guided Biofilm Cleanings', 'Enamel Remineralisation Varnish', 'Priority Teledentist Access (Sample)'] },
    ],
    branches: [
      { name: 'IvoryArch — Bandra West, Mumbai', address: 'Pali Hill, Bandra West, Mumbai 400050', phone: '+91 22 4400 8801', hours: 'Mon–Sat · 10:00 AM – 8:00 PM' },
      { name: 'IvoryArch — Colaba, Mumbai', address: 'Arthur Bunder Rd, Colaba, Mumbai 400005', phone: '+91 22 4400 8802', hours: 'Mon–Fri · 9:30 AM – 7:00 PM' },
      { name: 'IvoryArch — Koregaon Park, Pune', address: 'Lane 7, Koregaon Park, Pune 411001', phone: '+91 20 4400 8803', hours: 'Tue–Sun · 10:00 AM – 8:00 PM' },
    ],
  },

  'dental-clinic-visual': {
    id: 'dental-clinic-visual',
    brandName: 'NovaBite Smile Studio & Ortho',
    tagline: 'Zero-Cost EMI Dentistry & Cashless Corporate Dental Partner (Sample)',
    helpline: '+91 11 5100 9900',
    specialFeature: 'emi-insurance',
    theme: {
      bg: '#F8FAFC',
      surface: '#FFFFFF',
      text: '#0F172A',
      muted: '#475569',
      primary: '#4F46E5',
      accent: '#10B981',
      heroBg: '#0B1120',
      heroText: '#FFFFFF',
      border: '#E2E8F0',
      headingFont: "'Outfit', system-ui, sans-serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      radius: 16,
    },
    images: DENTAL_IMAGES['dental-clinic-visual'],
    heroTitle: 'Aligners & Implants with Instant 0% EMI & Insurance Verification.',
    heroSub:
      'High-impact orthodontic and implant studio featuring an interactive EMI calculator and instant sample corporate/TPA dental coverage lookup.',
    whyChooseUs: [
      { title: 'Next-Gen Orthodontic Pods', desc: '3D optical scanners replace messy putty trays.', imgKey: 'dentalChair' },
      { title: 'Full Digital X-Ray Lab', desc: 'Low-dose panoramic OPG & cephalometric films.', imgKey: 'xray' },
      { title: 'Hospital-Grade Sterile Bays', desc: 'Autoclave tracking on every instrument cassette.', imgKey: 'sterilisation' },
    ],
    treatments: makeTreatments('NovaBite'),
    dentists: [
      { id: 'nb-d1', name: 'Dr. Tanya Oberoi', role: 'Chief Aligner Specialist', qualifications: 'MDS (Orthodontics)', experienceYears: 15, branch: 'South Ex II, New Delhi', languages: ['English', 'Hindi'], timings: 'Mon–Sun · 10:00 AM – 7:30 PM', rating: 4.9, photoKey: 'doc1', slots: ['10:15 AM', '01:00 PM', '05:00 PM'], bio: 'Over 2,400 clear aligner cases planned across Delhi NCR (Sample).' },
      { id: 'nb-d2', name: 'Dr. Nikhil Khanna', role: 'Senior Implantologist', qualifications: 'MDS (OMFS)', experienceYears: 17, branch: 'Sector 29, Gurugram', languages: ['English', 'Hindi'], timings: 'Mon–Sat · 9:30 AM – 6:30 PM', rating: 4.9, photoKey: 'doc2', slots: ['10:00 AM', '12:30 PM', '04:00 PM'], bio: 'Sinus lift, zygomatic implants, and guided surgery lead (Sample).' },
      { id: 'nb-d3', name: 'Dr. Pooja Chawla', role: 'Pediatric & Preventive Head', qualifications: 'MDS (Pedodontics)', experienceYears: 12, branch: 'South Ex II, New Delhi', languages: ['English', 'Hindi'], timings: 'Tue–Sun · 9:30 AM – 6:00 PM', rating: 4.9, photoKey: 'doc3', slots: ['10:00 AM', '11:30 AM', '03:30 PM'], bio: 'Anxiety-free children dentistry & preventive sealants (Sample).' },
      { id: 'nb-d4', name: 'Dr. Arvind Arora', role: 'Micro-Endodontist', qualifications: 'MDS (Endodontics)', experienceYears: 14, branch: 'Noida Sector 18', languages: ['English', 'Hindi'], timings: 'Mon–Sat · 10:00 AM – 7:00 PM', rating: 4.8, photoKey: 'doc4', slots: ['11:00 AM', '02:00 PM', '05:30 PM'], bio: 'Laser root canal disinfection & cracked tooth rescue (Sample).' },
    ],
    plans: [
      { id: 'nb-p1', name: 'Aligner 0% EMI Starter', priceInr: '₹4,833 / mo', badge: '0% EMI Demo', perks: ['12 Months × ₹4,833 (Sample)', '3D Scan + Retainers Included', 'Up to ₹12,000 Insurer OPD Cap (Sample)'] },
      { id: 'nb-p2', name: 'Titanium Implant Easy Plan', priceInr: '₹4,667 / mo', perks: ['6 Months × ₹4,667 (Sample)', 'CBCT Scan + Zirconia Crown', 'Corporate Wellness Receipt Provided'] },
      { id: 'nb-p3', name: 'Metro Smile Brightening', priceInr: '₹7,999', perks: ['3 Cycles Philips LED Whitening', 'Scaling + Stain Air-Polishing', 'Home Maintenance Pen (Sample)'] },
    ],
    branches: [
      { name: 'NovaBite — South Extension II, New Delhi', address: 'E-24, South Ex Part II, New Delhi 110049', phone: '+91 11 5100 9901', hours: 'Mon–Sun · 10:00 AM – 8:30 PM' },
      { name: 'NovaBite — Sector 29, Gurugram', address: 'SCO 44, Sector 29, Gurugram 122001', phone: '+91 124 510 9902', hours: 'Mon–Sun · 10:00 AM – 8:00 PM' },
      { name: 'NovaBite — Sector 18, Noida', address: 'G-14, Pocket J, Noida 201301', phone: '+91 120 510 9903', hours: 'Tue–Sun · 10:00 AM – 8:00 PM' },
    ],
  },

  'dental-clinic-app-style': {
    id: 'dental-clinic-app-style',
    brandName: 'SmilePulse Care Chain',
    tagline: 'Mobile-First Dental App & Overseas Dental Tourism Network (Sample)',
    helpline: '+91 80 8800 4400',
    specialFeature: 'smile-slider-overseas',
    theme: {
      bg: '#F0F9FF',
      surface: '#FFFFFF',
      text: '#0F172A',
      muted: '#475569',
      primary: '#0369A1',
      accent: '#059669',
      heroBg: '#0C4A6E',
      heroText: '#FFFFFF',
      border: '#BAE6FD',
      headingFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      bodyFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      radius: 18,
    },
    images: DENTAL_IMAGES['dental-clinic-app-style'],
    heroTitle: 'Drag to Compare Real Smile Results & Plan Dental Travel in Minutes.',
    heroSub:
      'Designed mobile-first for fast booking: slide Before/After transformations right on Home, or build your Overseas Dental Visit itinerary with airport pickup & stay days.',
    whyChooseUs: [
      { title: 'Warm Concierge Check-In', desc: 'Tablet onboarding in 60 seconds with transparent plans.', imgKey: 'reception' },
      { title: 'Express Digital Lab & Milling', desc: 'Same-day CAD/CAM crowns for short travel windows.', imgKey: 'equipment' },
      { title: 'Certified Autoclave Bays', desc: 'Visible central sterile room inside every clinic.', imgKey: 'sterilisation' },
    ],
    treatments: makeTreatments('SmilePulse'),
    dentists: [
      { id: 'sp-d1', name: 'Dr. Kavitha Ramanathan', role: 'Overseas Smile Lead', qualifications: 'MDS (Prosthodontics)', experienceYears: 19, branch: 'Whitefield, Bengaluru', languages: ['English', 'Tamil'], timings: 'Mon–Sat · 9:00 AM – 6:00 PM', rating: 4.9, photoKey: 'doc1', slots: ['09:30 AM', '11:30 AM', '03:30 PM'], bio: '5-day full-mouth crown & implant rehab specialist for NRI/overseas guests (Sample).' },
      { id: 'sp-d2', name: 'Dr. Arjun Nambiar', role: 'Implant & Oral Surgeon', qualifications: 'MDS (OMFS)', experienceYears: 16, branch: 'Kochi MG Road', languages: ['English', 'Hindi'], timings: 'Mon–Sat · 9:30 AM – 6:00 PM', rating: 4.9, photoKey: 'doc2', slots: ['10:00 AM', '01:00 PM', '04:30 PM'], bio: 'Guided immediate-loading implants & wisdom tooth care (Sample).' },
      { id: 'sp-d3', name: 'Dr. Riya Sen', role: 'Pediatric & Preventive Head', qualifications: 'MDS (Pedodontics)', experienceYears: 11, branch: 'Whitefield, Bengaluru', languages: ['English', 'Hindi'], timings: 'Tue–Sun · 10:00 AM – 6:30 PM', rating: 4.8, photoKey: 'doc3', slots: ['10:30 AM', '12:15 PM', '04:00 PM'], bio: 'Gentle kids cavities, myofunctional trainers & sealants (Sample).' },
      { id: 'sp-d4', name: 'Dr. Harish Shetty', role: 'Orthodontic Architect', qualifications: 'MDS (Orthodontics)', experienceYears: 14, branch: 'Anna Nagar, Chennai', languages: ['English', 'Tamil'], timings: 'Mon–Sat · 9:30 AM – 6:30 PM', rating: 4.9, photoKey: 'doc4', slots: ['10:00 AM', '02:00 PM', '05:00 PM'], bio: 'Remote-monitored aligners ideal for travelling professionals (Sample).' },
    ],
    plans: [
      { id: 'sp-p1', name: '7-Day Overseas Zirconia Smile', priceInr: '₹64,000', badge: 'Tourism Special', perks: ['6 Zirconia Crowns + Digital Scan', 'Airport Pickup & Return Included', '48-Hr Lab Turnaround (Sample)'] },
      { id: 'sp-p2', name: 'Dual-Trip Titanium Implant Plan', priceInr: '₹26,500', perks: ['Keyhole Implant + Temporary Tooth', 'Video Follow-Ups Abroad', 'Warranty Card Included (Sample)'] },
      { id: 'sp-p3', name: 'Family App Care Pack', priceInr: '₹3,299 / yr', perks: ['Unlimited App Tele-Checks', '4 Cleanings + 2 Digital X-Rays', 'Zero Waiting Lounge Guarantee (Sample)'] },
    ],
    branches: [
      { name: 'SmilePulse — Whitefield, Bengaluru', address: 'ITPL Main Rd, Whitefield, Bengaluru 560066', phone: '+91 80 8800 4401', hours: 'Mon–Sun · 8:30 AM – 9:00 PM' },
      { name: 'SmilePulse — Anna Nagar, Chennai', address: '2nd Avenue, Anna Nagar, Chennai 600040', phone: '+91 44 8800 4402', hours: 'Mon–Sun · 9:00 AM – 8:30 PM' },
      { name: 'SmilePulse — MG Road, Kochi', address: 'Ravipuram, MG Road, Kochi 682016', phone: '+91 484 880 4403', hours: 'Mon–Sat · 9:00 AM – 8:00 PM' },
    ],
  },
};
