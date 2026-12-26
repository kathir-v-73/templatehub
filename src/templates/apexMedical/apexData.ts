export type ApexPageId =
  | 'home'
  | 'find-doctor'
  | 'doctor-profile'
  | 'locations'
  | 'departments'
  | 'appointments'
  | 'virtual-visits'
  | 'second-opinion'
  | 'urgent-care'
  | 'myhealth'
  | 'patients-visitors'
  | 'billing-insurance'
  | 'health-library'
  | 'blog-podcasts'
  | 'giving'
  | 'careers'
  | 'help-contact'
  | 'legal-reference';

export interface ApexDoctor {
  id: string;
  name: string;
  credentials: string;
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
  services: string[];
  highlights: string[];
}

export interface ApexAppointment {
  id: string;
  department: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  visitType: 'In-Person' | 'Virtual';
  patientName: string;
  reason: string;
  status: 'Confirmed' | 'Checked In' | 'Rescheduled' | 'Cancelled';
}

export interface ApexLibraryArticle {
  id: string;
  letter: string;
  category: 'Disease' | 'Symptom' | 'Treatment';
  title: string;
  summary: string;
  readTime: string;
  reviewedBy: string;
  sections: { heading: string; body: string }[];
}

export interface ApexBlogPost {
  id: string;
  category: string;
  title: string;
  author: string;
  date: string;
  readTime: string;
  excerpt: string;
  body: string;
}

export interface ApexPodcastEpisode {
  id: string;
  number: string;
  title: string;
  guest: string;
  duration: string;
  summary: string;
}

export interface ApexJob {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-Time' | 'Part-Time' | 'Remote';
  posted: string;
  summary: string;
  requirements: string[];
}

export const APEX_DOCTORS: ApexDoctor[] = [
  {
    id: 'dr-elena-rostova',
    name: 'Dr. Elena Rostova',
    credentials: 'MD, FACC',
    specialty: 'Cardiology',
    departmentId: 'cardiology',
    locationId: 'main-campus',
    locationName: 'Apex Main Campus',
    rating: 4.9,
    reviewCount: 284,
    languages: ['English', 'Spanish'],
    gender: 'Female',
    virtualVisit: true,
    nextAvailable: 'Today, 2:30 PM',
    availableTimes: ['09:30 AM', '11:00 AM', '02:30 PM', '04:15 PM'],
    qualifications: ['MD, Johns Hopkins University', 'Fellowship in Interventional Cardiology', 'Board Certified, Cardiovascular Disease'],
    bio: 'Specializes in structural heart care, preventive cardiology, and minimally invasive valve repair.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'dr-marcus-chen',
    name: 'Dr. Marcus Chen',
    credentials: 'MD, PhD',
    specialty: 'Neurology',
    departmentId: 'neurology',
    locationId: 'main-campus',
    locationName: 'Apex Main Campus',
    rating: 4.8,
    reviewCount: 196,
    languages: ['English', 'Mandarin'],
    gender: 'Male',
    virtualVisit: true,
    nextAvailable: 'Tomorrow, 10:00 AM',
    availableTimes: ['10:00 AM', '01:30 PM', '03:45 PM'],
    qualifications: ['MD/PhD, Stanford University', 'Residency in Neurology, Mass General', 'Board Certified, Vascular Neurology'],
    bio: 'Leads stroke recovery and complex migraine therapeutics with neuro-imaging precision.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'dr-priya-nair',
    name: 'Dr. Priya Nair',
    credentials: 'MD, FAAOS',
    specialty: 'Orthopedics',
    departmentId: 'orthopedics',
    locationId: 'westside-clinic',
    locationName: 'Apex Westside Outpatient',
    rating: 4.9,
    reviewCount: 231,
    languages: ['English', 'Hindi'],
    gender: 'Female',
    virtualVisit: false,
    nextAvailable: 'Tomorrow, 9:00 AM',
    availableTimes: ['09:00 AM', '11:30 AM', '02:00 PM'],
    qualifications: ['MD, University of Michigan', 'Sports Medicine & Joint Reconstruction Fellowship', 'Board Certified, Orthopedic Surgery'],
    bio: 'Focuses on robotic-assisted knee/hip preservation and athletic ligament reconstruction.',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'dr-david-okafor',
    name: 'Dr. David Okafor',
    credentials: 'MD, FAAP',
    specialty: 'Pediatrics',
    departmentId: 'pediatrics',
    locationId: 'north-regional',
    locationName: 'Apex North Regional',
    rating: 5.0,
    reviewCount: 312,
    languages: ['English', 'French'],
    gender: 'Male',
    virtualVisit: true,
    nextAvailable: 'Today, 4:00 PM',
    availableTimes: ['08:30 AM', '10:30 AM', '04:00 PM'],
    qualifications: ['MD, Columbia University', 'Pediatric Chief Resident, Children’s National', 'Fellow, American Academy of Pediatrics'],
    bio: 'Dedicated to preventive pediatric wellness, adolescent medicine, and childhood asthma care.',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'dr-sofia-alvarez',
    name: 'Dr. Sofia Alvarez',
    credentials: 'MD, FACP',
    specialty: 'Primary Care',
    departmentId: 'primary-care',
    locationId: 'express-downtown',
    locationName: 'Apex Downtown Express',
    rating: 4.7,
    reviewCount: 175,
    languages: ['English', 'Spanish'],
    gender: 'Female',
    virtualVisit: true,
    nextAvailable: 'Today, 1:15 PM',
    availableTimes: ['09:00 AM', '01:15 PM', '03:00 PM', '05:00 PM'],
    qualifications: ['MD, UCSF School of Medicine', 'Board Certified, Internal Medicine', 'Lifestyle & Preventive Medicine Cert.'],
    bio: 'Provides whole-person primary care, chronic metabolic management, and annual executive physicals.',
    image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'dr-liam-kerr',
    name: 'Dr. Liam Kerr',
    credentials: 'MD, FACOG',
    specialty: 'Oncology',
    departmentId: 'oncology',
    locationId: 'main-campus',
    locationName: 'Apex Main Campus',
    rating: 4.9,
    reviewCount: 148,
    languages: ['English'],
    gender: 'Male',
    virtualVisit: true,
    nextAvailable: 'In 2 Days, 11:00 AM',
    availableTimes: ['11:00 AM', '02:00 PM'],
    qualifications: ['MD, Harvard Medical School', 'Medical Oncology Fellowship, Dana-Farber', 'Board Certified, Medical Oncology'],
    bio: 'Leads precision immunotherapy trials and multidisciplinary tumor board care.',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=500&q=80',
  },
];

