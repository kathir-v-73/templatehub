import { T1_IMAGES } from './apexImages';

export type ApexPageId =
  | 'home'
  | 'about'
  | 'specialties'
  | 'specialty-detail'
  | 'find-doctor'
  | 'doctor-profile'
  | 'appointments'
  | 'virtual-visits'
  | 'health-packages'
  | 'myhealth'
  | 'international'
  | 'emergency-contact';

export interface ApexDoctor {
  id: string;
  name: string;
  credentials: string;
  experience: string;
  specialty: string;
  departmentId: string;
  locationId: string;
  locationName: string;
  rating: number;
  reviewCount: number;
  languages: string[];
  gender: 'Female' | 'Male';
  virtualVisit: boolean;
  nextAvailable: string;
  availableTimes: string[];
  qualifications: string[];
  bio: string;
  image: string;
}

export interface ApexLocation {
  id: string;
  name: string;
  type: 'Main Campus' | 'Regional Hospital' | 'Outpatient Center' | 'Express Care';
  address: string;
  city: string;
  distanceMiles: number;
  phone: string;
  hours: string;
  services: string[];
  parking: string;
  directions: string;
  visitorGuide: string;
  mapX: number;
  mapY: number;
}

export interface ApexDepartment {
  id: string;
  name: string;
  letter: string;
  summary: string;
  phone: string;
  image: string;
  conditions: string[];
  treatments: string[];
  highlights: string[];
  faqs: { q: string; a: string }[];
}

export interface ApexHealthPackage {
  id: string;
  name: string;
  priceInr: string;
  testsCount: number;
  fasting: string;
  recommendedFor: string;
  highlighted?: boolean;
  inclusions: string[];
}

export interface ApexPrismEvent {
  id: string;
  date: string;
  type: 'Lab Report' | 'Prescription' | 'Imaging' | 'Consultation' | 'Vaccination';
  title: string;
  doctor: string;
  summary: string;
  status: string;
}

export interface ApexAppointment {
  id: string;
  department: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  visitType: 'In-Person' | 'Video';
  patientName: string;
  reason: string;
  status: 'Confirmed' | 'Checked In' | 'Rescheduled' | 'Cancelled';
}

