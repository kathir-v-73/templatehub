import { T2_IMAGES } from './suryaImages';

export type SuryaPageId =
  | 'home'
  | 'about'
  | 'specialties'
  | 'specialty-detail'
  | 'doctors'
  | 'doctor-profile'
  | 'appointments'
  | 'video-consult'
  | 'packages'
  | 'portal'
  | 'international'
  | 'emergency';

export interface SuryaDoctor {
  id: string;
  name: string;
  specialty: string;
  specialtyId: string;
  qualifications: string;
  experienceYears: number;
  campus: string;
  languages: string[];
  timings: string;
  consultationFee: string;
  rating: number;
  reviewsCount: number;
  photo: string;
  bio: string;
  slots: string[];
}

export interface SuryaSpecialty {
  id: string;
  name: string;
  tagline: string;
  image: string;
  conditions: string[];
  treatments: string[];
  opdHours: string;
  faqs: { q: string; a: string }[];
}

export interface SuryaPackage {
  id: string;
  name: string;
  priceInr: string;
  originalInr: string;
  testsCount: number;
  fasting: string;
  recommendedFor: string;
  inclusions: string[];
}

export const SURYA_KEY_NUMBERS = [
  { label: 'Active ICU & Ward Beds (Sample)', value: '1,450+', code: 'BEDS-NET' },
  { label: 'Senior Specialists (Sample)', value: '380+', code: 'MD-TEAM' },
  { label: 'Robotic & Cath Labs (Sample)', value: '28', code: 'OT-SUITE' },
  { label: 'Emergency Response Target', value: '< 12 min', code: 'EMS-1066' },
];