export const APEX_LOCATIONS: ApexLocation[] = [
  {
    id: 'main-campus',
    name: 'Apex Main Campus & Heart Institute',
    type: 'Main Campus',
    address: '1000 Apex Medical Blvd',
    city: 'Metro Center, OH 44106',
    distanceMiles: 1.8,
    phone: '(800) 555-0199',
    hours: '24/7 Emergency & Inpatient · Clinics 7:00 AM – 7:00 PM',
    services: ['24/7 Level-1 Trauma', 'Heart & Vascular', 'Neurology', 'Cancer Institute', 'Imaging'],
    parking: 'Valet at Main Entrance ($8 flat) and Garage A–C with skybridge access.',
    directions: 'Take I-90 Exit 173 toward Euclid Ave; follow blue Apex Medical Campus signage.',
    visitorGuide: 'Visiting hours 8:00 AM – 9:00 PM daily. Cafeteria on Level 1; Quiet Chapel on Level 2.',
    mapX: 48,
    mapY: 46,
  },
  {
    id: 'westside-clinic',
    name: 'Apex Westside Outpatient & Ortho',
    type: 'Outpatient Center',
    address: '420 Westgate Pkwy',
    city: 'Westlake, OH 44145',
    distanceMiles: 6.4,
    phone: '(800) 555-0240',
    hours: 'Mon–Sat 7:30 AM – 6:00 PM',
    services: ['Orthopedics', 'Sports Rehab', 'MRI & X-Ray', 'Outpatient Surgery'],
    parking: 'Free surface lot directly in front of Building A & B.',
    directions: '2 miles west of I-480 Crocker Rd exit.',
    visitorGuide: 'Same-day surgical lounge with complimentary Wi-Fi and coffee bar.',
    mapX: 22,
    mapY: 58,
  },
  {
    id: 'north-regional',
    name: 'Apex North Regional Hospital',
    type: 'Regional Hospital',
    address: '890 Harborview Dr',
    city: 'Lakewood, OH 44107',
    distanceMiles: 4.2,
    phone: '(800) 555-0312',
    hours: '24/7 Emergency · Pediatrics & Maternity 24/7',
    services: ['Emergency Room', 'Pediatrics', 'Women’s Health', 'Diagnostic Lab'],
    parking: 'Visitor Garage North; first 30 minutes free.',
    directions: 'Off Lake Ave & Harborview Dr.',
    visitorGuide: 'Family birth center allows 24/7 support partners.',
    mapX: 35,
    mapY: 22,
  },
  {
    id: 'express-downtown',
    name: 'Apex Downtown Express & Urgent Care',
    type: 'Express Care',
    address: '150 Public Square, Suite 120',
    city: 'Metro Center, OH 44114',
    distanceMiles: 0.9,
    phone: '(800) 555-0411',
    hours: 'Daily 8:00 AM – 8:00 PM (Walk-Ins Welcome)',
    services: ['Express Care', 'Urgent Care', 'Rapid Strep/Flu/COVID', 'Primary Care', 'Lab Draw'],
    parking: 'Validated 2-hour parking at Tower Garage.',
    directions: 'Street-level corner entrance across from Central Transit Hub.',
    visitorGuide: 'Average walk-in wait under 14 minutes; online check-in available.',
    mapX: 66,
    mapY: 40,
  },
];