export const APEX_DOCTORS: ApexDoctor[] = [
  {
    id: 'dr-elena-rostova',
    name: 'Dr. Ananya Deshmukh',
    credentials: 'MD, DM (Cardiology)',
    experience: '18 Years Experience',
    specialty: 'Cardiology',
    departmentId: 'cardiology',
    locationId: 'main-campus',
    locationName: 'Apex Flagship Hospital, Bengaluru',
    rating: 4.9,
    reviewCount: 284,
    languages: ['English', 'Hindi', 'Kannada'],
    gender: 'Female',
    virtualVisit: true,
    nextAvailable: 'Today, 2:30 PM',
    availableTimes: ['09:30 AM', '11:00 AM', '02:30 PM', '04:15 PM'],
    qualifications: ['MD (Internal Medicine), AIIMS New Delhi', 'DM Cardiology, CMC Vellore', 'Fellowship in Structural Heart Repair'],
    bio: 'Senior Interventional Cardiologist specializing in complex angioplasty, TAVI valve repair, and preventive heart care.',
    image: T1_IMAGES.doc1,
  },
  {
    id: 'dr-marcus-chen',
    name: 'Dr. Vikramaditya Rao',
    credentials: 'MD, DM (Neurology)',
    experience: '15 Years Experience',
    specialty: 'Neurology',
    departmentId: 'neurology',
    locationId: 'main-campus',
    locationName: 'Apex Flagship Hospital, Bengaluru',
    rating: 4.8,
    reviewCount: 196,
    languages: ['English', 'Telugu', 'Hindi'],
    gender: 'Male',
    virtualVisit: true,
    nextAvailable: 'Tomorrow, 10:00 AM',
    availableTimes: ['10:00 AM', '01:30 PM', '03:45 PM'],
    qualifications: ['MD, PGIMER Chandigarh', 'DM Neurology, NIMHANS Bengaluru', 'Stroke & Neuro-Intervention Cert.'],
    bio: 'Leads 24/7 rapid stroke thrombolysis, epilepsy monitoring, and complex migraine therapeutics.',
    image: T1_IMAGES.doc2,
  },
  {
    id: 'dr-priya-nair',
    name: 'Dr. Meenakshi Iyer',
    credentials: 'MS (Ortho), MCh',
    experience: '14 Years Experience',
    specialty: 'Orthopedics',
    departmentId: 'orthopedics',
    locationId: 'westside-clinic',
    locationName: 'Apex Whitefield Specialty Clinic',
    rating: 4.9,
    reviewCount: 231,
    languages: ['English', 'Tamil', 'Malayalam'],
    gender: 'Female',
    virtualVisit: false,
    nextAvailable: 'Tomorrow, 9:00 AM',
    availableTimes: ['09:00 AM', '11:30 AM', '02:00 PM'],
    qualifications: ['MS Orthopedics, Madras Medical College', 'Robotic Joint Arthroplasty Fellowship, Munich'],
    bio: 'Focuses on robotic-assisted knee/hip preservation and minimally invasive sports ligament reconstruction.',
    image: T1_IMAGES.doc3,
  },
  {
    id: 'dr-david-okafor',
    name: 'Dr. Arvind Krishnan',
    credentials: 'MD, FIAP (Pediatrics)',
    experience: '16 Years Experience',
    specialty: 'Pediatrics',
    departmentId: 'pediatrics',
    locationId: 'north-regional',
    locationName: 'Apex Chennai Regional Hospital',
    rating: 5.0,
    reviewCount: 312,
    languages: ['English', 'Tamil', 'Hindi'],
    gender: 'Male',
    virtualVisit: true,
    nextAvailable: 'Today, 4:00 PM',
    availableTimes: ['08:30 AM', '10:30 AM', '04:00 PM'],
    qualifications: ['MD Pediatrics, JIPMER Puducherry', 'Fellow, Indian Academy of Pediatrics'],
    bio: 'Dedicated to newborn wellness, pediatric respiratory allergy, and childhood immunization schedules.',
    image: T1_IMAGES.doc4,
  },
  {
    id: 'dr-sofia-alvarez',
    name: 'Dr. Kavita Kulkarni',
    credentials: 'MD (Internal Medicine)',
    experience: '11 Years Experience',
    specialty: 'Primary Care',
    departmentId: 'primary-care',
    locationId: 'express-downtown',
    locationName: 'Apex Indiranagar Express Care',
    rating: 4.7,
    reviewCount: 175,
    languages: ['English', 'Hindi', 'Marathi'],
    gender: 'Female',
    virtualVisit: true,
    nextAvailable: 'Today, 1:15 PM',
    availableTimes: ['09:00 AM', '01:15 PM', '03:00 PM', '05:00 PM'],
    qualifications: ['MD General Medicine, KEM Mumbai', 'PGDip Diabetes & Preventive Care'],
    bio: 'Provides comprehensive adult primary care, diabetes reversal programs, and executive health reviews.',
    image: T1_IMAGES.doc5,
  },
  {
    id: 'dr-liam-kerr',
    name: 'Dr.Siddharth Menon',
    credentials: 'MD, DM (Medical Oncology)',
    experience: '17 Years Experience',
    specialty: 'Oncology',
    departmentId: 'oncology',
    locationId: 'main-campus',
    locationName: 'Apex Flagship Hospital, Bengaluru',
    rating: 4.9,
    reviewCount: 148,
    languages: ['English', 'Malayalam', 'Hindi'],
    gender: 'Male',
    virtualVisit: true,
    nextAvailable: 'In 2 Days, 11:00 AM',
    availableTimes: ['11:00 AM', '02:00 PM'],
    qualifications: ['DM Medical Oncology, Tata Memorial Hospital', 'Precision Immunotherapy Lead'],
    bio: 'Leads targeted precision oncology, tumor-board reviews, and gentle day-care infusion protocols.',
    image: T1_IMAGES.doc6,
  },
];

