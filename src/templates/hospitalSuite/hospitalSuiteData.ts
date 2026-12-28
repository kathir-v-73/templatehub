import { HospitalImageSet, T3_IMAGES, T4_IMAGES, T5_IMAGES } from './hospitalSuiteImages';

export type SuitePageId =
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

export type AvailabilityFilter = 'Available Today' | 'Next 3 Days' | '24x7 On-Call';
export type VisitType = 'In-Person OPD' | 'Video Consult' | 'Home Visit';

export interface SuiteDoctor {
  id: string;
  name: string;
  specialtyId: string;
  specialty: string;
  qualifications: string;
  experienceYears: number;
  campus: string;
  timings: string;
  feeInr: string;
  rating: number;
  photo: string | null;
  availability: AvailabilityFilter;
  visitTypes: VisitType[];
  slots: string[];
  bio: string;
}

export interface SuiteSpecialty {
  id: string;
  name: string;
  tagline: string;
  image: string | null;
  conditions: string[];
  treatments: string[];
  faqs: { q: string; a: string }[];
}

export interface SuitePackage {
  id: string;
  name: string;
  priceInr: string;
  testsCount: number;
  inclusions: string[];
}

export interface HospitalSuiteConfig {
  id: 'hospital-editorial' | 'hospital-visual' | 'hospital-app-style';
  brandName: string;
  tagline: string;
  emergencyNumber: string;
  helpline: string;
  specialFeature: 'manipal-slots' | 'max-whatsapp-queue' | 'narayana-upload';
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
  images: HospitalImageSet;
  heroTitle: string;
  heroSub: string;
  keyNumbers: { label: string; value: string }[];
  specialties: SuiteSpecialty[];
  doctors: SuiteDoctor[];
  packages: SuitePackage[];
  stories: { patient: string; dept: string; quote: string; photo: string | null }[];
  locations: { name: string; address: string; phone: string; beds: string }[];
}

