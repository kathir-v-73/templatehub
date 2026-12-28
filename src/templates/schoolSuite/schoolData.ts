import type { SchoolImageSet } from './schoolImages';
import { SCHOOL_IMAGES } from './schoolImages';

export type SchoolTemplateId =
  | 'school-corporate'
  | 'school-dashboard'
  | 'school-editorial'
  | 'school-visual'
  | 'school-app-style';

export type SchoolPageId =
  | 'home'
  | 'about'
  | 'academics'
  | 'admissions'
  | 'faculty'
  | 'facilities'
  | 'student-life'
  | 'gallery'
  | 'news-events'
  | 'fees-transport'
  | 'portals'
  | 'contact';

export type SchoolPortalRole = 'student' | 'parent' | 'teacher';

export interface GradeBand {
  band: string;
  grades: string;
  curriculum: string;
  subjects: string[];
  ratio: string;
  syllabusDoc: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  department: 'Sciences' | 'Humanities & Languages' | 'Mathematics & Tech' | 'Arts & Athletics';
  designation: string;
  qualifications: string;
  experienceYears: number;
  photoKey: 'faculty1' | 'faculty2' | 'faculty3';
  bio: string;
}

export interface FacilityItem {
  id: string;
  name: string;
  category: string;
  capacity: string;
  description: string;
  imageKey: 'facilityScience' | 'facilityLibrary' | 'facilitySports' | 'facilityArts' | 'classroom' | 'transportBus';
}

export interface NewsEventItem {
  id: string;
  type: 'News' | 'Event' | 'Notice';
  date: string;
  month: 'Jan' | 'Feb' | 'Mar' | 'Apr';
  title: string;
  summary: string;
  pinned?: boolean;
}

export interface FeeTier {
  gradeGroup: string;
  annualTuitionInr: number;
  termFeeInr: number;
  labTechFeeInr: number;
  dueDate: string;
}

export interface BusRoute {
  routeNo: string;
  zone: string;
  stops: string[];
  pickupTime: string;
  annualTransportInr: number;
  gpsActive: boolean;
}

export interface PortalRecordSet {
  student: {
    id: string;
    name: string;
    grade: string;
    house: string;
    attendancePct: number;
    mentor: string;
    homework: { id: string; subject: string; task: string; due: string; done: boolean }[];
    timetable: { day: string; p1: string; p2: string; p3: string; p4: string }[];
    examResults: { subject: string; term1: number; max: number; grade: string }[];
  };
  parent: {
    id: string;
    parentName: string;
    childName: string;
    childGrade: string;
    childAttendancePct: number;
    pendingFeeInr: number;
    teacherNote: string;
    childHomework: { subject: string; status: string; due: string }[];
    childResults: { subject: string; score: string; remark: string }[];
  };
  teacher: {
    id: string;
    teacherName: string;
    assignedClass: string;
    subject: string;
    myStudentsSampleRoster: { roll: string; name: string; presentToday: boolean; homeworkStatus: string }[];
    teachingSchedule: { period: string; time: string; classRoom: string; topic: string }[];
    gradingQueue: { title: string; classRoom: string; pendingCount: number }[];
  };
}

export interface HouseStanding {
  id: string;
  name: string;
  motto: string;
  color: string;
  captainSample: string;
  academicPts: number;
  sportsPts: number;
  artsPts: number;
}

export interface DailyDiaryEntry {
  childId: string;
  childLabel: string;
  ageGroup: string;
  dateLabel: string;
  mood: string;
  mealStatus: string;
  napWindow: string;
  activities: { time: string; icon: string; title: string; detail: string }[];
  teacherObservation: string;
}

export interface OnlineAssignment {
  id: string;
  subject: string;
  title: string;
  teacher: string;
  dueDate: string;
  points: number;
  status: 'Pending' | 'Submitted (Demo)';
}

export interface LiveClassSession {
  id: string;
  subject: string;
  grade: string;
  time: string;
  faculty: string;
  roomLink: string;
}

export interface ClubItem {
  id: string;
  name: string;
  category: 'Athletics' | 'Performing Arts' | 'Visual Arts' | 'STEM';
  scheduleSlot: string;
  coach: string;
  seatsLeft: number;
  maxSeats: number;
}

export interface TourZone {
  id: string;
  zoneName: string;
  floor: string;
  highlights: string[];
  imageKey: keyof SchoolImageSet;
  description: string;
}