export const SURYA_SPECIALTIES: SuryaSpecialty[] = [
  {
    id: 'cardiac',
    name: 'Cardiac Sciences',
    tagline: 'Interventional cardiology, TAVR, electrophysiology, and minimally invasive bypass.',
    image: T2_IMAGES.specCardiac,
    opdHours: 'Mon–Sat · 08:30 AM – 06:30 PM',
    conditions: ['Coronary Artery Disease', 'Heart Valve Stenosis', 'Atrial Fibrillation', 'Heart Failure'],
    treatments: ['Primary Angioplasty (24×7)', 'Robotic CABG', 'Pacemaker & ICD Implant', 'TAVR Valve Replacement'],
    faqs: [
      { q: 'Is 24×7 primary angioplasty available?', a: 'Yes, our Cath Lab team operates round-the-clock for acute chest pain emergencies (Sample).' },
      { q: 'Do you accept cashless insurance?', a: 'Sample tie-ups with major TPA and corporate health insurers are supported at billing.' },
    ],
  },
  {
    id: 'neuro',
    name: 'Neurosciences',
    tagline: 'Stroke thrombolysis unit, epilepsy monitoring, and awake cranial microsurgery.',
    image: T2_IMAGES.specNeuro,
    opdHours: 'Mon–Sat · 09:00 AM – 05:30 PM',
    conditions: ['Acute Ischemic Stroke', 'Epilepsy & Seizures', 'Brain Tumours', 'Cervical Disc Herniation'],
    treatments: ['Mechanical Thrombectomy', 'Deep Brain Stimulation', 'Endoscopic Spine Surgery', 'Neuro-Rehabilitation'],
    faqs: [
      { q: 'What is the golden window for stroke care?', a: 'Immediate CT/MRI triage within 15 minutes of arrival enables clot-busting therapy (Sample).' },
    ],
  },
  {
    id: 'ortho',
    name: 'Orthopaedics & Joint Replacement',
    tagline: 'Robotic knee & hip arthroplasty, sports ligament repair, and spine reconstruction.',
    image: T2_IMAGES.specOrtho,
    opdHours: 'Mon–Sat · 09:00 AM – 06:00 PM',
    conditions: ['Osteoarthritis', 'ACL & Meniscus Tears', 'Scoliosis', 'Complex Trauma Fractures'],
    treatments: ['Robotic Total Knee Replacement', 'Arthroscopic ACL Reconstruction', 'Minimally Invasive Spine Fusion'],
    faqs: [
      { q: 'How soon can patients walk after robotic knee surgery?', a: 'Most patients begin assisted standing within 24 hours under physiotherapy guidance (Sample).' },
    ],
  },
  {
    id: 'onco',
    name: 'Oncology Institute',
    tagline: 'Multidisciplinary tumour board, precision radiotherapy, and bone marrow transplant.',
    image: T2_IMAGES.specOnco,
    opdHours: 'Mon–Sat · 08:30 AM – 05:00 PM',
    conditions: ['Breast & Lung Oncology', 'GI & Hepatobiliary Cancers', 'Haematological Malignancies'],
    treatments: ['IMRT / IGRT Radiotherapy', 'Targeted Immunotherapy', 'Day-Care Chemotherapy Suite'],
    faqs: [
      { q: 'Do complex cases get a tumour board review?', a: 'Yes, medical, surgical, and radiation oncologists review cases jointly every week (Sample).' },
    ],
  },
  {
    id: 'gastro',
    name: 'Gastroenterology & Hepatology',
    tagline: 'Advanced ERCP, endoscopic ultrasound, and liver transplant ICU.',
    image: T2_IMAGES.specGastro,
    opdHours: 'Mon–Sat · 09:00 AM – 06:00 PM',
    conditions: ['Fatty Liver & Cirrhosis', 'Gallstones & Pancreatitis', 'IBD & Ulcers'],
    treatments: ['Therapeutic Endoscopy & ERCP', 'Laparoscopic Hepatectomy', 'Bariatric Metabolic Surgery'],
    faqs: [
      { q: 'Are same-day endoscopy slots available?', a: 'Morning fasting slots can be booked online or via the OPD desk (Sample).' },
    ],
  },
  {
    id: 'renal',
    name: 'Nephrology & Urology',
    tagline: 'High-flux haemodialysis bays, laser stone removal, and renal transplant.',
    image: T2_IMAGES.specRenal,
    opdHours: 'Mon–Sat · 08:30 AM – 05:30 PM',
    conditions: ['Chronic Kidney Disease', 'Renal Calculi (Stones)', 'Prostate Enlargement'],
    treatments: ['RIRS Laser Lithotripsy', 'Robotic Partial Nephrectomy', '24-Bay Dialysis Unit'],
    faqs: [
      { q: 'Is nocturnal dialysis offered?', a: 'Yes, evening and overnight monitored dialysis shifts are scheduled for working patients (Sample).' },
    ],
  },
  {
    id: 'women-child',
    name: 'Women & Child Care',
    tagline: 'High-risk obstetrics, Level-III NICU, fetal medicine, and paediatric surgery.',
    image: T2_IMAGES.specWomenChild,
    opdHours: 'Mon–Sun · 08:30 AM – 07:00 PM',
    conditions: ['High-Risk Pregnancy', 'Neonatal Intensive Care', 'Paediatric Asthma & Allergies'],
    treatments: ['LDR Birthing Suites', 'Level-III NICU Ventilation', 'Paediatric Vaccination Clinic'],
    faqs: [
      { q: 'Are NICU specialists available 24×7?', a: 'Yes, neonatologists and paediatricians staff the unit round-the-clock (Sample).' },
    ],
  },
  {
    id: 'emergency',
    name: 'Emergency & Critical Care',
    tagline: 'Level-1 trauma bays, poison control, and GPS-tracked ACLS ambulance fleet.',
    image: T2_IMAGES.specEmergency,
    opdHours: 'Open 24 Hours · 365 Days',
    conditions: ['Polytrauma & Road Accidents', 'Acute Chest Pain', 'Respiratory Distress'],
    treatments: ['Rapid Triage Bay', 'ECMO & Ventilator ICU', 'Bedside Point-of-Care Ultrasound'],
    faqs: [
      { q: 'How do I request an ambulance?', a: 'Call 1066 or use the simulated dispatch request on our Emergency page (Sample).' },
    ],
  },
];