export const APEX_DEPARTMENTS: ApexDepartment[] = [
  {
    id: 'cardiology',
    name: 'Cardiology & Heart Institute',
    letter: 'C',
    summary: 'Comprehensive cardiovascular diagnostics, valve repair, electrophysiology, and preventive heart health.',
    phone: '(800) 555-0191',
    services: ['Echocardiography & Stress Testing', 'Interventional Catheterization', 'Heart Rhythm Clinic', 'Preventive Lipid Clinic'],
    highlights: ['99.1% Valve Repair Success', 'Same-Week Consultations'],
  },
  {
    id: 'dermatology',
    name: 'Dermatology & Skin Health',
    letter: 'D',
    summary: 'Medical dermatology, Mohs skin cancer surgery, and pediatric eczema care.',
    phone: '(800) 555-0192',
    services: ['Full-Body Skin Screenings', 'Mohs Micrographic Surgery', 'Allergy Patch Testing'],
    highlights: ['Digital Dermoscopy', 'Teledermatology Follow-Ups'],
  },
  {
    id: 'emergency',
    name: 'Emergency & Trauma Medicine',
    letter: 'E',
    summary: '24/7 Level-1 trauma center with rapid stroke and chest pain protocols.',
    phone: '911 / (800) 555-0911',
    services: ['Level-1 Trauma Bays', 'Chest Pain Center', 'Pediatric Emergency'],
    highlights: ['< 4 Min Triage', '24/7 Board-Certified EM Physicians'],
  },
  {
    id: 'neurology',
    name: 'Neurology & Spine Center',
    letter: 'N',
    summary: 'Advanced care for stroke, epilepsy, memory disorders, migraines, and spine conditions.',
    phone: '(800) 555-0193',
    services: ['Comprehensive Stroke Center', 'Epilepsy Monitoring Unit', 'Headache & Migraine Clinic'],
    highlights: ['3T Neuro-MRI', 'Multidisciplinary Rehab'],
  },
  {
    id: 'oncology',
    name: 'Oncology & Cancer Institute',
    letter: 'O',
    summary: 'Precision oncology, immunotherapy, radiation therapy, and integrative survivorship.',
    phone: '(800) 555-0194',
    services: ['Genomic Tumor Profiling', 'Infusion & Immunotherapy', 'Radiation Oncology'],
    highlights: ['Nurse Navigators', '120+ Clinical Trials'],
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics & Sports Medicine',
    letter: 'O',
    summary: 'Joint preservation, robotic knee/hip replacement, and athletic injury recovery.',
    phone: '(800) 555-0195',
    services: ['Robotic Joint Replacement', 'ACL & Meniscus Repair', 'Physical Therapy'],
    highlights: ['Same-Day Joint Discharge', 'Pro-Grade Rehab Gym'],
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics & Children’s Care',
    letter: 'P',
    summary: 'Primary and specialty care from newborn wellness to adolescent medicine.',
    phone: '(800) 555-0196',
    services: ['Well-Child & Immunizations', 'Pediatric Asthma & Allergy', 'Developmental Care'],
    highlights: ['Child-Friendly Clinics', '24/7 Nurse Triage Line'],
  },
  {
    id: 'primary-care',
    name: 'Primary & Preventive Medicine',
    letter: 'P',
    summary: 'Your medical home for annual checkups, chronic condition care, and virtual visits.',
    phone: '(800) 555-0197',
    services: ['Annual Wellness Exams', 'Diabetes & Blood Pressure', 'Same-Day Sick Visits'],
    highlights: ['Evening & Saturday Hours', 'MyHealth Messaging'],
  },
];