function buildSpecialties(imgs: HospitalImageSet, prefix: string): SuiteSpecialty[] {
  return [
    {
      id: 'cardiology',
      name: 'Cardiology & Heart Institute',
      tagline: `${prefix} 24×7 primary angioplasty, robotic bypass, and heart failure clinic.`,
      image: imgs.spec1,
      conditions: ['Coronary Artery Disease', 'Arrhythmia', 'Valve Disorders'],
      treatments: ['Angioplasty & Stenting', 'Minimally Invasive CABG', 'Pacemaker Clinic'],
      faqs: [{ q: 'Is emergency angioplasty available 24×7?', a: 'Yes, Cath Lab teams are on-call round the clock (Sample).' }],
    },
    {
      id: 'neurology',
      name: 'Neurology & Spine Centre',
      tagline: 'Golden-hour stroke unit, epilepsy telemetry, and endoscopic spine care.',
      image: imgs.spec2,
      conditions: ['Acute Stroke', 'Epilepsy', 'Lumbar Disc Prolapse'],
      treatments: ['Thrombolysis & Thrombectomy', 'Micro-Discectomy', 'Neuro-Rehab'],
      faqs: [{ q: 'How fast is stroke triage?', a: 'CT & neurology evaluation begins within 15 minutes of arrival (Sample).' }],
    },
    {
      id: 'orthopedics',
      name: 'Orthopaedics & Joint Care',
      tagline: 'Robotic knee replacement, arthroscopy, and sports injury rehabilitation.',
      image: imgs.spec3,
      conditions: ['Knee Osteoarthritis', 'ACL Ligament Tear', 'Complex Trauma'],
      treatments: ['Robotic Total Knee Replacement', 'Sports Arthroscopy', 'Physiotherapy'],
      faqs: [{ q: 'When does walking start post-surgery?', a: 'Assisted mobilization typically starts within 24 hours (Sample).' }],
    },
    {
      id: 'oncology',
      name: 'Comprehensive Cancer Care',
      tagline: 'Tumour board precision oncology, immunotherapy, and radiation suites.',
      image: imgs.spec4,
      conditions: ['Breast & Thoracic Oncology', 'GI Malignancies', 'Blood Cancers'],
      treatments: ['IGRT Radiotherapy', 'Targeted Therapy', 'Day-Care Chemo'],
      faqs: [{ q: 'Are multidisciplinary reviews held?', a: 'Yes, weekly tumour board reviews evaluate complex cases (Sample).' }],
    },
    {
      id: 'gastro',
      name: 'Digestive & Liver Sciences',
      tagline: 'Therapeutic ERCP, hepatology, and laparoscopic GI surgery.',
      image: imgs.spec5,
      conditions: ['Fatty Liver', 'Gallstones', 'Inflammatory Bowel Disease'],
      treatments: ['Endoscopy & ERCP', 'Laparoscopic Cholecystectomy', 'Bariatric Care'],
      faqs: [{ q: 'Are same-day morning endoscopies offered?', a: 'Yes, fasting slots are scheduled daily (Sample).' }],
    },
    {
      id: 'renal',
      name: 'Renal Sciences & Urology',
      tagline: 'High-flux dialysis, laser stone care, and renal transplant unit.',
      image: imgs.spec6,
      conditions: ['Kidney Stones', 'Chronic Kidney Disease', 'Prostate Care'],
      treatments: ['RIRS Laser Lithotripsy', '24-Bay Dialysis', 'Uro-Oncology'],
      faqs: [{ q: 'Are evening dialysis shifts available?', a: 'Yes, flexible morning and evening shifts are offered (Sample).' }],
    },
    {
      id: 'women-child',
      name: 'Mother & Child Wellness',
      tagline: 'LDR birthing suites, Level-III NICU, and paediatric specialists.',
      image: imgs.spec7,
      conditions: ['High-Risk Obstetrics', 'Neonatal Care', 'Paediatric Allergies'],
      treatments: ['Normal & C-Section Delivery', 'NICU Support', 'Immunization'],
      faqs: [{ q: 'Is a neonatologist onsite 24×7?', a: 'Yes, NICU consultants staff the unit round the clock (Sample).' }],
    },
    {
      id: 'emergency',
      name: 'Emergency & Trauma 24×7',
      tagline: 'Rapid triage bays, poison control, and GPS-tracked ACLS ambulances.',
      image: imgs.spec8,
      conditions: ['Polytrauma', 'Chest Pain', 'Acute Respiratory Distress'],
      treatments: ['Resuscitation Bay', 'Ventilator ICU', 'Point-of-Care Ultrasound'],
      faqs: [{ q: 'How can I call an ambulance?', a: 'Dial our 24×7 helpline or use the simulated dispatch button (Sample).' }],
    },
  ];
}

export const HOSPITAL_SUITE_CONFIGS: Record<
  'hospital-editorial' | 'hospital-visual' | 'hospital-app-style',
  HospitalSuiteConfig