export const APEX_DEPARTMENTS: ApexDepartment[] = [
  {
    id: 'cardiology',
    name: 'Cardiology & Heart Institute',
    letter: 'C',
    summary: '24/7 Cath Labs, TAVI valve repair, electrophysiology, and preventive cardiac care.',
    phone: '+91 80 4000 1066',
    image: T1_IMAGES.specCardiology,
    conditions: ['Coronary Artery Disease', 'Heart Valve Stenosis', 'Arrhythmia & Atrial Fibrillation', 'Resistant Hypertension'],
    treatments: ['Primary Angioplasty (< 30 min Door-to-Balloon)', 'Minimally Invasive Valve Replacement (TAVI)', '3D Cardiac Mapping & Ablation'],
    highlights: ['99.1% Procedure Success (Sample Data)', '24/7 Cath Lab Ready'],
    faqs: [{ q: 'Do I need a referral for a Cardiology consult?', a: 'No, you can book directly online or walk in for same-day ECG and echo.' }],
  },
  {
    id: 'neurology',
    name: 'Neurology & Spine Center',
    letter: 'N',
    summary: 'Stroke ICU, epilepsy monitoring, neuro-navigation spine surgery, and migraine care.',
    phone: '+91 80 4000 1067',
    image: T1_IMAGES.specNeurology,
    conditions: ['Acute Ischemic Stroke', 'Cervical & Lumbar Disc Herniation', 'Refractory Migraine', 'Epilepsy'],
    treatments: ['24/7 Mechanical Thrombectomy', 'Microscopic Keyhole Spine Decompression', 'Targeted CGRP Migraine Therapy'],
    highlights: ['3T Silent Neuro-MRI', 'Dedicated Stroke ICU'],
    faqs: [{ q: 'How fast is emergency stroke triage?', a: 'Our Code Stroke team targets CT scan within 12 minutes of ER arrival.' }],
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics & Joint Replacement',
    letter: 'O',
    summary: 'Robotic knee & hip replacement, sports arthroscopy, and physiotherapy.',
    phone: '+91 80 4000 1068',
    image: T1_IMAGES.specOrthopedics,
    conditions: ['Osteoarthritis (Knee & Hip)', 'ACL / Meniscus Tears', 'Rotator Cuff Injury', 'Sports Fractures'],
    treatments: ['Robotic Sub-Millimeter Knee Replacement', 'All-Inside Arthroscopic ACL Repair', 'Fast-Track Day-3 Ambulation'],
    highlights: ['Walk Within 24h Post-Op (Sample)', 'Robotic Precision'],
    faqs: [{ q: 'How long is hospital stay after knee replacement?', a: 'Most patients walk with support the next morning and discharge in 3–4 days.' }],
  },
  {
    id: 'oncology',
    name: 'Oncology & Cancer Care',
    letter: 'O',
    summary: 'Multidisciplinary tumor board, precision immunotherapy, and radiation oncology.',
    phone: '+91 80 4000 1069',
    image: T1_IMAGES.specOncology,
    conditions: ['Breast & Gynecologic Cancers', 'Thoracic & GI Tumors', 'Hematologic Malignancies'],
    treatments: ['Next-Gen Genomic Tumor Profiling', 'Day-Care Targeted Immunotherapy', 'IGRT / VMAT Precision Radiation'],
    highlights: ['Dedicated Nurse Navigators', 'Weekly Tumor Board'],
    faqs: [{ q: 'Can overseas patients get a second opinion first?', a: 'Yes, upload scan summaries on our International Patients page for a 72h tumor-board review.' }],
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics & Neonatology',
    letter: 'P',
    summary: 'Level-III NICU, pediatric allergy/asthma clinic, and child vaccination center.',
    phone: '+91 80 4000 1070',
    image: T1_IMAGES.specPediatrics,
    conditions: ['Neonatal Prematurity', 'Childhood Asthma & Allergies', 'Pediatric Fevers & Infections'],
    treatments: ['Level-III Neonatal Intensive Care', 'Painless Immunization Clinic', 'Pediatric Pulmonology'],
    highlights: ['24/7 Pediatric ER', 'Child-Friendly Wards'],
    faqs: [{ q: 'Are weekend immunization slots available?', a: 'Yes, Saturday & Sunday morning slots are open from 8:30 AM to 1:00 PM.' }],
  },
  {
    id: 'dermatology',
    name: 'Dermatology & Skin Sciences',
    letter: 'D',
    summary: 'Clinical dermatology, pediatric eczema, dermoscopy, and laser skin care.',
    phone: '+91 80 4000 1071',
    image: T1_IMAGES.specDermatology,
    conditions: ['Atopic Dermatitis & Psoriasis', 'Acne & Scarring', 'Hair & Scalp Disorders'],
    treatments: ['Biologic Immunomodulators', 'Digital Mole Mapping', 'Medical Laser Therapy'],
    highlights: ['Teledermatology Follow-Ups', 'Patch Allergy Lab'],
    faqs: [{ q: 'Can I book a video consult for skin rashes?', a: 'Yes, upload clear daylight photos during your Video Consultation booking.' }],
  },
  {
    id: 'emergency',
    name: 'Emergency & Trauma (24/7)',
    letter: 'E',
    summary: 'Level-1 Trauma bays, ACLS cardiac ambulances, and rapid triage.',
    phone: '1066 / +91 80 4000 1911',
    image: T1_IMAGES.specEmergency,
    conditions: ['Polytrauma & Road Accidents', 'Chest Pain & Cardiac Arrest', 'Acute Stroke & Seizures'],
    treatments: ['GPS-Tracked ACLS Ambulance Dispatch', 'Point-of-Care Bedside Ultrasound', '24/7 Trauma Surgical Team'],
    highlights: ['< 4 Min Triage (Sample Data)', '1066 Helpline'],
    faqs: [{ q: 'How do I request an ambulance?', a: 'Call 1066 or use the Emergency & Contact page for instant GPS dispatch simulation.' }],
  },
  {
    id: 'primary-care',
    name: 'Preventive & Internal Medicine',
    letter: 'P',
    summary: 'Master health checkups, diabetes & thyroid management, and senior wellness.',
    phone: '+91 80 4000 1072',
    image: T1_IMAGES.specPrimaryCare,
    conditions: ['Type 2 Diabetes & Metabolic Syndrome', 'Hypothyroidism', 'Seasonal Viral Fevers'],
    treatments: ['Same-Day Master Health Checkups', 'Continuous Glucose Monitoring', 'Adult Vaccination'],
    highlights: ['Reports in 6 Hours (Sample)', 'Evening Clinics'],
    faqs: [{ q: 'Is fasting required for preventive packages?', a: 'Yes, 10–12 hours overnight water-only fasting is recommended before morning blood draw.' }],
  },
];