export const APEX_LIBRARY_ARTICLES: ApexLibraryArticle[] = [
  {
    id: 'hypertension-guide',
    letter: 'H',
    category: 'Disease',
    title: 'Hypertension (High Blood Pressure)',
    summary: 'Causes, target numbers, DASH nutrition, and medication options explained clearly.',
    readTime: '5 min read',
    reviewedBy: 'Dr. Elena Rostova, MD',
    sections: [
      { heading: 'What Is Normal Blood Pressure?', body: 'A normal reading is below 120/80 mmHg. Elevated readings between 120–129 systolic warrant lifestyle adjustments and regular home monitoring.' },
      { heading: 'Proven Daily Habits', body: 'Reducing sodium below 1,500–2,300 mg/day, brisk walking 150 minutes weekly, and prioritizing 7–8 hours of sleep lower systolic pressure by 5–11 mmHg.' },
    ],
  },
  {
    id: 'chest-pain-triage',
    letter: 'C',
    category: 'Symptom',
    title: 'Chest Pain: When to Seek Emergency Care',
    summary: 'Distinguishing cardiac warning signs from reflux or musculoskeletal strain.',
    readTime: '4 min read',
    reviewedBy: 'Dr. Elena Rostova, MD',
    sections: [
      { heading: 'Call 911 Immediately If', body: 'Chest pressure radiates to the jaw, neck, or left arm, or is paired with shortness of breath, cold sweats, or dizziness.' },
      { heading: 'Non-Emergency Evaluation', body: 'Mild burning after meals or localized tenderness when pressing the ribs can be evaluated at Express Care or Primary Care.' },
    ],
  },
  {
    id: 'acl-reconstruction',
    letter: 'A',
    category: 'Treatment',
    title: 'ACL Tear Recovery & Reconstruction',
    summary: 'Timeline from injury and pre-hab to arthroscopic repair and return to sport.',
    readTime: '6 min read',
    reviewedBy: 'Dr. Priya Nair, MD',
    sections: [
      { heading: 'Surgical vs. Non-Surgical', body: 'Active pivoting athletes typically benefit from arthroscopic graft reconstruction, while lower-demand patients may succeed with structured rehab.' },
      { heading: 'Recovery Milestones', body: 'Walking without crutches at 2–4 weeks, straight-line jogging at 3–4 months, and full return to cutting sports around 9 months.' },
    ],
  },
  {
    id: 'migraine-relief',
    letter: 'M',
    category: 'Disease',
    title: 'Migraine Prevention & Targeted Therapies',
    summary: 'Understanding aura triggers, CGRP inhibitors, and acute relief strategies.',
    readTime: '5 min read',
    reviewedBy: 'Dr. Marcus Chen, MD',
    sections: [
      { heading: 'Identifying Triggers', body: 'Dehydration, irregular sleep, barometric shifts, and skipped meals are common triggers tracked via a 30-day headache diary.' },
      { heading: 'Modern Treatments', body: 'Targeted CGRP blockers offer monthly or oral prevention with minimal side effects compared to older therapies.' },
    ],
  },
];