export interface SchoolConfig {
  id: SchoolTemplateId;
  schoolName: string;
  shortName: string;
  established: string;
  boardTag: string;
  motto: string;
  helpline: string;
  email: string;
  address: string;
  specialFeature:
    | 'house-leaderboard'
    | 'parent-daily-diary'
    | 'online-classes-assignments'
    | 'club-registration'
    | 'virtual-tour-multilang';
  specialTitle: string;
  theme: {
    bg: string;
    surface: string;
    surfaceAlt: string;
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
  images: SchoolImageSet;
  heroTitle: string;
  heroSubtitle: string;
  heroMetrics: { label: string; value: string }[];
  principal: {
    name: string;
    credentials: string;
    message: string;
  };
  vision: string;
  mission: string;
  achievements: { year: string; title: string; metric: string }[];
  gradeBands: GradeBand[];
  faculty: FacultyMember[];
  facilities: FacilityItem[];
  newsEvents: NewsEventItem[];
  fees: FeeTier[];
  busRoutes: BusRoute[];
  downloads: { name: string; size: string; category: string }[];
  faqs: { q: string; a: string }[];
  safetyPolicies: string[];
  portals: PortalRecordSet;
  // Special feature datasets
  houses?: HouseStanding[];
  diaryEntries?: DailyDiaryEntry[];
  liveClasses?: LiveClassSession[];
  assignments?: OnlineAssignment[];
  clubs?: ClubItem[];
  tourZones?: TourZone[];
}

function buildCommonFees(base: number): FeeTier[] {
  return [
    { gradeGroup: 'Kindergarten (Nursery – UKG)', annualTuitionInr: base, termFeeInr: Math.round(base * 0.35), labTechFeeInr: 4500, dueDate: '10 Jan 2027' },
    { gradeGroup: 'Primary Wing (Grades 1 – 5)', annualTuitionInr: Math.round(base * 1.18), termFeeInr: Math.round(base * 0.41), labTechFeeInr: 6800, dueDate: '10 Jan 2027' },
    { gradeGroup: 'Middle School (Grades 6 – 8)', annualTuitionInr: Math.round(base * 1.32), termFeeInr: Math.round(base * 0.46), labTechFeeInr: 9200, dueDate: '10 Jan 2027' },
    { gradeGroup: 'Senior School (Grades 9 – 12)', annualTuitionInr: Math.round(base * 1.54), termFeeInr: Math.round(base * 0.52), labTechFeeInr: 12400, dueDate: '10 Jan 2027' },
  ];
}

function buildCommonRoutes(prefix: string): BusRoute[] {
  return [
    { routeNo: `${prefix}-R1`, zone: 'North Heritage Corridor', stops: ['Collectorate Gate', 'Rose Garden Stop', 'Civic Library', 'Main Campus'], pickupTime: '07:15 AM', annualTransportInr: 22400, gpsActive: true },
    { routeNo: `${prefix}-R2`, zone: 'Central Tech Avenue', stops: ['Metro Station East', 'Innovation Park', 'Lakeview Circle', 'Main Campus'], pickupTime: '07:25 AM', annualTransportInr: 24800, gpsActive: true },
    { routeNo: `${prefix}-R3`, zone: 'South Botanical Township', stops: ['Cedar Villas', 'Greenway Cross', 'Botanical Arch', 'Main Campus'], pickupTime: '07:10 AM', annualTransportInr: 26200, gpsActive: true },
  ];
}

export const SCHOOL_TEMPLATES: Record<SchoolTemplateId, SchoolConfig> = {
  // =========================================================================
  // 1. CLASSIC ACADEMY (Navy & Gold · House System & Merit Leaderboard)
  // =========================================================================
  'school-corporate': {
    id: 'school-corporate',
    schoolName: "St. Bede's Charter Academy",
    shortName: "St. Bede's",
    established: 'Est. 1968',
    boardTag: 'CBSE & Cambridge Path · K–12',
    motto: 'Veritas, Disciplina et Servitium',
    helpline: '+91 44 2610 1968',
    email: 'admissions@stbedescharter.edu.demo',
    address: '14 Heritage Quadrangle Road, Kilpauk, Chennai 600010',
    specialFeature: 'house-leaderboard',
    specialTitle: 'House System & Merit Leaderboard',
    theme: {
      bg: '#FBF9F5',
      surface: '#FFFFFF',
      surfaceAlt: '#F3EFE6',
      text: '#0F172A',
      muted: '#475569',
      primary: '#0F274A',
      accent: '#C59B27',
      heroBg: 'linear-gradient(135deg, #091933 0%, #0F274A 65%, #1E3A5F 100%)',
      heroText: '#FFFFFF',
      border: '#E2D9C5',
      headingFont: "'Libre Baskerville', Georgia, serif",
      bodyFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      radius: 10,
    },
    images: SCHOOL_IMAGES['school-corporate'],
    heroTitle: 'Character, Scholarship & Four Proud Houses Since 1968.',
    heroSubtitle: 'An enduring collegiate K–12 academy uniting rigorous board scholarship, Oxford-style debate, choral music, and the Inter-House Merit Championship.',
    heroMetrics: [
      { label: 'Board Distinctions', value: '98.4%' },
      { label: 'Heritage Houses', value: '4 Houses' },
      { label: 'Campus Acreage', value: '18 Acres' },
      { label: 'Student : Faculty', value: '12 : 1' },
    ],
    principal: {
      name: 'Dr. Arthur Pendelton, Ph.D.',
      credentials: 'M.A. History (Oxon), Ph.D. Education Leadership · 28 Years Tenure',
      message:
        'At St. Bede’s Charter Academy, education extends well beyond examination scores. Our historic House System places every pupil from Grade 1 to Grade 12 into a supportive family of peers—building integrity, public speaking poise, and quiet academic courage.',
    },
    vision: 'To cultivate principled scholars who lead with civic compassion, classical rigor, and scientific curiosity.',
    mission: 'Provide balanced K–12 learning anchored in small seminar classes, daily co-curricular House mentorship, and inclusive scholarships.',
    achievements: [
      { year: '2026', title: 'National Inter-School Debate & Rhetoric Cup (Sample)', metric: '1st Place' },
      { year: '2025', title: 'Senior Secondary 100% Distinction Aggregate', metric: '94.6% Batch Avg' },
      { year: '2024', title: 'Green Heritage Architectural Conservation Award', metric: 'Gold Seal' },
    ],
    gradeBands: [
      { band: 'Junior Wing', grades: 'Nursery – Grade 5', curriculum: 'Structured Literacy & Numeracy', subjects: ['English Literature', 'Mental Mathematics', 'World Around Us', 'Visual Art', 'Choral Sight-Singing'], ratio: '10:1', syllabusDoc: 'StBedes_Junior_Handbook_Sample.pdf' },
      { band: 'Middle Preparatory', grades: 'Grades 6 – 8', curriculum: 'Foundation Sciences & Rhetoric', subjects: ['Integrated Physics & Chemistry', 'Algebra & Geometry', 'Classical Debate', 'Computer Science', 'Tamil / French'], ratio: '12:1', syllabusDoc: 'StBedes_Middle_Curriculum_Sample.pdf' },
      { band: 'Senior Collegiate', grades: 'Grades 9 – 12', curriculum: 'CBSE / AS-Level Pathways', subjects: ['Pure Mathematics', 'Laboratory Sciences', 'Economics & History', 'Artificial Intelligence', 'Research Thesis'], ratio: '14:1', syllabusDoc: 'StBedes_Senior_Prospectus_Sample.pdf' },
    ],
    faculty: [
      { id: 'f1', name: 'Prof. Eleanor Vance', department: 'Humanities & Languages', designation: 'Chair of Literature & Rhetoric', qualifications: 'M.Phil English, B.Ed.', experienceYears: 19, photoKey: 'faculty1', bio: 'Coaches the Academy Parliamentary Debate Society and directs annual Shakespeare readings.' },
      { id: 'f2', name: 'Dr. Harish Deshmukh', department: 'Sciences', designation: 'Dean of Natural Sciences', qualifications: 'Ph.D. Organic Chemistry', experienceYears: 16, photoKey: 'faculty2', bio: 'Leads Olympiad wet-lab fellowships and mentors student environmental water-testing papers.' },
      { id: 'f3', name: 'Ms. Claire Whitaker', department: 'Humanities & Languages', designation: 'Director of Debate & Houses', qualifications: 'M.A. International Policy', experienceYears: 11, photoKey: 'faculty3', bio: 'Coordinates Inter-House elocution fixtures and university essay counseling for Grade 12.' },
    ],
    facilities: [
      { id: 'fac-1', name: 'Faraday Senior Science Quadrangle', category: 'Laboratories', capacity: '36 Benches × 3 Labs', description: 'Dedicated wet-chemistry fume hoods, optics darkroom, and specimen microscopy tables.', imageKey: 'facilityScience' },
      { id: 'fac-2', name: 'Archbishop Library & Reading Oak Hall', category: 'Archives & Print', capacity: '28,000+ Volumes', description: 'Double-height timber reading room housing quiet research booths and reference folios.', imageKey: 'facilityLibrary' },
      { id: 'fac-3', name: 'Memorial Cricket Pavilion & Field', category: 'Athletics', capacity: 'Turf + 4 Turf Nets', description: 'Full-scale cricket oval, pavilion scoreboard, and inter-house athletics lanes.', imageKey: 'facilitySports' },
      { id: 'fac-4', name: 'Founders Proscenium & Choir Hall', category: 'Music & Drama', capacity: '650 Seats', description: 'Acoustic oak paneling, concert grand piano, and brass ensemble stage.', imageKey: 'facilityArts' },
    ],
    newsEvents: [
      { id: 'ne1', type: 'Notice', date: '2027-01-06', month: 'Jan', title: 'Admissions Open: Kindergarten & Grades 1–9 (Sample)', summary: 'Online enquiry forms close February 15 with House induction in March.', pinned: true },
      { id: 'ne2', type: 'Event', date: '2027-01-22', month: 'Jan', title: 'Founder’s Speech Day & Inter-House Cup', summary: 'Phoenix House and Griffin House lead the standings heading into Debate Finals.' },
      { id: 'ne3', type: 'News', date: '2027-02-11', month: 'Feb', title: 'Chemistry Olympiad Silver Medal Honors (Sample)', summary: 'Three Grade 11 scholars qualify for the regional finals camp.' },
      { id: 'ne4', type: 'Event', date: '2027-03-14', month: 'Mar', title: 'Annual Polyphonic Choir Recital', summary: 'Open to parents and alumni at the Founders Proscenium at 6:00 PM.' },
    ],
    fees: buildCommonFees(78000),
    busRoutes: buildCommonRoutes('SB'),
    downloads: [
      { name: 'Admissions Prospectus 2026–27 (Demo PDF)', size: '1.8 MB', category: 'Admissions' },
      { name: 'House System Code & Merit Rubric (Demo PDF)', size: '640 KB', category: 'Student Life' },
      { name: 'Morning Assembly & Exam Calendar (Demo PDF)', size: '420 KB', category: 'Calendar' },
      { name: 'Transport Routes & Dress Code Handbook (Demo PDF)', size: '950 KB', category: 'Operations' },
    ],
    faqs: [
      { q: 'How are new students assigned to one of the 4 Houses?', a: 'Siblings join the same heritage house by default; first-generation pupils are balanced across Phoenix, Griffin, Orion, and Pegasus at admission.' },
      { q: 'Is the online fee portal live or simulated?', a: 'It is strictly a sample demo workflow showing itemized receipts and transport totals—no real money or card data is processed.' },
      { q: 'What safety checks apply to school buses?', a: 'All buses carry female attendants, RFID boarding scans, dual-camera DVR feeds, and parent SMS stop alerts.' },
    ],
    safetyPolicies: [
      '24×7 CCTV coverage across perimeter gates, staircases, corridors, and loading bays.',
      'Mandatory background verification and child-safeguarding training for all staff and transport crew.',
      'Strict digital visitor badge gate check; no unauthorized campus entry during teaching hours.',
      'Filtered educational web proxy and device ethics charter for all senior computer labs.',
    ],
    portals: {
      student: {
        id: 'STU-101',
        name: 'Aarav Kulkarni (Sample Student)',
        grade: 'Grade 8-A',
        house: 'Phoenix House',
        attendancePct: 96,
        mentor: 'Prof. Eleanor Vance',
        homework: [
          { id: 'hw1', subject: 'History', task: 'Analyze Constitutional Charter Excerpt (500 words)', due: '30 Dec 2026', done: false },
          { id: 'hw2', subject: 'Chemistry', task: 'Complete Titration Lab Worksheet #4', due: '02 Jan 2027', done: true },
        ],
        timetable: [
          { day: 'Monday', p1: 'Mathematics', p2: 'English Lit', p3: 'Physics Lab', p4: 'House Debate' },
          { day: 'Tuesday', p1: 'History', p2: 'Chemistry', p3: 'Computer Sci', p4: 'Choir / Sports' },
        ],
        examResults: [
          { subject: 'English Literature', term1: 92, max: 100, grade: 'A+' },
          { subject: 'Mathematics', term1: 95, max: 100, grade: 'A+' },
          { subject: 'Natural Sciences', term1: 89, max: 100, grade: 'A' },
        ],
      },
      parent: {
        id: 'PAR-201',
        parentName: 'Mr. Rajesh Kulkarni (Sample Parent)',
        childName: 'Aarav Kulkarni (Only Your Child)',
        childGrade: 'Grade 8-A · Phoenix House',
        childAttendancePct: 96,
        pendingFeeInr: 27300,
        teacherNote: 'Aarav earned +15 Phoenix House merit points for clear debate rebuttal on Tuesday.',
        childHomework: [
          { subject: 'History Essay', status: 'Pending', due: '30 Dec 2026' },
          { subject: 'Chemistry Worksheet #4', status: 'Submitted', due: 'Done' },
        ],
        childResults: [
          { subject: 'English Literature', score: '92 / 100', remark: 'Articulate & analytical' },
          { subject: 'Mathematics', score: '95 / 100', remark: 'Consistent problem-solving' },
        ],
      },
      teacher: {
        id: 'TCH-301',
        teacherName: 'Prof. Eleanor Vance (Logged-in Educator)',
        assignedClass: 'Grade 8-A Homeroom & Phoenix House',
        subject: 'English Literature & Rhetoric',
        myStudentsSampleRoster: [
          { roll: '8A-01', name: 'Sample Pupil #01', presentToday: true, homeworkStatus: 'Submitted' },
          { roll: '8A-02', name: 'Sample Pupil #02', presentToday: true, homeworkStatus: 'Pending' },
          { roll: '8A-03', name: 'Sample Pupil #03', presentToday: false, homeworkStatus: 'Excused' },
        ],
        teachingSchedule: [
          { period: 'Period 1', time: '08:30 AM', classRoom: 'Hall 8-A', topic: 'Poetry Scansion & Meter' },
          { period: 'Period 3', time: '10:45 AM', classRoom: 'Debate Room', topic: 'Motion Framing Seminar' },
        ],
        gradingQueue: [
          { title: 'Parliamentary Rebuttal Outlines', classRoom: 'Grade 8-A', pendingCount: 14 },
        ],
      },
    },
    houses: [
      { id: 'phoenix', name: 'Phoenix House', motto: 'Rise in Honor', color: '#DC2626', captainSample: 'K. Raghav (G12)', academicPts: 480, sportsPts: 390, artsPts: 310 },
      { id: 'griffin', name: 'Griffin House', motto: 'Strength & Wisdom', color: '#1D4ED8', captainSample: 'S. Mirnalini (G12)', academicPts: 465, sportsPts: 410, artsPts: 295 },
      { id: 'orion', name: 'Orion House', motto: 'Reach Beyond', color: '#047857', captainSample: 'D. Karthik (G12)', academicPts: 440, sportsPts: 375, artsPts: 335 },
      { id: 'pegasus', name: 'Pegasus House', motto: 'Swift & Noble', color: '#B45309', captainSample: 'N. Tanvi (G12)', academicPts: 450, sportsPts: 355, artsPts: 325 },
    ],
  },

  // =========================================================================
  // 2. LITTLE LEARNERS (Bright & Playful · Parent Daily Activity Diary)
  // =========================================================================
  'school-dashboard': {
    id: 'school-dashboard',
    schoolName: 'Sunbeam Montessori & Primary',
    shortName: 'Sunbeam',
    established: 'Est. 2012',
    boardTag: 'Montessori & Early Primary · Pre-K to Grade 5',
    motto: 'Play, Wonder, Grow Together!',
    helpline: '+91 80 4122 8890',
    email: 'hello@sunbeammontessori.edu.demo',
    address: '27 Blossom Lane, Indiranagar, Bengaluru 560038',
    specialFeature: 'parent-daily-diary',
    specialTitle: 'Parent Daily Activity Diary',
    theme: {
      bg: '#FFFBEB',
      surface: '#FFFFFF',
      surfaceAlt: '#FEF3C7',
      text: '#1E293B',
      muted: '#64748B',
      primary: '#F97316',
      accent: '#0284C7',
      heroBg: 'linear-gradient(135deg, #FFEDD5 0%, #FEF08A 52%, #BAE6FD 100%)',
      heroText: '#0F172A',
      border: '#FDE68A',
      headingFont: "'Fredoka', 'Plus Jakarta Sans', sans-serif",
      bodyFont: "'Nunito', system-ui, sans-serif",
      radius: 20,
    },
    images: SCHOOL_IMAGES['school-dashboard'],
    heroTitle: 'Bright Mornings, Joyful Phonics & Safe Play Every Day.',
    heroSubtitle: 'Thoughtfully designed Montessori discovery rooms for ages 3–10, paired with real-time Parent Daily Activity Diaries covering meals, naps, stories, and joyful milestones.',
    heroMetrics: [
      { label: 'Class Size Cap', value: '18 Kids' },
      { label: 'Adults Per Room', value: '1 : 6' },
      { label: 'Daily Parent Updates', value: 'Live Diary' },
      { label: 'Safety Standard', value: 'Zero-Edge' },
    ],
    principal: {
      name: 'Mrs. Deepa Krishnamurthy',
      credentials: 'AMI Montessori Diploma, M.Ed. Early Childhood · 18 Years',
      message:
        'Early childhood is not a race—it is an age of wonder. At Sunbeam, zero-sharp-corner rooms, tactile wooden materials, and transparent daily parent activity notes help every child feel deeply secure and proud.',
    },
    vision: 'Make the foundational years warm, curiosity-driven, pressure-free, and connected with every parent.',
    mission: 'Blend hands-on Montessori sensory learning with playful phonics, nature gardening, and verified child safety.',
    achievements: [
      { year: '2026', title: 'Early Childhood Joyful Learning Prize (Sample)', metric: 'State Top 5' },
      { year: '2025', title: '100% Parent Satisfaction on Safety & Hygiene Audits', metric: '4.95 / 5.0' },
      { year: '2024', title: 'Plastic-Free Tactile Classroom Initiative', metric: 'Certified' },
    ],
    gradeBands: [
      { band: 'Seedlings', grades: 'Nursery & LKG (Ages 3–5)', curriculum: 'AMI Sensory & Motor Discovery', subjects: ['Practical Life Corner', 'Phonics Song Circle', 'Sand & Clay Modelling', 'Rhythm & Movement', 'Nature Watering'], ratio: '6:1', syllabusDoc: 'Sunbeam_Seedlings_Guide_Sample.pdf' },
      { band: 'Sprouts', grades: 'UKG & Grade 1–2', curriculum: 'Storybook Reading & Number Beads', subjects: ['Storyteller Reading', 'Golden Bead Math', 'Botanical Journal', 'Puppet Theatre', 'Conversational Tamil / Hindi'], ratio: '8:1', syllabusDoc: 'Sunbeam_Sprouts_Plan_Sample.pdf' },
      { band: 'Explorers', grades: 'Grades 3 – 5', curriculum: 'Experiential Primary CBSE Path', subjects: ['Hands-On Science', 'Creative Writing', 'Abacus & Geometry', 'Coding Blocks', 'Eco Craft Studio'], ratio: '10:1', syllabusDoc: 'Sunbeam_Explorers_Syllabus_Sample.pdf' },
    ],
    faculty: [
      { id: 'sf1', name: 'Ms. Hannah Brooks', department: 'Humanities & Languages', designation: 'Lead AMI Montessori Guide', qualifications: 'AMI Primary Diploma, B.Ed.', experienceYears: 12, photoKey: 'faculty1', bio: 'Designs multi-sensory language games and phonetic story trays for UKG readers.' },
      { id: 'sf2', name: 'Mrs. Sneha Kulkarni', department: 'Arts & Athletics', designation: 'Early Art & Clay Mentor', qualifications: 'B.F.A., Child Art Therapy Cert.', experienceYears: 9, photoKey: 'faculty2', bio: 'Leads safe natural-dye finger painting and terrace pottery tables.' },
      { id: 'sf3', name: 'Mr. Jacob Mathews', department: 'Arts & Athletics', designation: 'Music & Rhythm Storyteller', qualifications: 'Trinity Music Grade 8', experienceYears: 10, photoKey: 'faculty3', bio: 'Runs cheerful morning ukulele circles and parachute team games.' },
    ],
    facilities: [
      { id: 's-f1', name: 'Sensory Wonder & Sand Discovery Lab', category: 'Montessori Room', capacity: '20 Children Max', description: 'Low maple shelves, tactile counting rods, leaf specimen trays, and zero-edge furniture.', imageKey: 'facilityScience' },
      { id: 's-f2', name: 'Cloud Pillow Picture Book Nook', category: 'Story Library', capacity: '4,200 Picture Books', description: 'Beanbag reading domes with bilingual storybooks and puppet theatre screens.', imageKey: 'facilityLibrary' },
      { id: 's-f3', name: 'Soft-Turf Splash & Hopscotch Garden', category: 'Play Ground', capacity: 'EPDM Cushioned Surface', description: 'Shaded tricycle loop, sensory herb planters, and supervised balance beams.', imageKey: 'facilitySports' },
      { id: 's-f4', name: 'Mini Stage & Puppet Art Loft', category: 'Creativity', capacity: 'Washable Floors', description: 'Non-toxic paint easels, clay wheels, and musical percussion wall.', imageKey: 'facilityArts' },
    ],
    newsEvents: [
      { id: 'sne1', type: 'Notice', date: '2027-01-09', month: 'Jan', title: 'Spring Montessori Orientation & Toy Open House (Sample)', summary: 'Walk through the zero-edge sensory rooms and meet classroom caregivers.', pinned: true },
      { id: 'sne2', type: 'Event', date: '2027-02-05', month: 'Feb', title: 'Teddy Bear Picnic & Parent Story Morning', summary: 'Parents read aloud favorite illustrated stories under the garden awning.' },
      { id: 'sne3', type: 'News', date: '2027-02-20', month: 'Feb', title: 'Sunbeam Organic Kitchen Wins Clean Plate Seal (Sample)', summary: 'Nut-free fresh fruit bowls and millet snacks prepared on campus.' },
      { id: 'sne4', type: 'Event', date: '2027-03-19', month: 'Mar', title: 'Little Hands Clay & Lantern Exhibition', summary: 'Every child displays one handmade clay bowl and lantern.' },
    ],
    fees: buildCommonFees(62000),
    busRoutes: buildCommonRoutes('SUN'),
    downloads: [
      { name: 'Parent Daily Diary Guide (Demo PDF)', size: '1.1 MB', category: 'Parent Tools' },
      { name: 'Nut-Free Healthy Snack Menu (Demo PDF)', size: '540 KB', category: 'Nutrition' },
      { name: 'Playgroup & Kindergarten Checklist (Demo PDF)', size: '780 KB', category: 'Admissions' },
    ],
    faqs: [
      { q: 'How does the Parent Daily Activity Diary work?', a: 'Teachers post structured meal, phonics, sensory play, and rest entries throughout the day; in this demo you can preview sample entries by child group and leave a parent reply.' },
      { q: 'Are student photographs posted publicly?', a: 'Never. We strictly protect child privacy—all website sample pages use safe illustrations and no real children’s photographs.' },
      { q: 'Is daycare or extended evening play available?', a: 'Yes, supervised Snack & Story extension until 5:30 PM is included for working parents.' },
    ],
    safetyPolicies: [
      'Zero sharp corners: rounded Baltic birch classroom furniture and soft EPDM outdoor surfacing.',
      'Nut-free fresh fruit kitchen with medical allergy wristbands verified twice daily.',
      'OTP & photo-verified parent pickup kiosk—no child released to unapproved visitors.',
      'Pediatric nurse on duty from 8:00 AM through late pickup closure.',
    ],
    portals: {
      student: {
        id: 'STU-102',
        name: 'Riya Anand (Sample Grade 3 Pupil)',
        grade: 'Grade 3-B (Explorers)',
        house: 'Sunny Yellows',
        attendancePct: 98,
        mentor: 'Ms. Hannah Brooks',
        homework: [
          { id: 'hw1', subject: 'Storybook', task: 'Draw 3 favorite animal facts in Nature Journal', due: '29 Dec 2026', done: true },
          { id: 'hw2', subject: 'Bead Math', task: 'Practice 3× multiplication array blocks', due: '31 Dec 2026', done: false },
        ],
        timetable: [
          { day: 'Monday', p1: 'Phonics Circle', p2: 'Golden Bead Math', p3: 'Fruit Break & Garden', p4: 'Clay Studio' },
          { day: 'Tuesday', p1: 'Story Corner', p2: 'Hands-On Science', p3: 'Ukulele Music', p4: 'Hopscotch Play' },
        ],
        examResults: [
          { subject: 'Reading Fluency', term1: 96, max: 100, grade: 'Shining Star' },
          { subject: 'Number Sense', term1: 94, max: 100, grade: 'Shining Star' },
        ],
      },
      parent: {
        id: 'PAR-202',
        parentName: 'Mrs. Kavitha Anand (Sample Parent)',
        childName: 'Riya Anand (Only Your Child)',
        childGrade: 'Grade 3-B · Sunbeam Primary',
        childAttendancePct: 98,
        pendingFeeInr: 14500,
        teacherNote: 'Riya shared her clay butterfly generously during today’s afternoon circle!',
        childHomework: [
          { subject: 'Multiplication Array Blocks', status: 'Pending', due: '31 Dec 2026' },
          { subject: 'Nature Journal Animals', status: 'Completed', due: 'Done' },
        ],
        childResults: [
          { subject: 'Reading Fluency', score: '96 / 100', remark: 'Expressive read-aloud skills' },
          { subject: 'Number Sense', score: '94 / 100', remark: 'Strong mental addition' },
        ],
      },
      teacher: {
        id: 'TCH-302',
        teacherName: 'Ms. Hannah Brooks (Logged-in Guide)',
        assignedClass: 'Grade 3-B Explorers & UKG Phonics',
        subject: 'Montessori Language & Reading',
        myStudentsSampleRoster: [
          { roll: '3B-01', name: 'Sample Child #01', presentToday: true, homeworkStatus: 'Completed' },
          { roll: '3B-02', name: 'Sample Child #02', presentToday: true, homeworkStatus: 'In Diary' },
        ],
        teachingSchedule: [
          { period: '09:00 AM', time: '09:00–10:15', classRoom: 'Sunflower Room', topic: 'Phonetic Blending Trays' },
          { period: '11:30 AM', time: '11:30–12:30', classRoom: 'Cloud Library', topic: 'Guided Reading Circle' },
        ],
        gradingQueue: [
          { title: 'Parent Daily Diary Evening Notes', classRoom: 'Sunflower Room', pendingCount: 6 },
        ],
      },
    },
    diaryEntries: [
      {
        childId: 'nursery-sample',
        childLabel: 'Sample Child A (Nursery · Age 3.5)',
        ageGroup: 'Seedlings Room',
        dateLabel: 'Sample Daily Log · 28 Dec 2026',
        mood: 'Cheerful & Curious',
        mealStatus: 'Finished Apple Slices & Vegetable Khichdi',
        napWindow: '1:05 PM – 2:10 PM (Restful)',
        activities: [
          { time: '09:15 AM', icon: 'Blocks', title: 'Pink Tower Stacking', detail: 'Completed 10 wooden graduated cubes independently.' },
          { time: '10:45 AM', icon: 'Paint', title: 'Natural Beetroot Finger Paint', detail: 'Mixed primary red and yellow patterns on craft paper.' },
          { time: '11:45 AM', icon: 'Garden', title: 'Herb Garden Watering', detail: 'Watered mint and basil pots using miniature cans.' },
        ],
        teacherObservation: 'Wait-turn skills during morning parachute game were wonderful today.',
      },
      {
        childId: 'ukg-sample',
        childLabel: 'Sample Child B (UKG · Age 5)',
        ageGroup: 'Sprouts Room',
        dateLabel: 'Sample Daily Log · 28 Dec 2026',
        mood: 'Energetic Storyteller',
        mealStatus: 'Finished Banana Bread & Warm Milk',
        napWindow: 'Quiet Reading Rest (20 min)',
        activities: [
          { time: '09:00 AM', icon: 'Phonics', title: 'Sandpaper Letter Tracing', detail: 'Blended 8 consonant-vowel-consonant words cleanly.' },
          { time: '10:30 AM', icon: 'Math', title: 'Golden Bead Exchange Game', detail: 'Exchanged units into ten-bars with partner.' },
          { time: '01:30 PM', icon: 'Music', title: 'Ukulele Action Rhymes', detail: 'Led hand-clapping rhythm beat for table group.' },
        ],
        teacherObservation: 'Asked thoughtful questions during butterfly lifecycle storybook circle.',
      },
    ],
  },

  // =========================================================================
  // 3. SMART SCHOOL (Teal & Modern · Online Classes & Assignment Submission)
  // =========================================================================
  'school-editorial': {
    id: 'school-editorial',
    schoolName: 'NovaSpark Smart STEM School',
    shortName: 'NovaSpark',
    established: 'Est. 2016',
    boardTag: 'Hybrid STEM & AI-Ready CBSE · Grades 1–12',
    motto: 'Think Algorithmically. Build Sustainably.',
    helpline: '+91 40 4901 2026',
    email: 'desk@novaspark.edu.demo',
    address: '82 Cyber Innovation Park Road, Hitec City, Hyderabad 500081',
    specialFeature: 'online-classes-assignments',
    specialTitle: 'Online Classes & Assignment Submission',
    theme: {
      bg: '#F8FAFC',
      surface: '#FFFFFF',
      surfaceAlt: '#F0FDFA',
      text: '#0F172A',
      muted: '#475569',
      primary: '#0F766E',
      accent: '#4338CA',
      heroBg: 'linear-gradient(135deg, #042F2E 0%, #0F766E 58%, #312E81 100%)',
      heroText: '#FFFFFF',
      border: '#CCFBF1',
      headingFont: "'Space Grotesk', system-ui, sans-serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      radius: 12,
    },
    images: SCHOOL_IMAGES['school-editorial'],
    heroTitle: 'Hybrid Smart Classrooms Built for Young Scientists & Coders.',
    heroSubtitle: 'Seamlessly connects interactive 4K smart boards on campus with live hybrid classes, instant assignment submissions, 3D fabrication studios, and individualized academic analytics.',
    heroMetrics: [
      { label: 'Smart Interactive Rooms', value: '54 Rooms' },
      { label: 'Robotics & PCB Labs', value: '4 Studios' },
      { label: 'LMS Assignment Sync', value: 'Real-Time' },
      { label: 'Olympiad Qualifiers', value: '140+ (Sample)' },
    ],
    principal: {
      name: 'Dr. Arvind Subramanian',
      credentials: 'Ph.D. Educational Technology · Former Dean of STEM Curriculum',
      message:
        'Modern learners thrive when classroom theory connects immediately to digital simulation and hands-on prototyping. Our blended classroom platform keeps absent or remote students synced seamlessly with live classes and rubric-graded submissions.',
    },
    vision: 'Turn every classroom into a collaborative laboratory of computational thinking, scientific ethics, and clear communication.',
    mission: 'Deliver hybrid offline-and-online K–12 mastery with open hardware kits, automated rubric feedback, and balanced screen-wellness breaks.',
    achievements: [
      { year: '2026', title: 'National Youth Robotics & Rover Challenge (Sample)', metric: 'Best Innovation' },
      { year: '2025', title: '100% Digital Literacy & Cloud Classroom Deployment', metric: 'ISO-27001 Safe' },
      { year: '2024', title: 'Clean Energy Solar Microgrid Campus Certification', metric: '75% Solar Powered' },
    ],
    gradeBands: [
      { band: 'Foundational Tech', grades: 'Grades 1 – 5', curriculum: 'Visual Coding & Environmental Discovery', subjects: ['Block Programming', 'Singapore Math', 'Interactive Phonics', 'Brick Engineering', 'Environmental Lab'], ratio: '12:1', syllabusDoc: 'NovaSpark_Primary_STEM_Sample.pdf' },
      { band: 'Maker Middle', grades: 'Grades 6 – 8', curriculum: 'Python, Electronics & Analytical Core', subjects: ['Python & Web Foundations', 'Circuit Soldering Lab', 'Algebraic Modeling', 'Applied Physics', 'Design Thinking'], ratio: '14:1', syllabusDoc: 'NovaSpark_Maker_Middle_Sample.pdf' },
      { band: 'Senior Research', grades: 'Grades 9 – 12', curriculum: 'CBSE Science/Commerce + Capstone Track', subjects: ['Data Science & Calculus', 'Organic Synthesis', 'Autonomous Mechatronics', 'Macroeconomics', 'Technical Rhetoric'], ratio: '15:1', syllabusDoc: 'NovaSpark_Senior_Track_Sample.pdf' },
    ],
    faculty: [
      { id: 'tf1', name: 'Ms. Rhea Chatterjee', department: 'Mathematics & Tech', designation: 'Head of Robotics & AI Lab', qualifications: 'M.Tech Mechatronics, B.Ed.', experienceYears: 11, photoKey: 'faculty1', bio: 'Mentors autonomous rover teams and designs micro-controller lab practicums for Grades 5–11.' },
      { id: 'tf2', name: 'Mr. Owen Sterling', department: 'Mathematics & Tech', designation: 'EdTech & Coding Architect', qualifications: 'M.S. Computer Science', experienceYears: 14, photoKey: 'faculty2', bio: 'Maintains the school’s hybrid LMS portal, Git labs, and safe offline coding sandboxes.' },
      { id: 'tf3', name: 'Dr. Farah Siddiqui', department: 'Sciences', designation: 'Senior Physics Mentor', qualifications: 'Ph.D. Solid State Physics', experienceYears: 15, photoKey: 'faculty3', bio: 'Runs optical spectrometry workshops and Olympiad physics problem-solving sprints.' },
    ],
    facilities: [
      { id: 'ns-f1', name: 'Turing Maker & 3D Fabrication Lab', category: 'Robotics & STEM', capacity: '18 3D Printers + CNC', description: 'ESD-safe electronics benches, laser cutters, and autonomous line-follower tracks.', imageKey: 'facilityScience' },
      { id: 'ns-f2', name: 'Cloud & Quiet Digital Library Pods', category: 'Knowledge Hub', capacity: '16,000 Print + e-Journals', description: 'Acoustic study pods, research tablets, and curated STEM periodicals.', imageKey: 'facilityLibrary' },
      { id: 'ns-f3', name: 'EV Fleet & Telemetry Depot', category: 'Green Transport', capacity: '100% GPS Monitored', description: 'Zero-tailpipe electric school shuttles with live parent ETA telemetry.', imageKey: 'transportBus' },
      { id: 'ns-f4', name: 'Studio Broadcast & Smart Boards', category: 'Media & Hybrid', capacity: '4K Dual Lecture Capture', description: 'Recordable dual-screen smart boards capturing crystal-clear diagrams for absent pupils.', imageKey: 'classroom' },
    ],
    newsEvents: [
      { id: 'ns-ne1', type: 'Notice', date: '2027-01-05', month: 'Jan', title: 'Winter Coding Boot-Camp & Hardware Kit Distribution (Sample)', summary: 'Grades 6–9 pick up Raspberry Pi starter trays from Maker Lab B.', pinned: true },
      { id: 'ns-ne2', type: 'Event', date: '2027-01-27', month: 'Jan', title: 'HackJr Inter-School Robotics Demo Day', summary: 'Live rover obstacle runs streamed via the Smart School Classroom Hub.' },
      { id: 'ns-ne3', type: 'News', date: '2027-02-14', month: 'Feb', title: 'Zero-Paper Term 2 Assignment Rollout Complete (Sample)', summary: 'Over 99.1% of weekly STEM worksheets submitted with transparent rubric feedback.' },
      { id: 'ns-ne4', type: 'Event', date: '2027-03-08', month: 'Mar', title: 'Astronomy Dome & Planetarium Night', summary: 'Parent-student telescope viewing hosted on the north observatory terrace.' },
    ],
    fees: buildCommonFees(84000),
    busRoutes: buildCommonRoutes('NS'),
    downloads: [
      { name: 'Hybrid LMS & Screen Wellness Guide (Demo PDF)', size: '910 KB', category: 'Digital Learning' },
      { name: 'Robotics Kit & Lab Safety Checklist (Demo PDF)', size: '520 KB', category: 'Safety' },
      { name: 'STEM Curriculum Roadmap Grades 1–12 (Demo PDF)', size: '1.6 MB', category: 'Academics' },
    ],
    faqs: [
      { q: 'How does the Online Classes & Assignment hub work?', a: 'Students can join scheduled live streams in one click, inspect rubric points, and upload sample lab PDFs or project links with instant submission timestamps.' },
      { q: 'Do younger grades spend all day on screens?', a: 'No! Strict screen-hygiene rules cap tablet usage under 35 minutes per day in Grades 1–4, prioritizing physical building blocks and notebooks.' },
      { q: 'Are student submissions in the demo sent to any server?', a: 'Everything is locally simulated in your browser; no files leave your device.' },
    ],
    safetyPolicies: [
      'Student classroom portal traffic encrypted with strict ad-free, tracker-free content filtering.',
      'Supervised soldering & laser-cutter interlocks requiring faculty keycard activation.',
      'Blue-light wellness policy with mandatory 20-20-20 outdoor eye breaks every period.',
      'GPS-tracked electric buses with RFID smart-card onboarding alerts.',
    ],
    portals: {
      student: {
        id: 'STU-103',
        name: 'Ishaan Verma (Sample Grade 9 Student)',
        grade: 'Grade 9-Tech (Turing Cohort)',
        house: 'Teal Node',
        attendancePct: 97,
        mentor: 'Ms. Rhea Chatterjee',
        homework: [
          { id: 'shw1', subject: 'Python Lab', task: 'Submit Binary Search Visualizer script (Demo)', due: '30 Dec 2026', done: false },
          { id: 'shw2', subject: 'Applied Physics', task: 'Upload Refraction Graph CSV dataset', due: '02 Jan 2027', done: true },
        ],
        timetable: [
          { day: 'Monday', p1: 'Live Hybrid Math', p2: 'Robotics Assembly', p3: 'Chemistry Wet Lab', p4: 'Technical Writing' },
          { day: 'Tuesday', p1: 'Data Structures', p2: 'Optics Lecture', p3: 'History Seminar', p4: 'Indoor Climber' },
        ],
        examResults: [
          { subject: 'Computer Science', term1: 98, max: 100, grade: 'O (Outstanding)' },
          { subject: 'Physics', term1: 93, max: 100, grade: 'A+' },
          { subject: 'Mathematics', term1: 95, max: 100, grade: 'A+' },
        ],
      },
      parent: {
        id: 'PAR-203',
        parentName: 'Mr. Vikram Verma (Sample Parent)',
        childName: 'Ishaan Verma (Only Your Child)',
        childGrade: 'Grade 9-Tech · NovaSpark',
        childAttendancePct: 97,
        pendingFeeInr: 29400,
        teacherNote: 'Ishaan led his 3-member robotics team to full sensor calibration ahead of deadline.',
        childHomework: [
          { subject: 'Binary Search Visualizer', status: 'Pending Upload', due: '30 Dec 2026' },
          { subject: 'Refraction Graph CSV', status: 'Graded (19/20)', due: 'Done' },
        ],
        childResults: [
          { subject: 'Computer Science', score: '98 / 100', remark: 'Clean modular code' },
          { subject: 'Physics', score: '93 / 100', remark: 'Thorough lab logs' },
        ],
      },
      teacher: {
        id: 'TCH-303',
        teacherName: 'Ms. Rhea Chatterjee (Logged-in Lead)',
        assignedClass: 'Grade 9-Tech Robotics & AI',
        subject: 'Robotics & Mechatronics',
        myStudentsSampleRoster: [
          { roll: '9T-01', name: 'Sample Scholar #01', presentToday: true, homeworkStatus: 'Submitted' },
          { roll: '9T-02', name: 'Sample Scholar #02', presentToday: true, homeworkStatus: 'Pending' },
          { roll: '9T-03', name: 'Sample Scholar #03', presentToday: true, homeworkStatus: 'Submitted' },
        ],
        teachingSchedule: [
          { period: 'Slot 1 (Live + Campus)', time: '09:00 AM', classRoom: 'Maker Lab A', topic: 'Ultrasonic PID Loop Control' },
          { period: 'Slot 4 (Office Hours)', time: '02:15 PM', classRoom: 'Online Stream #2', topic: 'Assignment Rubric Q&A' },
        ],
        gradingQueue: [
          { title: 'Ultrasonic Sensor Simulation Reports', classRoom: 'Grade 9-Tech', pendingCount: 11 },
        ],
      },
    },
    liveClasses: [
      { id: 'lc1', subject: 'Applied Physics — Wave Optics', grade: 'Grade 9-Tech', time: 'Live Now (Demo Room)', faculty: 'Dr. Farah Siddiqui', roomLink: 'ROOM-PHY-09' },
      { id: 'lc2', subject: 'Python Algorithms — Recursion Lab', grade: 'Grade 9-Tech', time: 'Starts 11:30 AM', faculty: 'Mr. Owen Sterling', roomLink: 'ROOM-CS-104' },
      { id: 'lc3', subject: 'Sustainability & Clean Energy Systems', grade: 'Grade 8–10', time: 'Starts 02:00 PM', faculty: 'Ms. Rhea Chatterjee', roomLink: 'ROOM-STEM-02' },
    ],
    assignments: [
      { id: 'asg-1', subject: 'Robotics', title: 'Circuit Diagram: Dual-Sensor Line Follower (Demo Submit)', teacher: 'Ms. Rhea Chatterjee', dueDate: '30 Dec 2026', points: 25, status: 'Pending' },
      { id: 'asg-2', subject: 'Physics', title: 'Prism Refraction Lab Data Sheet (.csv / .pdf)', teacher: 'Dr. Farah Siddiqui', dueDate: '04 Jan 2027', points: 20, status: 'Pending' },
      { id: 'asg-3', subject: 'Computer Science', title: 'Sorting Runtime Comparison Chart', teacher: 'Mr. Owen Sterling', dueDate: '24 Dec 2026', points: 30, status: 'Submitted (Demo)' },
    ],
  },

  // =========================================================================
  // 4. SPORTS & ARTS (Orange & Bold · Club & Activity Registration)
  // =========================================================================
  'school-visual': {
    id: 'school-visual',
    schoolName: 'ApexStride Sports & Arts Academy',
    shortName: 'ApexStride',
    established: 'Est. 2008',
    boardTag: 'Athletics, Conservatory & Academics · Grades 1–12',
    motto: 'Discipline on the Field. Grace on Stage.',
    helpline: '+91 20 6724 5500',
    email: 'academy@apexstride.edu.demo',
    address: '5 Stadium Boulevard, Koregaon Annex, Pune 411001',
    specialFeature: 'club-registration',
    specialTitle: 'Club & Activity Registration',
    theme: {
      bg: '#F9FAFB',
      surface: '#FFFFFF',
      surfaceAlt: '#FFF7ED',
      text: '#111827',
      muted: '#4B5563',
      primary: '#EA580C',
      accent: '#111827',
      heroBg: 'linear-gradient(125deg, #111827 0%, #431407 58%, #9A3412 100%)',
      heroText: '#FFFFFF',
      border: '#FED7AA',
      headingFont: "'Barlow Condensed', system-ui, sans-serif",
      bodyFont: "'DM Sans', system-ui, sans-serif",
      radius: 14,
    },
    images: SCHOOL_IMAGES['school-visual'],
    heroTitle: 'Train Like Champions. Create Without Limits.',
    heroSubtitle: 'Morning synthetic-track athletics, 50m Olympic aquatics, acoustic conservatory stages, and full CBSE scholarship tailored around flexible training schedules.',
    heroMetrics: [
      { label: 'Synthetic Track', value: '8-Lane 400m' },
      { label: 'Active Clubs & Ensembles', value: '42 Clubs' },
      { label: 'Soundproof Practice Pods', value: '18 Studios' },
      { label: 'Morning Sports Dietician', value: 'Included' },
    ],
    principal: {
      name: 'Coach Vikramaditya Sen',
      credentials: 'M.P.Ed., Former Asian Athletics Silver Finalist · 22 Years Leadership',
      message:
        'Young athletes and performing artists should never be forced to choose between their passion and rigorous academics. At ApexStride, morning block scheduling gives dedicated hours for track, swimming, orchestra, or studio painting before core classrooms begin.',
    },
    vision: 'Unlock kinetic intelligence, artistic mastery, and board-level academics under one unified roof.',
    mission: 'Provide floodlit Olympic training venues, conservatory acoustics, sports physiotherapy recovery, and stress-free academic catch-up mentoring.',
    achievements: [
      { year: '2026', title: 'National Junior Athletics 4×400m Gold Relay (Sample)', metric: 'Record Time' },
      { year: '2025', title: 'All-India Inter-School Theatre & Symphony Honors', metric: 'Best Stage Score' },
      { year: '2024', title: 'Zero-Injury Biomechanics Screening Rollout', metric: '100% Athletes' },
    ],
    gradeBands: [
      { band: 'Foundational Movement & Art', grades: 'Grades 1 – 5', curriculum: 'Gymnastics, Rhythm & Core Literary Foundation', subjects: ['Core English & Math', 'Basic Gymnastics', 'Swimming Fundamentals', 'Orff Percussion Music', 'Clay & Charcoal'], ratio: '10:1', syllabusDoc: 'ApexStride_Junior_Track_Sample.pdf' },
      { band: 'Youth Club Pathway', grades: 'Grades 6 – 8', curriculum: 'Specialization Trials & Integrated CBSE', subjects: ['STEM & Languages', 'Sprint & Jumps Biomechanics', 'Classical / Contemporary Music', 'Stage Craft & Acting', 'Digital Cinematography'], ratio: '12:1', syllabusDoc: 'ApexStride_Middle_Clubs_Sample.pdf' },
      { band: 'Varsity & Conservatory', grades: 'Grades 9 – 12', curriculum: 'Flexible Academic Block + Pro Mentorship', subjects: ['Kinesiology & Physiology', 'Physics / Commerce Streams', 'Portfolio Fine Arts', 'Sound Engineering', 'University Sports Recruitment'], ratio: '12:1', syllabusDoc: 'ApexStride_Senior_Conservatory_Sample.pdf' },
    ],
    faculty: [
      { id: 'af1', name: 'Maestro Ananya Bose', department: 'Arts & Athletics', designation: 'Chair of Classical & Contemporary Music', qualifications: 'M.Mus. Performance, Sangit Visharad', experienceYears: 17, photoKey: 'faculty1', bio: 'Conducts the 48-piece Academy Youth Philharmonic and coaches vocal harmonies.' },
      { id: 'af2', name: 'Mr. Marcus Vance', department: 'Arts & Athletics', designation: 'Head Track & Aquatics Coach', qualifications: 'NSNIS Diploma Athletics & Swim L3', experienceYears: 14, photoKey: 'faculty2', bio: 'Oversees electronic timing gates, hydration nutrition, and interstate tournament prep.' },
      { id: 'af3', name: 'Ms. Sofia Castellano', department: 'Arts & Athletics', designation: 'Fine Arts & Theatre Director', qualifications: 'M.F.A. Printmaking & Stage Design', experienceYears: 12, photoKey: 'faculty3', bio: 'Curates student sculpture fairs and directs annual black-box dramatic productions.' },
    ],
    facilities: [
      { id: 'sp-f1', name: 'Sprint Oval & Floodlit Basketball Arena', category: 'Athletics', capacity: '8-Lane Polyurethane Track', description: 'FIA-grade sprint lanes, long-jump pits, and hardwood NBA-dimension basketball court.', imageKey: 'facilitySports' },
      { id: 'sp-f2', name: 'Conservatory Acoustic Stage & Recording Wing', category: 'Performing Arts', capacity: '500 Seats + 18 Pods', description: 'Multi-track mixing desk, mirrored rehearsal barres, and grand piano hall.', imageKey: 'facilityArts' },
      { id: 'sp-f3', name: 'Sports Biomechanics & Nutrition Lab', category: 'Sports Science', capacity: 'VO2 & Posture Analysis', description: 'Gait-analysis treadmills, motion capture, and physiology study room.', imageKey: 'facilityScience' },
      { id: 'sp-f4', name: 'Arts Monograph & Quiet Study Reading Hall', category: 'Library & Lounge', capacity: '12,000+ Folios', description: 'Large-format photography, theatre script archives, and tutoring desks for tour athletes.', imageKey: 'facilityLibrary' },
    ],
    newsEvents: [
      { id: 'sp-ne1', type: 'Notice', date: '2027-01-08', month: 'Jan', title: 'Spring Semester Club & Conservatory Seat Allocation Open (Sample)', summary: 'Reserve evening studio hours and varsity squad trials inside Student Life.', pinned: true },
      { id: 'sp-ne2', type: 'Event', date: '2027-01-29', month: 'Jan', title: 'Twilight Invitational Track & Field Classic', summary: 'Inter-school relays, high jump, and 800m heats under stadium floodlights.' },
      { id: 'sp-ne3', type: 'News', date: '2027-02-18', month: 'Feb', title: 'Open Fine Arts & Guitar Acoustic Showcase (Sample)', summary: 'Grades 6–12 unveil term oils, ceramics, and unplugged ensembles.' },
      { id: 'sp-ne4', type: 'Event', date: '2027-03-21', month: 'Mar', title: 'Aquatic Time Trials & Parent Swim Gala', summary: 'Heat schedules published 72 hours prior in the athlete portal.' },
    ],
    fees: buildCommonFees(88000),
    busRoutes: buildCommonRoutes('APX'),
    downloads: [
      { name: '42 Clubs & Training Calendar Matrix (Demo PDF)', size: '1.4 MB', category: 'Clubs & Sports' },
      { name: 'Sports Medical Clearance & Hydration Guide (Demo PDF)', size: '510 KB', category: 'Safety & Wellness' },
      { name: 'Conservatory Audition & Portfolio Tips (Demo PDF)', size: '730 KB', category: 'Arts' },
    ],
    faqs: [
      { q: 'Can students join both an athletic squad and a music/arts club?', a: 'Yes! Our Club & Activity Registration matrix checks morning vs. evening slot timings automatically so students can combine, for example, Morning Swim + Evening Theatre.' },
      { q: 'Do athletes miss academic exams during away tournaments?', a: 'Never—tutors provide recorded modules and flexible compensatory test dates upon return.' },
      { q: 'Are club seats reserved permanently in this demo?', a: 'Registrations are stored interactively in your browser session with printable demo passes.' },
    ],
    safetyPolicies: [
      'Certified lifeguards (1:8 ratio) present at all hours on the 50m deck.',
      'Certified sports physiotherapist & paramedics stationed poolside and trackside.',
      'Strict anti-bullying & positive-coaching conduct charter signed by every coach.',
      'Zero unsupervised gym heavy-lifting below Grade 9; age-graded bodyweight progression only.',
    ],
    portals: {
      student: {
        id: 'STU-104',
        name: 'Kabir Malhotra (Sample Grade 10 Scholar)',
        grade: 'Grade 10-Varsity',
        house: 'Ember Track Squad',
        attendancePct: 95,
        mentor: 'Mr. Marcus Vance',
        homework: [
          { id: 'ahw1', subject: 'Kinesiology', task: 'Log 5-Day Resting Heart Rate Recovery Graph', due: '30 Dec 2026', done: false },
          { id: 'ahw2', subject: 'Music Theory', task: 'Harmonize 4-bar Acoustic Progression', due: '03 Jan 2027', done: true },
        ],
        timetable: [
          { day: 'Monday', p1: '06:30 Track Conditioning', p2: 'Core Mathematics', p3: 'Chemistry & Bio', p4: 'Evening Acoustic Band' },
          { day: 'Tuesday', p1: '06:30 Recovery Swim', p2: 'English Rhetoric', p3: 'Economics', p4: 'Theatre Rehearsal' },
        ],
        examResults: [
          { subject: 'Core Sciences', term1: 90, max: 100, grade: 'A+' },
          { subject: 'Kinesiology & PE', term1: 98, max: 100, grade: 'Distinction' },
        ],
      },
      parent: {
        id: 'PAR-204',
        parentName: 'Mrs. Sonia Malhotra (Sample Parent)',
        childName: 'Kabir Malhotra (Only Your Child)',
        childGrade: 'Grade 10-Varsity · Track & Music',
        childAttendancePct: 95,
        pendingFeeInr: 31200,
        teacherNote: 'Kabir shaved 0.4s off his 400m split and stayed current on all Physics modules.',
        childHomework: [
          { subject: 'Heart Rate Recovery Graph', status: 'Pending', due: '30 Dec 2026' },
          { subject: '4-Bar Acoustic Progression', status: 'Submitted', due: 'Done' },
        ],
        childResults: [
          { subject: 'Core Sciences', score: '90 / 100', remark: 'Balanced tournament focus' },
          { subject: 'Kinesiology & PE', score: '98 / 100', remark: 'Model discipline' },
        ],
      },
      teacher: {
        id: 'TCH-304',
        teacherName: 'Mr. Marcus Vance (Logged-in Coach)',
        assignedClass: 'Varsity Track Cohort & Grade 10 Sports Sci',
        subject: 'Sprint Mechanics & Sports Nutrition',
        myStudentsSampleRoster: [
          { roll: 'V10-01', name: 'Sample Athlete #01', presentToday: true, homeworkStatus: 'Logged' },
          { roll: 'V10-02', name: 'Sample Athlete #02', presentToday: true, homeworkStatus: 'Pending' },
        ],
        teachingSchedule: [
          { period: 'AM Block', time: '06:30 AM', classRoom: 'Track Lanes 1–4', topic: 'Block Starts & Acceleration' },
          { period: 'PM Seminar', time: '01:30 PM', classRoom: 'Biomechanics Lab', topic: 'Lactate Threshold & Hydration' },
        ],
        gradingQueue: [
          { title: 'Weekly Hydration & Split Logs', classRoom: 'Varsity Track Cohort', pendingCount: 8 },
        ],
      },
    },
    clubs: [
      { id: 'c1', name: 'Varsity Sprint & Relay Track Club', category: 'Athletics', scheduleSlot: 'Mon/Wed/Fri · 06:30 AM', coach: 'Mr. Marcus Vance', seatsLeft: 6, maxSeats: 24 },
      { id: 'c2', name: 'Olympic Lap Aquatics & Diving', category: 'Athletics', scheduleSlot: 'Tue/Thu · 06:30 AM', coach: 'Coach Tara Gill', seatsLeft: 4, maxSeats: 16 },
      { id: 'c3', name: 'Acoustic Guitar & Conservatory Band', category: 'Performing Arts', scheduleSlot: 'Mon/Wed · 04:00 PM', coach: 'Maestro Ananya Bose', seatsLeft: 9, maxSeats: 20 },
      { id: 'c4', name: 'Black-Box Theatre & Stage Design', category: 'Performing Arts', scheduleSlot: 'Tue/Thu · 04:00 PM', coach: 'Ms. Sofia Castellano', seatsLeft: 5, maxSeats: 18 },
      { id: 'c5', name: 'Oil Painting & Sculptural Ceramics', category: 'Visual Arts', scheduleSlot: 'Fri · 03:30 PM', coach: 'Ms. Sofia Castellano', seatsLeft: 7, maxSeats: 15 },
      { id: 'c6', name: 'Sports Drone Footage & Media Crew', category: 'STEM', scheduleSlot: 'Sat · 09:00 AM', coach: 'Mr. Dev Kapoor', seatsLeft: 8, maxSeats: 14 },
    ],
  },

  // =========================================================================
  // 5. INTERNATIONAL SCHOOL (Green & Minimal · Virtual Tour + EN/TA/HI)
  // =========================================================================
  'school-app-style': {
    id: 'school-app-style',
    schoolName: 'Verdant Valley International School',
    shortName: 'Verdant Valley',
    established: 'Est. 2019',
    boardTag: 'IB Continuum (PYP · MYP · DP) · K–12',
    motto: 'Rooted Locally. Connected Globally.',
    helpline: '+91 44 2250 9400',
    email: 'global@verdantvalley.edu.demo',
    address: '108 ECR Eco-Corridor, Akkarai, Chennai 600119',
    specialFeature: 'virtual-tour-multilang',
    specialTitle: 'Virtual Campus Tour & English/Tamil/Hindi Switcher',
    theme: {
      bg: '#FFFFFF',
      surface: '#F8FAFC',
      surfaceAlt: '#ECFDF5',
      text: '#0F172A',
      muted: '#475569',
      primary: '#14532D',
      accent: '#059669',
      heroBg: 'linear-gradient(135deg, #052E16 0%, #14532D 60%, #047857 100%)',
      heroText: '#FFFFFF',
      border: '#D1FAE5',
      headingFont: "'Outfit', system-ui, sans-serif",
      bodyFont: "'IBM Plex Sans', system-ui, sans-serif",
      radius: 16,
    },
    images: SCHOOL_IMAGES['school-app-style'],
    heroTitle: 'Minimalist Global Learning Rooted in Sustainability.',
    heroSubtitle: 'Inquiry-based IB PYP, MYP, and Diploma programmes across sunlit timber studios, multilingual heritage tracks (English, Tamil, Hindi), and interactive virtual campus walks.',
    heroMetrics: [
      { label: 'IB Continuum', value: 'PYP · MYP · DP' },
      { label: 'Solar Energy', value: '100% Net-Zero' },
      { label: 'Languages Offered', value: 'EN · TA · HI · FR' },
      { label: 'Virtual Tour Stops', value: '6 Interactive Zones' },
    ],
    principal: {
      name: 'Dr. Henrik Lindholm',
      credentials: 'Ed.D. International Curricula (Helsinki), IB Workshop Leader',
      message:
        'True international mindedness begins with respecting the languages and ecology of home. Across sunlit birch classrooms and our multilingual English-Tamil-Hindi portal, Verdant Valley invites global families to tour every corner of our zero-waste campus.',
    },
    vision: 'Develop compassionate global citizens fluent across cultures, ecological stewardship, and independent inquiry.',
    mission: 'Provide uncluttered, joyful IB inquiry rooms with zero-plastics dining, biophilic courtyards, and seamless parent communication in English, Tamil, and Hindi.',
    achievements: [
      { year: '2026', title: 'IB Diploma Global Average Score (Sample)', metric: '37.4 / 45' },
      { year: '2025', title: 'Platinum Net-Zero Green Campus Certification', metric: '92% Rainwater Reclaimed' },
      { year: '2024', title: 'Model UN South Asia Sustainability Gavel (Sample)', metric: 'Best Delegation' },
    ],
    gradeBands: [
      { band: 'IB Primary Years (PYP)', grades: 'Early Years – Grade 5', curriculum: 'Transdisciplinary Inquiry & Multilingual Play', subjects: ['English Inquiry', 'Tamil / Hindi Literature', 'Inquiry Mathematics', 'Outdoor Garden Lab', 'Nordic Woodwork'], ratio: '9:1', syllabusDoc: 'VerdantValley_IB_PYP_Sample.pdf' },
      { band: 'IB Middle Years (MYP)', grades: 'Grades 6 – 10', curriculum: 'Interdisciplinary Research & Global Contexts', subjects: ['Individuals & Societies', 'Environmental Sciences', 'Integrated Mathematics', 'Design Cycle', 'Language B (EN/TA/HI/FR)'], ratio: '11:1', syllabusDoc: 'VerdantValley_IB_MYP_Sample.pdf' },
      { band: 'IB Diploma (DP)', grades: 'Grades 11 – 12', curriculum: 'Theory of Knowledge, Extended Essay & CAS', subjects: ['HL Environmental Systems', 'HL Mathematics AA', 'HL Global Politics', 'Visual Arts Portfolio', 'Community Action Service (CAS)'], ratio: '10:1', syllabusDoc: 'VerdantValley_IB_DP_Sample.pdf' },
    ],
    faculty: [
      { id: 'if1', name: 'Mrs. Tamilarasi Sundar', department: 'Humanities & Languages', designation: 'Head of Tamil & World Languages', qualifications: 'M.A. Tamil Litt., IB Language Certified', experienceYears: 18, photoKey: 'faculty1', bio: 'Curates bilingual storytelling, parent translation channels, and Sangam poetry circles.' },
      { id: 'if2', name: 'Prof. Kenji Takahashi', department: 'Sciences', designation: 'TOK & Environmental Systems Lead', qualifications: 'M.Sc. Ecology (Kyoto)', experienceYears: 14, photoKey: 'faculty2', bio: 'Guides Extended Essays on coastal mangrove restoration and rooftop solar efficiency.' },
      { id: 'if3', name: 'Mrs. Shalini Nair', department: 'Humanities & Languages', designation: 'Dean of University Counseling', qualifications: 'CIS Certified Global Counselor', experienceYears: 12, photoKey: 'faculty3', bio: 'Advises IB DP scholars applying to universities across Asia, Europe, and North America.' },
    ],
    facilities: [
      { id: 'vv-f1', name: 'Botanical Hydroponics & Climate Lab', category: 'Sustainability', capacity: 'Organic Drip Beds', description: 'Live pH nutrient sensors, rainwater cisterns, and solar irradiance experiments.', imageKey: 'facilityScience' },
      { id: 'vv-f2', name: 'Timber Atrium Silence & Seminar Library', category: 'Research Commons', capacity: '22,000 Multilingual Texts', description: 'Sunlit Scandinavian birch tiers stocked with English, Tamil, Hindi, and French editions.', imageKey: 'facilityLibrary' },
      { id: 'vv-f3', name: 'Coastal Oval Turf & Zenith Archery Field', category: 'Outdoor Wellness', capacity: 'Shaded Running Oval', description: 'Natural organic turf meadow, meditation pavilion, and outdoor futsal courts.', imageKey: 'facilitySports' },
      { id: 'vv-f4', name: 'Eco-Electric Silent Campus Tram Fleet', category: 'Green Transit', capacity: 'Solar-Charged Shuttles', description: 'Whisper-quiet EV shuttles powered directly from campus rooftop solar arrays.', imageKey: 'transportBus' },
    ],
    newsEvents: [
      { id: 'vv-ne1', type: 'Notice', date: '2027-01-12', month: 'Jan', title: 'IB Diploma Scholarship Window & Virtual Open House (Sample)', summary: 'Join our live multilingual campus walkthrough in English, Tamil, or Hindi.', pinned: true },
      { id: 'vv-ne2', type: 'Event', date: '2027-02-02', month: 'Feb', title: 'South Asia Student Climate Summit & MUN', summary: 'Over 18 partner international schools debate renewable policy motions.' },
      { id: 'vv-ne3', type: 'News', date: '2027-02-22', month: 'Feb', title: 'Harvest Festival & Zero-Waste Dining Week (Sample)', summary: 'PYP students harvest campus greens served directly in the solar dining hall.' },
      { id: 'vv-ne4', type: 'Event', date: '2027-03-26', month: 'Mar', title: 'Multilingual Heritage Night: EN · தமிழ் · हिन्दी', summary: 'Student poetry, classical fusion, and global culinary stalls.' },
    ],
    fees: buildCommonFees(115000),
    busRoutes: buildCommonRoutes('VV'),
    downloads: [
      { name: 'IB PYP / MYP / DP Prospectus (Demo PDF)', size: '2.1 MB', category: 'IB Continuum' },
      { name: 'Relocation & Expatriate Family Welcome Kit (Demo PDF)', size: '1.3 MB', category: 'International' },
      { name: 'Net-Zero Campus Sustainability Audit (Demo PDF)', size: '840 KB', category: 'Ecology' },
    ],
    faqs: [
      { q: 'Does the language switcher translate all key screens?', a: 'Yes! Toggling English, தமிழ், or हिन्दी updates navigation links, hero headlines, virtual tour prompts, and section headings instantaneously and remembers your choice.' },
      { q: 'How does the Virtual Campus Tour work?', a: 'Click through 6 curated campus stops (Atrium, Botanical Lab, Silence Library, Outdoor Oval, Amphitheatre, Solar EV Hub) to view facilities and sustainability highlights.' },
      { q: 'Can overseas families complete admission enquiries online?', a: 'Yes, select an IB program and submit an enquiry with sample status tracking right inside the Admissions tab.' },
    ],
    safetyPolicies: [
      'Hospital-grade fresh-air HEPA ventilation and indoor CO2 sensors in every enclosed room.',
      'Dedicated child-counseling wellness mentors with confidential drop-in care.',
      'Zero single-use plastics campus wide and organic allergen-logged kitchen.',
      'Multilingual emergency alerts issued simultaneously in English, Tamil, and Hindi.',
    ],
    portals: {
      student: {
        id: 'STU-105',
        name: 'Meera Sundaram (Sample IB DP1 Scholar)',
        grade: 'IB Diploma Year 1',
        house: 'Cedar Collective',
        attendancePct: 99,
        mentor: 'Prof. Kenji Takahashi',
        homework: [
          { id: 'ihw1', subject: 'Extended Essay', task: 'Finalize Research Question Outline (Coastal Soil)', due: '31 Dec 2026', done: false },
          { id: 'ihw2', subject: 'Tamil Language B', task: 'Translate Comparative Folk Essay (500 words)', due: '04 Jan 2027', done: true },
        ],
        timetable: [
          { day: 'Monday', p1: 'Theory of Knowledge', p2: 'HL Environmental Sys', p3: 'HL Mathematics AA', p4: 'CAS Mangrove Project' },
          { day: 'Tuesday', p1: 'Global Politics', p2: 'Tamil / Hindi Seminar', p3: 'Design Studio', p4: 'Archery Wellness' },
        ],
        examResults: [
          { subject: 'Theory of Knowledge', term1: 94, max: 100, grade: '7 / 7 IB' },
          { subject: 'Environmental Systems', term1: 91, max: 100, grade: '6 / 7 IB' },
        ],
      },
      parent: {
        id: 'PAR-205',
        parentName: 'Dr. Ramesh Sundaram (Sample Parent)',
        childName: 'Meera Sundaram (Only Your Child)',
        childGrade: 'IB Diploma Year 1 · Verdant Valley',
        childAttendancePct: 99,
        pendingFeeInr: 40250,
        teacherNote: 'Meera presented exemplary Extended Essay methodology on mangrove carbon storage.',
        childHomework: [
          { subject: 'Extended Essay Outline', status: 'Draft Pending', due: '31 Dec 2026' },
          { subject: 'Tamil Language B Essay', status: 'Submitted', due: 'Done' },
        ],
        childResults: [
          { subject: 'Theory of Knowledge', score: '7 / 7 IB', remark: 'Sharp epistemic inquiry' },
          { subject: 'Environmental Systems', score: '6 / 7 IB', remark: 'Detailed field measurements' },
        ],
      },
      teacher: {
        id: 'TCH-305',
        teacherName: 'Mrs. Tamilarasi Sundar (Logged-in IB Mentor)',
        assignedClass: 'IB MYP-5 & DP-1 Language Cohort',
        subject: 'World Languages & TOK Seminar',
        myStudentsSampleRoster: [
          { roll: 'IB-01', name: 'Sample IB Fellow #01', presentToday: true, homeworkStatus: 'Draft Reviewed' },
          { roll: 'IB-02', name: 'Sample IB Fellow #02', presentToday: true, homeworkStatus: 'Pending' },
        ],
        teachingSchedule: [
          { period: '08:45 AM', time: '08:45–10:00', classRoom: 'Timber Seminar B', topic: 'Multilingual Poetry & Translation' },
          { period: '11:15 AM', time: '11:15–12:30', classRoom: 'Silence Commons', topic: 'Extended Essay Source Audit' },
        ],
        gradingQueue: [
          { title: 'Language B Oral Presentation Rubrics', classRoom: 'IB DP-1', pendingCount: 9 },
        ],
      },
    },
    tourZones: [
      { id: 'tz1', zoneName: 'Biophilic Timber Atrium', floor: 'Central Wing · Level 1', highlights: ['Zero-echo acoustic birch baffles', 'Natural north daylight skylights', 'Rainwater courtyard reflection pool'], imageKey: 'heroCampus', description: 'Open gathering forum hosting morning multilingual assemblies and exhibitions.' },
      { id: 'tz2', zoneName: 'Hydroponic Botanical Conservatory', floor: 'East Terrace · Level 2', highlights: ['Soil-free nutrient sensor beds', 'Student compost recycling bay', 'Native butterfly pollinator strip'], imageKey: 'facilityScience', description: 'Outdoor living classroom supporting MYP Biology and DP Environmental Systems.' },
      { id: 'tz3', zoneName: 'Silence & Multilingual Library Hall', floor: 'North Wing · Level 2', highlights: ['22,000 volumes in 4 scripts', 'Sunlit reading alcoves', 'Quiet Seminar U-Table pods'], imageKey: 'facilityLibrary', description: 'Curated reading commons stocked equally in English, தமிழ், हिन्दी, and French.' },
      { id: 'tz4', zoneName: 'Nordic Seminar Classrooms', floor: 'South Wing · Level 1', highlights: ['Ergonomic movable clusters', 'HEPA indoor air monitoring', 'Chalk & pin-up exhibition walls'], imageKey: 'classroom', description: 'Flexible 16-seat seminar spaces tailored for Socratic IB dialogue.' },
      { id: 'tz5', zoneName: 'Organic Turf Oval & Archery Lawn', floor: 'West Meadow', highlights: ['Chemical-free grass maintenance', 'Shaded viewing berm', 'Mindfulness & yoga deck'], imageKey: 'facilitySports', description: 'Calming green athletics expanse bordered by neem and banyan shade trees.' },
      { id: 'tz6', zoneName: 'Solar EV Campus Shuttle Bay', floor: 'South Perimeter Gate', highlights: ['Rooftop solar charging canopy', 'OTP parent bus tracking', 'Step-free boarding apron'], imageKey: 'transportBus', description: 'Quiet electric school transit linking residential neighborhoods safely.' },
    ],
  },
};