export const APEX_HEALTH_PACKAGES: ApexHealthPackage[] = [
  {
    id: 'pkg-basic',
    name: 'Apex Essential Wellness Check',
    priceInr: '₹ 1,999 (Sample)',
    testsCount: 42,
    fasting: '10 Hours Fasting',
    recommendedFor: 'Annual baseline for adults 20–35 yrs',
    inclusions: ['Complete Blood Count (CBC)', 'Fasting Blood Sugar & HbA1c', 'Lipid Profile', 'Liver & Kidney Function', 'Physician Consultation'],
  },
  {
    id: 'pkg-master',
    name: 'Apex Comprehensive Master Health',
    priceInr: '₹ 4,499 (Sample)',
    testsCount: 74,
    fasting: '12 Hours Fasting',
    recommendedFor: 'Complete preventive screen for adults 35+',
    highlighted: true,
    inclusions: ['All 42 Essential Tests', 'Thyroid Complete (T3, T4, TSH)', 'Vitamin D & Vitamin B12', 'ECG + Chest X-Ray + Ultrasound Abdomen', 'Dietitian + Senior Physician Review'],
  },
  {
    id: 'pkg-cardiac',
    name: 'Apex Executive Heart & Longevity',
    priceInr: '₹ 7,999 (Sample)',
    testsCount: 92,
    fasting: '12 Hours Fasting',
    recommendedFor: 'Executives & family cardiac history',
    inclusions: ['All 74 Master Tests', '2D Echo + Treadmill Stress Test (TMT)', 'hs-CRP, ApoB & Lipoprotein(a)', 'Senior Cardiologist 1-on-1 Review'],
  },
];

export const APEX_PRISM_TIMELINE: ApexPrismEvent[] = [
  { id: 'pr-1', date: '22 Dec 2026', type: 'Lab Report', title: 'Comprehensive Lipid & HbA1c Panel', doctor: 'Dr. Ananya Deshmukh', summary: 'HbA1c 5.3% (Optimal) · LDL 88 mg/dL · Reports synced to Prism.', status: 'Normal (Sample)' },
  { id: 'pr-2', date: '14 Nov 2026', type: 'Consultation', title: 'Cardiology Preventive Follow-up', doctor: 'Dr. Ananya Deshmukh', summary: 'BP 118/76 mmHg · Continue 30 min brisk walk & annual checkup.', status: 'Completed' },
  { id: 'pr-3', date: '02 Oct 2026', type: 'Vaccination', title: 'Quadrivalent Influenza Vaccine (2026–27)', doctor: 'Dr. Kavita Kulkarni', summary: 'Lot #FLU-26B administered · Next booster due Oct 2027.', status: 'Verified' },
  { id: 'pr-4', date: '18 Aug 2026', type: 'Imaging', title: '2D Echocardiogram & Chest X-Ray', doctor: 'Apex Radiology Wing', summary: 'LVEF 62% · Normal chamber dimensions and valve motion.', status: 'Normal (Sample)' },
  { id: 'pr-5', date: '05 Jul 2026', type: 'Prescription', title: 'Rosuvastatin 5mg & Vitamin D3 60K', doctor: 'Dr. Kavita Kulkarni', summary: '30-day maintenance prescription · Refill available.', status: 'Active' },
];