export const SURYA_DOCTORS: SuryaDoctor[] = [
  {
    id: 'dr-karthik',
    name: 'Dr. Karthik Subramanian',
    specialty: 'Cardiac Sciences',
    specialtyId: 'cardiac',
    qualifications: 'MD, DM (Cardiology), FACC',
    experienceYears: 21,
    campus: 'Chennai Flagship Campus',
    languages: ['English', 'Tamil'],
    timings: 'Mon–Sat · 09:30 AM – 01:30 PM',
    consultationFee: '₹1,000 (Sample)',
    rating: 4.9,
    reviewsCount: 412,
    photo: T2_IMAGES.doc1,
    bio: 'Lead interventional cardiologist specialising in complex bifurcation angioplasty and structural heart valve interventions (Sample Profile).',
    slots: ['09:30 AM', '10:15 AM', '11:30 AM', '04:00 PM'],
  },
  {
    id: 'dr-ananya',
    name: 'Dr. Ananya Deshmukh',
    specialty: 'Neurosciences',
    specialtyId: 'neuro',
    qualifications: 'MBBS, MCh (Neurosurgery)',
    experienceYears: 16,
    campus: 'Bengaluru Whitefield',
    languages: ['English', 'Hindi'],
    timings: 'Mon–Fri · 10:00 AM – 04:00 PM',
    consultationFee: '₹1,200 (Sample)',
    rating: 4.9,
    reviewsCount: 298,
    photo: T2_IMAGES.doc2,
    bio: 'Senior neurosurgeon focused on minimally invasive skull-base surgery and acute stroke intervention (Sample Profile).',
    slots: ['10:00 AM', '11:00 AM', '02:30 PM', '03:45 PM'],
  },
  {
    id: 'dr-vignesh',
    name: 'Dr. Vigneshwaran R.',
    specialty: 'Orthopaedics & Joint Replacement',
    specialtyId: 'ortho',
    qualifications: 'MS (Ortho), Fellowship Robotic Arthroplasty',
    experienceYears: 14,
    campus: 'Chennai Flagship Campus',
    languages: ['English', 'Tamil', 'Hindi'],
    timings: 'Mon–Sat · 10:30 AM – 05:00 PM',
    consultationFee: '₹900 (Sample)',
    rating: 4.8,
    reviewsCount: 356,
    photo: T2_IMAGES.doc3,
    bio: 'Robotic knee and hip replacement surgeon with sports arthroscopy expertise (Sample Profile).',
    slots: ['10:30 AM', '12:00 PM', '03:00 PM', '04:30 PM'],
  },
  {
    id: 'dr-meera',
    name: 'Dr. Meera Krishnan',
    specialty: 'Oncology Institute',
    specialtyId: 'onco',
    qualifications: 'MD, DM (Medical Oncology)',
    experienceYears: 18,
    campus: 'Hyderabad Jubilee Hills',
    languages: ['English', 'Tamil', 'Hindi'],
    timings: 'Tue–Sat · 09:00 AM – 03:30 PM',
    consultationFee: '₹1,100 (Sample)',
    rating: 4.9,
    reviewsCount: 245,
    photo: T2_IMAGES.doc4,
    bio: 'Medical oncologist leading precision immunotherapy and multidisciplinary tumour board clinics (Sample Profile).',
    slots: ['09:15 AM', '10:45 AM', '01:30 PM', '03:00 PM'],
  },
  {
    id: 'dr-siddharth',
    name: 'Dr. Siddharth Nair',
    specialty: 'Gastroenterology & Hepatology',
    specialtyId: 'gastro',
    qualifications: 'MD, DM (Gastroenterology)',
    experienceYears: 13,
    campus: 'Bengaluru Whitefield',
    languages: ['English', 'Hindi'],
    timings: 'Mon–Sat · 08:30 AM – 02:00 PM',
    consultationFee: '₹850 (Sample)',
    rating: 4.8,
    reviewsCount: 189,
    photo: T2_IMAGES.doc5,
    bio: 'Therapeutic endoscopist specialising in ERCP, EUS, and fatty liver clinics (Sample Profile).',
    slots: ['08:45 AM', '10:00 AM', '11:45 AM', '01:15 PM'],
  },
  {
    id: 'dr-kavitha',
    name: 'Dr. Kavitha Venkat',
    specialty: 'Women & Child Care',
    specialtyId: 'women-child',
    qualifications: 'MD (OBG), DNB, FMAS',
    experienceYears: 19,
    campus: 'Chennai Flagship Campus',
    languages: ['English', 'Tamil'],
    timings: 'Mon–Sat · 09:00 AM – 04:30 PM',
    consultationFee: '₹950 (Sample)',
    rating: 4.9,
    reviewsCount: 470,
    photo: T2_IMAGES.doc6,
    bio: 'Senior obstetrician & laparoscopic gynaecologist overseeing high-risk maternity and fetal care (Sample Profile).',
    slots: ['09:30 AM', '11:15 AM', '02:00 PM', '04:00 PM'],
  },
];

export const SURYA_PACKAGES: SuryaPackage[] = [
  {
    id: 'pkg-essential',
    name: 'SuryaMed Essential Wellness',
    priceInr: '₹2,499',
    originalInr: '₹3,900',
    testsCount: 42,
    fasting: '10–12 hrs fasting',
    recommendedFor: 'Adults 20–35 yrs · Annual Baseline',
    inclusions: ['CBC & ESR', 'Fasting Blood Sugar & HbA1c', 'Lipid Profile', 'Liver & Kidney Panel', 'ECG & Physician Review'],
  },
  {
    id: 'pkg-executive',
    name: 'Executive Cardiac & Metabolic',
    priceInr: '₹5,999',
    originalInr: '₹8,500',
    testsCount: 68,
    fasting: '12 hrs fasting',
    recommendedFor: 'Adults 35+ yrs · Stress & Heart Screening',
    inclusions: ['All Essential Tests', '2D Echo & TMT', 'Thyroid (TSH, T3, T4)', 'Vitamin D & B12', 'Ultrasound Abdomen', 'Cardiologist Consult'],
  },
  {
    id: 'pkg-senior',
    name: 'Senior Citizen Comprehensive',
    priceInr: '₹7,499',
    originalInr: '₹10,800',
    testsCount: 84,
    fasting: '12 hrs fasting',
    recommendedFor: 'Adults 60+ yrs · Complete Preventive',
    inclusions: ['Cardiac & Echo Panel', 'Bone Mineral Density (DEXA)', 'PSA / Pap Screening', 'Pulmonary Function Test', 'Dietitian & Geriatric Review'],
  },
];