> = {
  'hospital-editorial': {
    id: 'hospital-editorial',
    brandName: 'PranaCare Institute of Medical Sciences',
    tagline: 'Editorial Healthcare · Bengaluru · Manipal-Inspired Slot Discovery',
    emergencyNumber: '1066',
    helpline: '+91 80 2500 1066',
    specialFeature: 'manipal-slots',
    theme: {
      bg: '#FAF8F5',
      surface: '#FFFFFF',
      text: '#1C1917',
      muted: '#57534E',
      primary: '#9F1239',
      accent: '#B45309',
      heroBg: '#292524',
      heroText: '#FAF8F5',
      border: '#E7E5E4',
      headingFont: "'Playfair Display', Georgia, serif",
      bodyFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      radius: 10,
    },
    images: T3_IMAGES,
    heroTitle: 'Thoughtful Clinical Medicine, Backed by Instant Slot Clarity.',
    heroSub:
      'Filter senior consultants by live availability and visit mode—In-Person OPD, Video Consult, or Home Visit—and reserve a confirmed demo time slot in seconds.',
    keyNumbers: [
      { label: 'Bed Capacity (Sample)', value: '950+' },
      { label: 'Full-Time Consultants (Sample)', value: '260+' },
      { label: 'Same-Day OPD Slots (Sample)', value: '420+' },
      { label: 'NABH Model Quality', value: '99.2%' },
    ],
    specialties: buildSpecialties(T3_IMAGES, 'PranaCare'),
    doctors: [
      {
        id: 'pc-1',
        name: 'Dr. Madhavan Iyengar',
        specialtyId: 'cardiology',
        specialty: 'Cardiology & Heart Institute',
        qualifications: 'MD, DM (Cardiology)',
        experienceYears: 22,
        campus: 'Bengaluru Old Airport Road',
        timings: 'Mon–Sat · 09:00 AM – 01:00 PM',
        feeInr: '₹1,100 (Sample)',
        rating: 4.9,
        photo: T3_IMAGES.doc1,
        availability: 'Available Today',
        visitTypes: ['In-Person OPD', 'Video Consult'],
        slots: ['09:30 AM', '10:45 AM', '12:15 PM'],
        bio: 'Senior interventional cardiologist focusing on preventive lipidology and complex coronary interventions (Sample).',
      },
      {
        id: 'pc-2',
        name: 'Dr. Nandini Hegde',
        specialtyId: 'neurology',
        specialty: 'Neurology & Spine Centre',
        qualifications: 'MD, DM (Neurology)',
        experienceYears: 15,
        campus: 'Bengaluru Yeshwanthpur',
        timings: 'Mon–Fri · 10:30 AM – 04:00 PM',
        feeInr: '₹1,000 (Sample)',
        rating: 4.8,
        photo: T3_IMAGES.doc2,
        availability: 'Available Today',
        visitTypes: ['In-Person OPD', 'Video Consult', 'Home Visit'],
        slots: ['11:00 AM', '02:00 PM', '03:30 PM'],
        bio: 'Stroke and movement-disorder neurologist offering tele-follow-ups and home neuro-rehab reviews (Sample).',
      },
      {
        id: 'pc-3',
        name: 'Dr. Rohan Kulkarni',
        specialtyId: 'orthopedics',
        specialty: 'Orthopaedics & Joint Care',
        qualifications: 'MS (Ortho), DNB',
        experienceYears: 17,
        campus: 'Bengaluru Old Airport Road',
        timings: 'Tue–Sat · 09:30 AM – 03:30 PM',
        feeInr: '₹950 (Sample)',
        rating: 4.9,
        photo: T3_IMAGES.doc3,
        availability: 'Next 3 Days',
        visitTypes: ['In-Person OPD'],
        slots: ['10:00 AM', '11:30 AM', '02:30 PM'],
        bio: 'Joint preservation and robotic knee replacement specialist (Sample).',
      },
      {
        id: 'pc-4',
        name: 'Dr. Shreya Chatterjee',
        specialtyId: 'oncology',
        specialty: 'Comprehensive Cancer Care',
        qualifications: 'MD, DM (Medical Oncology)',
        experienceYears: 14,
        campus: 'Mysuru Campus',
        timings: 'Mon–Sat · 10:00 AM – 04:30 PM',
        feeInr: '₹1,200 (Sample)',
        rating: 4.9,
        photo: T3_IMAGES.doc4,
        availability: 'Next 3 Days',
        visitTypes: ['In-Person OPD', 'Video Consult'],
        slots: ['10:15 AM', '01:00 PM', '03:45 PM'],
        bio: 'Precision oncology consultant leading breast and thoracic tumour board clinics (Sample).',
      },
      {
        id: 'pc-5',
        name: 'Dr. Vivek Menon',
        specialtyId: 'emergency',
        specialty: 'Emergency & Trauma 24×7',
        qualifications: 'MD (Emergency Medicine)',
        experienceYears: 12,
        campus: 'Bengaluru Old Airport Road',
        timings: '24×7 On-Call Triage',
        feeInr: '₹800 (Sample)',
        rating: 4.8,
        photo: T3_IMAGES.doc5,
        availability: '24x7 On-Call',
        visitTypes: ['In-Person OPD', 'Home Visit'],
        slots: ['Immediate', '04:00 PM', '08:00 PM'],
        bio: 'Acute trauma and emergency triage lead physician (Sample).',
      },
      {
        id: 'pc-6',
        name: 'Dr. Deepa Sundaram',
        specialtyId: 'women-child',
        specialty: 'Mother & Child Wellness',
        qualifications: 'MD (OBG), FRCOG',
        experienceYears: 19,
        campus: 'Bengaluru Yeshwanthpur',
        timings: 'Mon–Sat · 09:00 AM – 02:30 PM',
        feeInr: '₹950 (Sample)',
        rating: 4.9,
        photo: T3_IMAGES.doc6,
        availability: 'Available Today',
        visitTypes: ['In-Person OPD', 'Video Consult'],
        slots: ['09:15 AM', '11:45 AM', '01:30 PM'],
        bio: 'High-risk pregnancy and fetal medicine specialist (Sample).',
      },
    ],
    packages: [
      {
        id: 'pc-pkg1',
        name: 'PranaCare Executive Health Audit',
        priceInr: '₹3,499',
        testsCount: 54,
        inclusions: ['CBC, HbA1c & Lipid Panel', 'Liver & Kidney Function', 'ECG & Chest X-Ray', 'Physician Consultation'],
      },
      {
        id: 'pc-pkg2',
        name: 'PranaCare Cardiac & Metabolic Plus',
        priceInr: '₹6,499',
        testsCount: 72,
        inclusions: ['All Executive Tests', '2D Echo & TMT', 'Thyroid & Vitamin D/B12', 'Cardiologist Review'],
      },
      {
        id: 'pc-pkg3',
        name: 'Senior Citizen Holistic Screening',
        priceInr: '₹7,999',
        testsCount: 86,
        inclusions: ['Cardiac & Echo Suite', 'DEXA Bone Density', 'Ultrasound Abdomen', 'Geriatrician Consult'],
      },
    ],
    stories: [
      {
        patient: 'Suresh B., 61 (Sample Story)',
        dept: 'Cardiology',
        quote: 'Seeing exact same-day OPD slots before travelling across Bengaluru saved our family hours of waiting.',
        photo: T3_IMAGES.patientStory1,
      },
      {
        patient: 'Lakshmi N., 37 (Sample Story)',
        dept: 'Mother & Child',
        quote: 'Combining in-person scans with video follow-ups made my third trimester effortless.',
        photo: T3_IMAGES.patientStory2,
      },
    ],
    locations: [
      { name: 'PranaCare — Old Airport Road, Bengaluru', address: '98, HAL Old Airport Rd, Bengaluru 560017', phone: '+91 80 2500 1066', beds: '550 Beds (Sample)' },
      { name: 'PranaCare — Yeshwanthpur, Bengaluru', address: 'Tumkur Rd, Yeshwanthpur, Bengaluru 560022', phone: '+91 80 2500 2066', beds: '250 Beds (Sample)' },
      { name: 'PranaCare — Mysuru', address: 'Ring Road, Hebbal, Mysuru 570016', phone: '+91 821 250 1066', beds: '150 Beds (Sample)' },
    ],
  },

  'hospital-visual': {
    id: 'hospital-visual',
    brandName: 'VedaMax Health City',
    tagline: 'Max-Inspired Rapid Care · Delhi NCR · WhatsApp & Live Video Queue',
    emergencyNumber: '1066',
    helpline: '+91 11 4055 1066',
    specialFeature: 'max-whatsapp-queue',
    theme: {
      bg: '#F8FAFC',
      surface: '#FFFFFF',
      text: '#0F172A',
      muted: '#475569',
      primary: '#0E7490',
      accent: '#F43F5E',
      heroBg: '#0B132B',
      heroText: '#FFFFFF',
      border: '#E2E8F0',
      headingFont: "'Space Grotesk', system-ui, sans-serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      radius: 14,
    },
    images: T4_IMAGES,
    heroTitle: 'Immediate Specialist Access — Live Video Queue & WhatsApp Desk.',
    heroSub:
      'Built for urgent clarity: join our simulated "Talk to a Doctor Now" video queue or trigger an instant WhatsApp appointment confirmation in one tap.',
    keyNumbers: [
      { label: 'NCR Network Beds (Sample)', value: '1,800+' },
      { label: 'Live Video Queue Wait', value: '< 5 min' },
      { label: 'Super Specialists (Sample)', value: '500+' },
      { label: 'Trauma Response', value: '24×7' },
    ],
    specialties: buildSpecialties(T4_IMAGES, 'VedaMax'),
    doctors: [
      {
        id: 'vm-1',
        name: 'Dr. Arjun Malhotra',
        specialtyId: 'cardiology',
        specialty: 'Cardiology & Heart Institute',
        qualifications: 'MD, DM, FSCAI',
        experienceYears: 24,
        campus: 'Saket Health City, New Delhi',
        timings: 'Mon–Sat · 09:00 AM – 03:00 PM',
        feeInr: '₹1,400 (Sample)',
        rating: 4.9,
        photo: T4_IMAGES.doc1,
        availability: 'Available Today',
        visitTypes: ['In-Person OPD', 'Video Consult'],
        slots: ['09:30 AM', '11:00 AM', '02:00 PM'],
        bio: 'Structural heart & TAVR specialist at VedaMax Saket (Sample).',
      },
      {
        id: 'vm-2',
        name: 'Dr. Rituja Verma',
        specialtyId: 'neurology',
        specialty: 'Neurology & Spine Centre',
        qualifications: 'MCh (Neurosurgery)',
        experienceYears: 18,
        campus: 'Gurugram Sector 43',
        timings: 'Mon–Sat · 10:00 AM – 04:00 PM',
        feeInr: '₹1,300 (Sample)',
        rating: 4.9,
        photo: T4_IMAGES.doc2,
        availability: 'Available Today',
        visitTypes: ['In-Person OPD', 'Video Consult'],
        slots: ['10:30 AM', '12:30 PM', '03:15 PM'],
        bio: 'Neuro-vascular and skull-base surgeon (Sample).',
      },
      {
        id: 'vm-3',
        name: 'Dr. Harpreet Gill',
        specialtyId: 'orthopedics',
        specialty: 'Orthopaedics & Joint Care',
        qualifications: 'MS (Ortho), MCh',
        experienceYears: 16,
        campus: 'Patparganj, East Delhi',
        timings: 'Mon–Fri · 09:30 AM – 02:30 PM',
        feeInr: '₹1,100 (Sample)',
        rating: 4.8,
        photo: T4_IMAGES.doc3,
        availability: 'Next 3 Days',
        visitTypes: ['In-Person OPD'],
        slots: ['09:45 AM', '11:30 AM', '01:45 PM'],
        bio: 'Complex pelvic trauma & robotic joint arthroplasty surgeon (Sample).',
      },
      {
        id: 'vm-4',
        name: 'Dr. Nidhi Saxena',
        specialtyId: 'oncology',
        specialty: 'Comprehensive Cancer Care',
        qualifications: 'MD, DNB (Oncology)',
        experienceYears: 15,
        campus: 'Saket Health City, New Delhi',
        timings: 'Tue–Sat · 10:00 AM – 05:00 PM',
        feeInr: '₹1,500 (Sample)',
        rating: 4.9,
        photo: T4_IMAGES.doc4,
        availability: 'Available Today',
        visitTypes: ['In-Person OPD', 'Video Consult'],
        slots: ['10:00 AM', '01:00 PM', '04:00 PM'],
        bio: 'Precision medical oncologist & bone marrow transplant specialist (Sample).',
      },
      {
        id: 'vm-5',
        name: 'Dr. Sameer Qureshi',
        specialtyId: 'gastro',
        specialty: 'Digestive & Liver Sciences',
        qualifications: 'MD, DM (Hepatology)',
        experienceYears: 14,
        campus: 'Gurugram Sector 43',
        timings: 'Mon–Sat · 08:30 AM – 02:00 PM',
        feeInr: '₹1,000 (Sample)',
        rating: 4.8,
        photo: T4_IMAGES.doc5,
        availability: 'Next 3 Days',
        visitTypes: ['In-Person OPD', 'Video Consult'],
        slots: ['09:00 AM', '11:15 AM', '01:15 PM'],
        bio: 'Therapeutic ERCP & liver transplant hepatologist (Sample).',
      },
      {
        id: 'vm-6',
        name: 'Dr. Anjali Kapoor',
        specialtyId: 'emergency',
        specialty: 'Emergency & Trauma 24×7',
        qualifications: 'MD (Emergency Care)',
        experienceYears: 13,
        campus: 'Saket Health City, New Delhi',
        timings: '24×7 Live Video & Trauma Triage',
        feeInr: '₹700 (Sample)',
        rating: 4.9,
        photo: T4_IMAGES.doc6,
        availability: '24x7 On-Call',
        visitTypes: ['Video Consult', 'In-Person OPD'],
        slots: ['Live Queue', '03:00 PM', '07:00 PM'],
        bio: 'Lead emergency physician overseeing the 24×7 Talk-to-a-Doctor video queue (Sample).',
      },
    ],
    packages: [
      { id: 'vm-p1', name: 'VedaMax Metro Wellness', priceInr: '₹2,999', testsCount: 48, inclusions: ['CBC, Sugar & Lipid', 'Liver & Kidney', 'ECG', 'Physician Consult'] },
      { id: 'vm-p2', name: 'VedaMax Executive Heart', priceInr: '₹6,999', testsCount: 74, inclusions: ['All Metro Tests', '2D Echo & TMT', 'Thyroid & Vitamin Panel', 'Cardiology Review'] },
      { id: 'vm-p3', name: 'VedaMax Platinum 360', priceInr: '₹10,999', testsCount: 96, inclusions: ['Full Body MRI/CT Screen (Sample)', 'Cardiac & Oncology Markers', 'Dental & Eye Check'] },
    ],
    stories: [
      {
        patient: 'Vikramjit S., 49 (Sample Story)',
        dept: 'Live Video Queue',
        quote: 'Connected to an emergency physician in 4 minutes on the video queue and got clear next-step guidance.',
        photo: T4_IMAGES.patientStory1,
      },
      {
        patient: 'Meenakshi R., 55 (Sample Story)',
        dept: 'Cardiac Sciences',
        quote: 'WhatsApp slot reminders and digital reports made follow-up visits seamless for our parents.',
        photo: T4_IMAGES.patientStory2,
      },
    ],
    locations: [
      { name: 'VedaMax — Saket Health City, New Delhi', address: 'Press Enclave Marg, Saket, New Delhi 110017', phone: '+91 11 4055 1066', beds: '800 Beds (Sample)' },
      { name: 'VedaMax — Gurugram Sector 43', address: 'Sushant Lok Phase I, Gurugram 122002', phone: '+91 124 405 1066', beds: '550 Beds (Sample)' },
      { name: 'VedaMax — Patparganj, East Delhi', address: 'I.P. Extension, Patparganj, Delhi 110092', phone: '+91 11 4303 1066', beds: '450 Beds (Sample)' },
    ],
  },

  'hospital-app-style': {
    id: 'hospital-app-style',
    brandName: 'NavaJeevan Health Network',
    tagline: 'Narayana-Inspired Global Care · Mobile-First & Overseas Report Upload',
    emergencyNumber: '1066',
    helpline: '+91 80 7122 1066',
    specialFeature: 'narayana-upload',
    theme: {
      bg: '#F0F9FF',
      surface: '#FFFFFF',
      text: '#0F172A',
      muted: '#475569',
      primary: '#0284C7',
      accent: '#10B981',
      heroBg: '#0369A1',
      heroText: '#FFFFFF',
      border: '#BAE6FD',
      headingFont: "'Outfit', system-ui, sans-serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      radius: 18,
    },
    images: T5_IMAGES,
    heroTitle: 'Compassionate Super-Speciality Care, With Overseas Report Review.',
    heroSub:
      'Built for domestic & international families: upload sample DICOM/PDF medical reports on our Overseas Desk for a simulated 24-hour specialist treatment plan.',
    keyNumbers: [
      { label: 'Hospital Campuses (Sample)', value: '22' },
      { label: 'Overseas Patients / Yr (Sample)', value: '45,000+' },
      { label: 'Heart Surgeries (Sample)', value: '120k+' },
      { label: 'Report Triage SLA', value: '24 hrs' },
    ],
    specialties: buildSpecialties(T5_IMAGES, 'NavaJeevan'),
    doctors: [
      {
        id: 'nj-1',
        name: 'Dr. Devi Prasad Rao',
        specialtyId: 'cardiology',
        specialty: 'Cardiology & Heart Institute',
        qualifications: 'MS, MCh (Cardiothoracic)',
        experienceYears: 27,
        campus: 'NavaJeevan Health City, Bommasandra',
        timings: 'Mon–Sat · 08:30 AM – 02:30 PM',
        feeInr: '₹800 (Sample)',
        rating: 4.9,
        photo: T5_IMAGES.doc1,
        availability: 'Available Today',
        visitTypes: ['In-Person OPD', 'Video Consult'],
        slots: ['09:00 AM', '10:30 AM', '12:00 PM'],
        bio: 'Senior cardiothoracic surgeon leading high-volume paediatric and adult heart care (Sample).',
      },
      {
        id: 'nj-2',
        name: 'Dr. Farida Begum',
        specialtyId: 'oncology',
        specialty: 'Comprehensive Cancer Care',
        qualifications: 'MD, DM (Oncology)',
        experienceYears: 16,
        campus: 'NavaJeevan Mazumdar Shaw Centre',
        timings: 'Mon–Sat · 09:30 AM – 04:00 PM',
        feeInr: '₹950 (Sample)',
        rating: 4.9,
        photo: T5_IMAGES.doc2,
        availability: 'Available Today',
        visitTypes: ['In-Person OPD', 'Video Consult'],
        slots: ['10:00 AM', '01:30 PM', '03:00 PM'],
        bio: 'Overseas second-opinion tumour board lead (Sample).',
      },
      {
        id: 'nj-3',
        name: 'Dr. Sanjay Shetty',
        specialtyId: 'neurology',
        specialty: 'Neurology & Spine Centre',
        qualifications: 'DM (Neurology)',
        experienceYears: 15,
        campus: 'NavaJeevan Health City, Bommasandra',
        timings: 'Mon–Fri · 10:00 AM – 03:30 PM',
        feeInr: '₹850 (Sample)',
        rating: 4.8,
        photo: T5_IMAGES.doc3,
        availability: 'Next 3 Days',
        visitTypes: ['In-Person OPD', 'Video Consult'],
        slots: ['10:30 AM', '12:15 PM', '02:30 PM'],
        bio: 'Epilepsy & stroke rehabilitation specialist (Sample).',
      },
      {
        id: 'nj-4',
        name: 'Dr. Kavya Murthy',
        specialtyId: 'women-child',
        specialty: 'Mother & Child Wellness',
        qualifications: 'MD (Paediatrics), Fellowship Neonatology',
        experienceYears: 14,
        campus: 'NavaJeevan HSR Layout',
        timings: 'Mon–Sat · 09:00 AM – 05:00 PM',
        feeInr: '₹750 (Sample)',
        rating: 4.9,
        photo: T5_IMAGES.doc4,
        availability: 'Available Today',
        visitTypes: ['In-Person OPD', 'Video Consult', 'Home Visit'],
        slots: ['09:30 AM', '11:30 AM', '04:00 PM'],
        bio: 'Neonatal & paediatric intensivist (Sample).',
      },
      {
        id: 'nj-5',
        name: 'Dr. Tarun Bose',
        specialtyId: 'renal',
        specialty: 'Renal Sciences & Urology',
        qualifications: 'MD, DM (Nephrology)',
        experienceYears: 18,
        campus: 'NavaJeevan Kolkata',
        timings: 'Tue–Sat · 09:00 AM – 03:00 PM',
        feeInr: '₹800 (Sample)',
        rating: 4.8,
        photo: T5_IMAGES.doc5,
        availability: 'Next 3 Days',
        visitTypes: ['In-Person OPD', 'Video Consult'],
        slots: ['09:30 AM', '11:00 AM', '02:00 PM'],
        bio: 'Renal transplant & dialysis care director (Sample).',
      },
      {
        id: 'nj-6',
        name: 'Dr. Pradeep Nair',
        specialtyId: 'orthopedics',
        specialty: 'Orthopaedics & Joint Care',
        qualifications: 'MS (Ortho)',
        experienceYears: 17,
        campus: 'NavaJeevan Health City, Bommasandra',
        timings: 'Mon–Sat · 09:30 AM – 04:00 PM',
        feeInr: '₹850 (Sample)',
        rating: 4.8,
        photo: T5_IMAGES.doc6,
        availability: 'Available Today',
        visitTypes: ['In-Person OPD'],
        slots: ['10:00 AM', '12:30 PM', '03:15 PM'],
        bio: 'Joint arthroplasty and spine deformity specialist (Sample).',
      },
    ],
    packages: [
      { id: 'nj-p1', name: 'NavaJeevan Basic Health Check', priceInr: '₹1,999', testsCount: 38, inclusions: ['CBC, Sugar & Lipid', 'Kidney & Liver', 'ECG', 'Doctor Review'] },
      { id: 'nj-p2', name: 'NavaJeevan Heart & Diabetes', priceInr: '₹4,499', testsCount: 62, inclusions: ['All Basic Tests', '2D Echo & HbA1c', 'Thyroid Panel', 'Cardiologist Consult'] },
      { id: 'nj-p3', name: 'NavaJeevan Global Executive', priceInr: '₹7,299', testsCount: 82, inclusions: ['Full Cardiac + TMT', 'Ultrasound & X-Ray', 'Cancer Markers', 'Specialist Review'] },
    ],
    stories: [
      {
        patient: 'Joseph K., Kenya (Sample Story)',
        dept: 'International Cardiac',
        quote: 'Uploading my angiogram PDF before flying to Bengaluru gave us a clear treatment plan and cost estimate in 18 hours.',
        photo: T5_IMAGES.patientStory1,
      },
      {
        patient: 'Amina R., Bangladesh (Sample Story)',
        dept: 'Oncology',
        quote: 'From visa invitation letter to post-discharge tele-review, the international desk stayed with us every step.',
        photo: T5_IMAGES.patientStory2,
      },
    ],
    locations: [
      { name: 'NavaJeevan Health City — Bommasandra, Bengaluru', address: '258/A, Hosur Road, Bommasandra, Bengaluru 560099', phone: '+91 80 7122 1066', beds: '1,000 Beds (Sample)' },
      { name: 'NavaJeevan — HSR Layout, Bengaluru', address: 'Sector 2, HSR Layout, Bengaluru 560102', phone: '+91 80 7122 2066', beds: '220 Beds (Sample)' },
      { name: 'NavaJeevan — Mukundapur, Kolkata', address: 'EM Bypass, Mukundapur, Kolkata 700099', phone: '+91 33 7122 1066', beds: '480 Beds (Sample)' },
    ],
  },
};