export const APEX_LOCATIONS: ApexLocation[] = [
  {
    id: 'main-campus',
    name: 'Apex Flagship Hospital (Bengaluru)',
    type: 'Main Campus',
    address: 'No. 100, Old Airport Road, HAL 2nd Stage',
    city: 'Bengaluru, Karnataka 560008',
    distanceMiles: 2.1,
    phone: '+91 80 4000 1066',
    hours: '24/7 Emergency, ICU & Trauma · OPD 8:00 AM – 8:00 PM',
    services: ['24/7 Level-1 Trauma', 'Heart Institute', 'Neurosciences', 'Oncology', 'Robotic OT'],
    parking: 'Multi-level basement parking + Valet at Tower A.',
    directions: '500m east of Domlur Flyover on Old Airport Road.',
    visitorGuide: 'Visiting hours 11 AM–1 PM & 5 PM–7 PM. Food court on Ground Floor.',
    mapX: 48,
    mapY: 46,
  },
  {
    id: 'westside-clinic',
    name: 'Apex Whitefield Specialty Clinic',
    type: 'Outpatient Center',
    address: 'ITPL Main Road, Brookefield',
    city: 'Bengaluru, Karnataka 560037',
    distanceMiles: 7.4,
    phone: '+91 80 4000 2040',
    hours: 'Mon–Sat 8:00 AM – 7:30 PM',
    services: ['Orthopedics', 'Physiotherapy', 'MRI & CT', 'Health Checks'],
    parking: 'Free surface parking for patients.',
    directions: 'Adjacent to Kundalahalli Metro Station.',
    visitorGuide: 'Express morning blood collection from 6:30 AM.',
    mapX: 74,
    mapY: 56,
  },
  {
    id: 'north-regional',
    name: 'Apex Chennai Regional Hospital',
    type: 'Regional Hospital',
    address: '21 Greams Lane, Off Greams Road',
    city: 'Chennai, Tamil Nadu 600006',
    distanceMiles: 4.5,
    phone: '+91 44 4000 3012',
    hours: '24/7 Emergency · Pediatrics & Women’s Care 24/7',
    services: ['Emergency Room', 'Pediatrics & NICU', 'Dermatology', 'NABL Lab'],
    parking: 'Dedicated Visitor Garage B.',
    directions: '200m off Anna Salai near Thousand Lights Metro.',
    visitorGuide: 'Dedicated International Patient Lounge on Level 1.',
    mapX: 32,
    mapY: 26,
  },
  {
    id: 'express-downtown',
    name: 'Apex Indiranagar Express Care',
    type: 'Express Care',
    address: '100 Feet Road, Indiranagar',
    city: 'Bengaluru, Karnataka 560038',
    distanceMiles: 1.2,
    phone: '+91 80 4000 4011',
    hours: 'Daily 7:30 AM – 9:30 PM (Walk-Ins Welcome)',
    services: ['Walk-In Primary Care', 'Rapid Lab', 'Pharmacy', 'Vaccination'],
    parking: 'Valet available at main entrance.',
    directions: '2 mins from Indiranagar Metro Station.',
    visitorGuide: 'Average walk-in wait under 12 minutes.',
    mapX: 24,
    mapY: 64,
  },
];

export const APEX_PATIENT_STORIES = [
  { name: 'Raghavendra S. (Sample Review)', city: 'Bengaluru', department: 'Cardiology', quote: 'From 1066 emergency pickup to angioplasty in 28 minutes—the cath lab team saved my father’s life.', image: T1_IMAGES.patientStory1 },
  { name: 'Lakshmi Narayanan (Sample Review)', city: 'Chennai', department: 'Orthopedics', quote: 'After robotic knee replacement with Dr. Meenakshi, I was walking the corridor within 24 hours.', image: T1_IMAGES.patientStory2 },
];

export const APEX_DEFAULT_APPOINTMENTS: ApexAppointment[] = [
  {
    id: 'APT-2041',
    department: 'Cardiology & Heart Institute',
    doctorId: 'dr-elena-rostova',
    doctorName: 'Dr. Ananya Deshmukh, MD, DM',
    date: '2026-12-29',
    time: '02:30 PM',
    visitType: 'In-Person',
    patientName: 'Aarav Sharma (Sample)',
    reason: 'Annual preventive cardiac review',
    status: 'Confirmed',
  },
];