export const SURYA_STORIES = [
  {
    id: 'story-1',
    patient: 'Raghavan M., 58 (Sample Story)',
    department: 'Cardiac Sciences',
    photo: T2_IMAGES.patientStory1,
    quote:
      'From emergency 1066 triage to the Cath Lab in under 18 minutes—the Tamil-speaking care coordinator kept my family calm throughout.',
  },
  {
    id: 'story-2',
    patient: 'Priya S., 42 (Sample Story)',
    department: 'Orthopaedics',
    photo: T2_IMAGES.patientStory2,
    quote:
      'Robotic knee rehabilitation had me walking the corridor the very next morning with clear multilingual discharge instructions.',
  },
];

export const SURYA_FAQS = [
  {
    q: 'Are the doctors, prices, and hospital metrics real?',
    a: 'No. All doctor profiles, INR package prices, bed counts, reviews, and accreditations shown here are Sample Data for demonstration.',
  },
  {
    q: 'How does the English / Tamil / Hindi language switcher work?',
    a: 'Click EN, தமிழ், or हिन्दी in the top bar to switch the interface language immediately; your choice is saved in localStorage.',
  },
  {
    q: 'Are payments or medical records transmitted to a server?',
    a: 'No. Bookings, video consults, ambulance requests, and portal actions are simulated locally in your browser.',
  },
];

export const SURYA_LOCATIONS = [
  {
    id: 'loc-chennai',
    name: 'SuryaMed Flagship — Greams Road, Chennai',
    beds: '650 Beds (Sample)',
    phone: '+91 44 4800 1066',
    hours: '24×7 Emergency · OPD 8:00 AM – 8:00 PM',
    address: 'No. 42, Greams Lane, Thousand Lights, Chennai 600006',
  },
  {
    id: 'loc-blr',
    name: 'SuryaMed — Whitefield, Bengaluru',
    beds: '450 Beds (Sample)',
    phone: '+91 80 4900 1066',
    hours: '24×7 Emergency · OPD 8:30 AM – 7:30 PM',
    address: 'ITPL Main Road, Brookefield, Bengaluru 560066',
  },
  {
    id: 'loc-hyd',
    name: 'SuryaMed — Jubilee Hills, Hyderabad',
    beds: '350 Beds (Sample)',
    phone: '+91 40 4700 1066',
    hours: '24×7 Emergency · OPD 8:30 AM – 7:30 PM',
    address: 'Road No. 36, Jubilee Hills, Hyderabad 500033',
  },
];

export const SURYA_PORTAL_DATA = {
  patientName: 'Arvind Kumar (Sample Patient)',
  uhid: 'SMH-2026-08491',
  reports: [
    { id: 'r1', title: 'Complete Blood Count & HbA1c', date: '24 Dec 2026', status: 'Normal · Verified (Sample)' },
    { id: 'r2', title: 'Lipid Profile & Liver Function', date: '18 Dec 2026', status: 'Review Ready (Sample)' },
    { id: 'r3', title: '2D Echocardiogram Summary', date: '10 Dec 2026', status: 'LVEF 60% · Normal (Sample)' },
  ],
  prescriptions: [
    { id: 'p1', doctor: 'Dr. Karthik Subramanian', date: '24 Dec 2026', summary: 'Atorvastatin 10mg (0-0-1), Aspirin 75mg (0-1-0) — Sample Rx' },
    { id: 'p2', doctor: 'Dr. Siddharth Nair', date: '12 Dec 2026', summary: 'Pantoprazole 40mg (1-0-0 BF) — Sample Rx' },
  ],
  bills: [
    { id: 'b1', item: 'Executive Cardiac & Metabolic Package', amount: '₹5,999', status: 'Paid (Demo)' },
    { id: 'b2', item: 'OPD Cardiology Consultation', amount: '₹1,000', status: 'Pending Demo Settlement' },
  ],
};