export const APEX_BLOG_POSTS: ApexBlogPost[] = [
  {
    id: 'heart-health-40s',
    category: 'Heart Health',
    title: '5 Heart Screenings Everyone Should Know After Age 35',
    author: 'Dr. Elena Rostova, MD',
    date: 'Dec 18, 2026',
    readTime: '4 min',
    excerpt: 'Beyond standard cholesterol: why ApoB, Lp(a), and blood pressure trends matter early.',
    body: 'Preventive cardiology starts decades before symptoms appear. Ask your primary care clinician about a fasting lipid panel, HbA1c, and—if you have a family history—a one-time Lipoprotein(a) test.',
  },
  {
    id: 'sleep-immunity',
    category: 'Wellness',
    title: 'How 7 Hours of Consistent Sleep Strengthens Immunity',
    author: 'Dr. Sofia Alvarez, MD',
    date: 'Dec 12, 2026',
    readTime: '3 min',
    excerpt: 'Simple circadian habits that improve deep sleep architecture without supplements.',
    body: 'Morning outdoor light within 30 minutes of waking, a cool 65°F bedroom, and keeping wake times within a 45-minute window on weekends anchor your circadian rhythm.',
  },
  {
    id: 'pediatric-winter',
    category: 'Pediatrics',
    title: 'Winter Fever & Earache: Home Care vs. Urgent Care',
    author: 'Dr. David Okafor, MD',
    date: 'Dec 05, 2026',
    readTime: '5 min',
    excerpt: 'A calm parent guide to hydration, fever comfort, and when to book a same-day visit.',
    body: 'Fever is the body’s natural immune response. Focus on your child’s comfort, wet diapers/hydration, and breathing effort rather than the thermometer number alone.',
  },
];

export const APEX_PODCASTS: ApexPodcastEpisode[] = [
  {
    id: 'ep-42',
    number: 'EP 42',
    title: 'Understanding AI in Modern Radiology & Early Detection',
    guest: 'Dr. Liam Kerr & Radiology Team',
    duration: '28 min',
    summary: 'How computer-assisted screening helps radiologists spot subtle findings faster while keeping physicians in full control.',
  },
  {
    id: 'ep-41',
    number: 'EP 41',
    title: 'Knee Longevity: Protecting Cartilage in Your 30s, 40s & 50s',
    guest: 'Dr. Priya Nair, MD',
    duration: '24 min',
    summary: 'Strength training, footwear, and low-impact conditioning habits that keep joints pain-free.',
  },
  {
    id: 'ep-40',
    number: 'EP 40',
    title: 'Navigating Virtual Visits & Second Opinions',
    guest: 'Dr. Sofia Alvarez, MD',
    duration: '19 min',
    summary: 'What can be safely diagnosed over HD video and how to prepare your medication list beforehand.',
  },
];

export const APEX_JOBS: ApexJob[] = [
  {
    id: 'job-rn-icu',
    title: 'Registered Nurse (RN) — Cardiac ICU',
    department: 'Nursing',
    location: 'Apex Main Campus',
    type: 'Full-Time',
    posted: '2 days ago',
    summary: 'Deliver high-acuity post-operative cardiac care with a 1:2 nurse-to-patient ratio.',
    requirements: ['Active RN License & BSN', '2+ years ICU/CCU experience', 'ACLS & BLS certified'],
  },
  {
    id: 'job-pt-ortho',
    title: 'Physical Therapist — Sports Rehab',
    department: 'Allied Health',
    location: 'Apex Westside Outpatient',
    type: 'Full-Time',
    posted: '5 days ago',
    summary: 'Guide post-ACL and shoulder patients using force-plate biomechanics.',
    requirements: ['DPT Degree & State Licensure', 'Orthopedic residency preferred'],
  },
  {
    id: 'job-health-ux',
    title: 'Senior Digital Health Product Designer',
    department: 'Digital & IT',
    location: 'Remote / Hybrid',
    type: 'Remote',
    posted: '1 week ago',
    summary: 'Design accessible patient portal and telehealth experiences for 400K+ patients.',
    requirements: ['4+ years healthcare or SaaS UX', 'WCAG 2.1 AA accessibility mastery'],
  },
];

export const APEX_DEFAULT_APPOINTMENTS: ApexAppointment[] = [
  {
    id: 'APT-2041',
    department: 'Cardiology & Heart Institute',
    doctorId: 'dr-elena-rostova',
    doctorName: 'Dr. Elena Rostova, MD',
    date: '2026-12-29',
    time: '02:30 PM',
    visitType: 'In-Person',
    patientName: 'Jordan Taylor (Demo)',
    reason: 'Annual preventive heart checkup',
    status: 'Confirmed',
  },
];
