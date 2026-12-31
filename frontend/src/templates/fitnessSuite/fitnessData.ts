import { BaseLayoutId } from '../../types/template';

export type FitnessDomainId = 'gym' | 'yoga-studio' | 'personal-trainer' | 'sports-club' | 'wellness-center';

export interface FitnessOffering {
  id: string;
  title: string;
  category: string;
  price: number;
  priceUnit: string;
  meta: string;
  description: string;
  image: string;
}

export interface FitnessTemplateConfig {
  id: string;
  domainId: FitnessDomainId;
  layoutId: BaseLayoutId;
  brandName: string;
  badge: string;
  tagline: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  palette: { bg: string; surface: string; text: string; muted: string; primary: string; accent: string; border: string };
  fontHeading: string;
  fontBody: string;
  heroImage: string;
  showcaseImage: string;
  stats: { label: string; value: string }[];
  schedule: { time: string; session: string; coach: string; spots: string }[];
  offerings: FitnessOffering[];
  calcTitle: string;
  calcSubtitle: string;
  liveEvents: string[];
}

const LAYOUT_THEMES: Record<BaseLayoutId, { bg: string; surface: string; text: string; muted: string; border: string; fontH: string; fontB: string }> = {
  corporate: { bg: '#F8FAFC', surface: '#FFFFFF', text: '#0F172A', muted: '#475569', border: '#E2E8F0', fontH: "'Plus Jakarta Sans', system-ui, sans-serif", fontB: "'Inter', system-ui, sans-serif" },
  dashboard: { bg: '#09090B', surface: '#141418', text: '#FAFAFA', muted: '#A1A1AA', border: '#27272A', fontH: "'Space Grotesk', system-ui, sans-serif", fontB: "'Inter', system-ui, sans-serif" },
  editorial: { bg: '#F5F2EB', surface: '#FFFCF7', text: '#1F2421', muted: '#5C645E', border: '#DFD8CA', fontH: "'Cormorant Garamond', Georgia, serif", fontB: "'Manrope', system-ui, sans-serif" },
  visual: { bg: '#0F0D18', surface: '#181426', text: '#F5F3FF', muted: '#ABA3C7', border: '#2D2647', fontH: "'Space Grotesk', system-ui, sans-serif", fontB: "'DM Sans', system-ui, sans-serif" },
  'app-style': { bg: '#ECFDF5', surface: '#FFFFFF', text: '#064E3B', muted: '#475569', border: '#A7F3D0', fontH: "'Outfit', system-ui, sans-serif", fontB: "'Manrope', system-ui, sans-serif" },
};

const FIT_DOMAINS: Record<FitnessDomainId, {
  prefix: string;
  primary: string;
  accent: string;
  stats: { label: string; value: string }[];
  schedule: { time: string; session: string; coach: string; spots: string }[];
  baseOfferings: Omit<FitnessOffering, 'image'>[];
  calcTitle: string;
  calcSubtitle: string;
  variants: Record<BaseLayoutId, { brandName: string; badge: string; headline: string; subheadline: string; ctaLabel: string }>;
}> = {
  gym: {
    prefix: 'gy',
    primary: '#10B981',
    accent: '#FACC15',
    stats: [{ label: 'Floor Area', value: '28K sq ft' }, { label: 'Classes/Wk', value: '85+' }, { label: 'Open Hours', value: '24 / 7' }, { label: 'Recovery', value: 'Sauna + Ice' }],
    schedule: [
      { time: '06:30 AM', session: 'MetCon Conditioning', coach: 'Coach Devon', spots: '5 spots left' },
      { time: '12:15 PM', session: 'Barbell Strength Lab', coach: 'Coach Priya', spots: 'Open' },
      { time: '06:00 PM', session: 'Hypertrophy & Core', coach: 'Coach Marcus', spots: '3 spots left' },
    ],
    calcTitle: 'Daily Macro & TDEE Target Calculator',
    calcSubtitle: 'Estimate daily calories and protein targets based on body weight and weekly training days.',
    baseOfferings: [
      { id: 'gy-1', title: 'Open Gym 24/7 Access', category: 'Membership', price: 69, priceUnit: '/ mo', meta: 'Keyless App Entry', description: 'Eleiko racks, calibrated plates, turf sleds, and quarterly InBody scans.' },
      { id: 'gy-2', title: 'All-Access + Classes & Recovery', category: 'Membership', price: 119, priceUnit: '/ mo', meta: 'Most Popular', description: '85+ weekly HIIT & lifting classes plus infrared sauna & cold plunge.' },
      { id: 'gy-3', title: 'Black Card 1-on-1 Coaching', category: 'Coaching', price: 249, priceUnit: '/ mo', meta: '4 PT Sessions', description: 'All-access plus custom periodized programming and macro tracking.' },
      { id: 'gy-4', title: '7-Day Visitor Trial Pass', category: 'Pass', price: 25, priceUnit: 'one-time', meta: 'Credit Applied', description: 'Full access to training floor, group conditioning, and recovery suite.' },
    ],
    variants: {
      corporate: { brandName: 'IRONHAUS Athletic Club', badge: '24/7 Strength & Contrast Recovery', headline: 'Train Without Limits. Recover Smarter.', subheadline: 'Competition Eleiko racks, sled turf, coached conditioning, and cold-plunge suites.', ctaLabel: 'Claim 7-Day Pass' },
      dashboard: { brandName: 'RepTrack Gym OS', badge: 'Live Capacity & PR Telemetry', headline: 'Track Every Lift, Class & Recovery Slot.', subheadline: 'Real-time gym occupancy, class reservation queue, and strength progression logs.', ctaLabel: 'Check Floor Live' },
      editorial: { brandName: 'Barbell & Form Studio', badge: 'Technique-First Strength House', headline: 'Thoughtful Programming Built for Longevity.', subheadline: 'Capped-capacity strength rooms focused on movement quality and measurable progress.', ctaLabel: 'Book Assessment' },
      visual: { brandName: 'VoltGym Arena', badge: 'High-Output Turf & Recovery', headline: 'High-Intensity Conditioning Under One Roof.', subheadline: 'Sled lanes, Olympic lifting platforms, and Nordic thermal contrast suites.', ctaLabel: 'Join VoltGym' },
      'app-style': { brandName: 'LiftGo Pocket Gym', badge: 'QR Entry & Instant Class Tap', headline: 'Walk In 24/7 With One Tap on Your Phone.', subheadline: 'Book barbell slots, log sets, and track recovery streaks right from the app.', ctaLabel: 'Get Pocket Pass' },
    },
  },
  'yoga-studio': {
    prefix: 'yg',
    primary: '#0D9488',
    accent: '#F59E0B',
    stats: [{ label: 'Weekly Classes', value: '45' }, { label: 'Intro Month', value: '$39' }, { label: 'Teachers', value: '16' }, { label: 'Mats & Props', value: 'Included' }],
    schedule: [
      { time: '07:00 AM', session: 'Solar Vinyasa Flow', coach: 'Maya Lin', spots: '4 mats left' },
      { time: '05:30 PM', session: 'Infrared Sculpt & Core', coach: 'Arjun Rao', spots: '2 mats left' },
      { time: '07:45 PM', session: 'Candlelit Yin & Sound Bath', coach: 'Clara Vance', spots: 'Open' },
    ],
    calcTitle: 'Breathwork & Practice Cadence Planner',
    calcSubtitle: 'Select weekly studio frequency and intensity to build your ideal flow & restoration routine.',
    baseOfferings: [
      { id: 'yg-1', title: '30-Day Intro Unlimited', category: 'Intro', price: 39, priceUnit: 'first mo', meta: 'New Students', description: 'Unlimited vinyasa, yin, breathwork, and sound baths with mat included.' },
      { id: 'yg-2', title: 'Unlimited Sanctuary Pass', category: 'Membership', price: 135, priceUnit: '/ mo', meta: 'All Studios', description: 'Unlimited classes, 2 guest passes/month, and 15% workshop savings.' },
      { id: 'yg-3', title: '10-Class Flexible Pack', category: 'Pack', price: 195, priceUnit: '10 classes', meta: '6-Mo Expiry', description: 'Shareable class pack across heated flow and restorative evening sessions.' },
      { id: 'yg-4', title: '200-Hour Teacher Training', category: 'Academy', price: 2400, priceUnit: 'tuition', meta: 'Yoga Alliance', description: 'Weekend immersion covering anatomy, sequencing, and pranayama.' },
    ],
    variants: {
      corporate: { brandName: 'Prana Flow Sanctuary', badge: 'Infrared Heated Bamboo Studios', headline: 'Breathe Deep. Move With Intention.', subheadline: 'Sunlit studios offering 45+ weekly flows from Ashtanga to candlelit sound baths.', ctaLabel: 'Book Intro Month' },
      dashboard: { brandName: 'AsanaBook Studio OS', badge: 'Live Mat Grid & Waitlist', headline: 'Reserve Your Exact Studio Mat in Seconds.', subheadline: 'Real-time studio spot picker, instructor roster, and active class-pack credits.', ctaLabel: 'Pick Your Mat' },
      editorial: { brandName: 'Lotus & Linen Yoga', badge: 'Quiet Practice & Breathwork', headline: 'Stillness, Alignment & Unhurried Breath.', subheadline: 'A warm cedar-scented sanctuary dedicated to mindful movement and nervous-system rest.', ctaLabel: 'Explore Schedule' },
      visual: { brandName: 'MoonBreath Shala', badge: 'Sound Baths & Evening Flow', headline: 'Candlelit Acoustics & Heated Movement.', subheadline: 'Immersive dusk sound-healing sessions and dynamic infrared vinyasa.', ctaLabel: 'Reserve Evening' },
      'app-style': { brandName: 'FlowMat Mobile', badge: '1-Tap Mat Check-In', headline: 'Check In, Track Breath & Book Flow Fast.', subheadline: 'Filter classes by heat level, save favorite teachers, and manage studio passes easily.', ctaLabel: 'Start $39 Intro' },
    },
  },
  'personal-trainer': {
    prefix: 'pt',
    primary: '#F97316',
    accent: '#0EA5E9',
    stats: [{ label: '1-on-1 Clients', value: '140+' }, { label: 'Check-Ins', value: 'Weekly' }, { label: 'Avg Retention', value: '14 Mo' }, { label: 'Coach Certs', value: 'CSCS' }],
    schedule: [
      { time: '07:00 AM', session: '1-on-1 Hypertrophy Session', coach: 'Coach Leo', spots: 'Available' },
      { time: '11:00 AM', session: 'Mobility & Posture Screen', coach: 'Coach Nina', spots: 'Available' },
      { time: '05:00 PM', session: 'Semi-Private Strength Pod (Max 3)', coach: 'Coach Leo', spots: '1 spot left' },
    ],
    calcTitle: 'Goal & Macro Split Estimator',
    calcSubtitle: 'Calculate personalized calorie and protein intake for fat loss, recomposition, or lean muscle.',
    baseOfferings: [
      { id: 'pt-1', title: '1-on-1 Private Studio Coaching', category: 'Private', price: 320, priceUnit: '/ mo', meta: '4 Sessions/Mo', description: 'In-person form coaching, progressive overload tracking, and recovery habits.' },
      { id: 'pt-2', title: 'Hybrid App + Macro Coaching', category: 'Remote', price: 165, priceUnit: '/ mo', meta: 'Weekly Video', description: 'Custom training split in our app plus Loom video form checks every Sunday.' },
      { id: 'pt-3', title: '12-Week Transformation Intensive', category: 'Program', price: 690, priceUnit: '12 weeks', meta: 'Guaranteed Plan', description: 'Full metabolic reset, bi-weekly DEXA/InBody reviews, and travel workouts.' },
      { id: 'pt-4', title: 'Movement & Posture Assessment', category: 'Consult', price: 65, priceUnit: 'single', meta: '60 Minutes', description: 'Full joint mobility screen, strength baseline, and 4-week roadmap.' },
    ],
    variants: {
      corporate: { brandName: 'ApexForm Coaching', badge: 'CSCS Evidence-Based Training', headline: 'Personal Coaching Built Around Your Life.', subheadline: 'Customized strength blocks, sustainable nutrition, and weekly video form audits.', ctaLabel: 'Book Consultation' },
      dashboard: { brandName: 'CoachDesk Macro OS', badge: 'Live Client Check-In Metrics', headline: 'Every Rep, Macro & Sleep Score Tracked.', subheadline: 'Structured progressive overload dashboards with direct coach feedback loops.', ctaLabel: 'Start Tracking' },
      editorial: { brandName: 'Kinetic Craft Training', badge: 'Longevity & Joint Resilience', headline: 'Build Strength You Can Carry Into Your 80s.', subheadline: 'Patient, injury-proof coaching focused on posture, bone density, and energy.', ctaLabel: 'Read Philosophy' },
      visual: { brandName: 'StrikeFit Performance', badge: 'Athletic Conditioning Studio', headline: 'Train Like an Athlete With Private Guidance.', subheadline: 'Explosive power, clean conditioning, and accountable weekly check-ins.', ctaLabel: 'Apply for Coaching' },
      'app-style': { brandName: 'CoachTap 1-on-1', badge: 'Video Form Check & Habits', headline: 'Your Coach in Your Pocket Every Workout.', subheadline: 'Upload lift clips, swap travel workouts in 1 tap, and hit protein targets daily.', ctaLabel: 'Match With Coach' },
    },
  },
  'sports-club': {
    prefix: 'sc',
    primary: '#2563EB',
    accent: '#10B981',
    stats: [{ label: 'Courts & Lanes', value: '18' }, { label: 'Floodlit Hours', value: '6AM–11PM' }, { label: 'Head Pros', value: '9' }, { label: 'Leagues', value: 'Year-Round' }],
    schedule: [
      { time: '08:00 AM', session: 'Padel Doubles Social Ladder', coach: 'Pro Mateo', spots: '2 slots left' },
      { time: '04:30 PM', session: 'Junior Tennis High-Performance', coach: 'Pro Elena', spots: 'Open' },
      { time: '07:00 PM', session: 'Masters Lap Swim Clinic', coach: 'Coach Sam', spots: '4 lanes open' },
    ],
    calcTitle: 'Court Slot & Coaching Split Estimator',
    calcSubtitle: 'Estimate monthly court hours, group clinics, and private pro hit sessions.',
    baseOfferings: [
      { id: 'sc-1', title: 'Racquet & Aquatics Social', category: 'Club', price: 145, priceUnit: '/ mo', meta: '7-Day Advance', description: 'Access to clay tennis courts, panoramic padel glass courts, and heated 25m pool.' },
      { id: 'sc-2', title: 'All-Court Premier Membership', category: 'Premier', price: 240, priceUnit: '/ mo', meta: '14-Day Priority', description: 'Zero court guest fees, weekly pro clinic credit, and clubhouse lounge.' },
      { id: 'sc-3', title: 'Private Pro Hitting Session', category: 'Coaching', price: 85, priceUnit: '/ hour', meta: 'Video Analysis', description: 'One-on-one serve mechanics, footwork drills, and match-play strategy.' },
      { id: 'sc-4', title: 'Weekend Tournament Entry', category: 'League', price: 45, priceUnit: '/ player', meta: 'DUPR / UTR Rated', description: 'Guaranteed 3 competitive matches with courtside hydration & awards.' },
    ],
    variants: {
      corporate: { brandName: 'CrestCourt Racquet Club', badge: 'Clay, Padel & Heated 25m Pool', headline: 'Championship Courts & Community Leagues.', subheadline: 'Floodlit clay tennis, glass-walled padel courts, aquatics, and resident touring pros.', ctaLabel: 'Book a Court' },
      dashboard: { brandName: 'CourtGrid Club OS', badge: 'Live Court Slot Availability', headline: 'Reserve Any Court, Lane or Pro Live.', subheadline: 'Real-time 18-court booking matrix, league standings, and partner matchmaking.', ctaLabel: 'Open Court Grid' },
      editorial: { brandName: 'Wimbledon Heritage Club', badge: 'Est. 1998 · Racquet Traditions', headline: 'Classic Clay Courts & Unhurried Clubhouse.', subheadline: 'Immaculate court surfaces, junior academies, and sunlit terrace dining.', ctaLabel: 'Explore Club' },
      visual: { brandName: 'SmashArena Sports', badge: 'Floodlit Padel & Aquatics', headline: 'Night Matches Under Championship Lights.', subheadline: 'Social ladders, pro-grade surfaces, and post-match cold-plunge recovery.', ctaLabel: 'Join League' },
      'app-style': { brandName: 'CourtBook Quick', badge: '1-Tap Court & Partner Match', headline: 'Grab Tonight’s Open Court in Two Taps.', subheadline: 'Split court fees with friends, find evenly matched partners, and rent demo racquets.', ctaLabel: 'Find Open Court' },
    },
  },
  'wellness-center': {
    prefix: 'wc',
    primary: '#8B5CF6',
    accent: '#14B8A6',
    stats: [{ label: 'Thermal Suites', value: '8' }, { label: 'Cryo Temp', value: '-110°C' }, { label: 'Therapists', value: '14' }, { label: 'Guest Rating', value: '4.9 ★' }],
    schedule: [
      { time: '09:30 AM', session: 'Nordic Contrast Thermal Circuit', coach: 'Guided 75m', spots: '3 passes left' },
      { time: '01:00 PM', session: 'Sports Physio & Myofascial Release', coach: 'Dr. Kavita', spots: 'Open' },
      { time: '06:30 PM', session: 'Red-Light + Hyperbaric Oxygen', coach: 'Suite B', spots: '2 slots left' },
    ],
    calcTitle: 'Longevity & Recovery Protocol Builder',
    calcSubtitle: 'Combine contrast thermal circuits, red-light therapy, and recovery sessions into a monthly ritual.',
    baseOfferings: [
      { id: 'wc-1', title: 'Nordic Thermal Contrast Pass', category: 'Thermal', price: 65, priceUnit: '/ visit', meta: '90 Minutes', description: 'Cedar Finnish sauna, eucalyptus steam, 4°C cold plunge, and heated salt lounge.' },
      { id: 'wc-2', title: 'Longevity Monthly Ritual', category: 'Membership', price: 189, priceUnit: '/ mo', meta: 'Unlimited Thermal', description: 'Unlimited contrast circuits plus 2 red-light or cryo sessions monthly.' },
      { id: 'wc-3', title: 'Deep Tissue & Sports Physio', category: 'Therapy', price: 140, priceUnit: '60 min', meta: 'Clinical Grade', description: 'Targeted myofascial release, dry needling, and joint decompression.' },
      { id: 'wc-4', title: 'Full Biomarker & HRV Reset Day', category: 'Retreat', price: 310, priceUnit: 'half-day', meta: 'Chef Lunch Incl.', description: 'HRV baseline, contrast circuit, hyperbaric session, and botanical tonic bar.' },
    ],
    variants: {
      corporate: { brandName: 'Stillwater Longevity Spa', badge: 'Evidence-Led Recovery & Thermal', headline: 'Restore Nervous System Balance & Mobility.', subheadline: 'Nordic thermal circuits, sports physiotherapy, red-light beds, and calm botanical lounges.', ctaLabel: 'Book Sanctuary' },
      dashboard: { brandName: 'BioRecover Lab OS', badge: 'HRV & Recovery Suite Scheduler', headline: 'Quantify Recovery. Schedule Contrast Suites.', subheadline: 'Track readiness benchmarks alongside instant cryo, sauna, and physio slot booking.', ctaLabel: 'Schedule Suite' },
      editorial: { brandName: 'Cedar & Steam House', badge: 'Slow Nordic Thermal Rituals', headline: 'Warm Cedar, Cold Plunge & Quiet Stillness.', subheadline: 'Screen-free thermal bathhouse designed for deep parasympathetic restoration.', ctaLabel: 'Plan Your Soak' },
      visual: { brandName: 'Aurora Cryo Lounge', badge: 'Contrast, Cryo & Red-Light', headline: 'High-Tech Recovery in a Serene Space.', subheadline: 'Sub-zero cryo chambers, full-body photobiomodulation, and herbal elixirs.', ctaLabel: 'Explore Suites' },
      'app-style': { brandName: 'ZenPulse Wellness', badge: 'Pocket Spa Pass & Timer', headline: 'Book Today’s Sauna or Physio Slot in 1 Tap.', subheadline: 'Guided contrast timer, digital gift passes, and instant sanctuary check-in.', ctaLabel: 'Get Spa Pass' },
    },
  },
};

const FIT_EDITION_FLAVOR: Record<BaseLayoutId, {
  priceFactor: number;
  scheduleShift: string;
  statExtra: { label: string; value: string };
  tierLabels: string[];
  eventMsg: string;
}> = {
  corporate: {
    priceFactor: 1,
    scheduleShift: 'Main Studio',
    statExtra: { label: 'Member NPS', value: '94' },
    tierLabels: ['Essential', 'All-Access', 'Executive Coaching', '7-Day Guest'],
    eventMsg: 'Morning floor check-in active · 28/60 capacity',
  },
  dashboard: {
    priceFactor: 1.12,
    scheduleShift: 'Zone A Telemetry',
    statExtra: { label: 'Floor Load', value: '46%' },
    tierLabels: ['Telemetry Base', 'Performance OS', 'Pro Biometrics', 'Lab Audit'],
    eventMsg: 'Zone A occupancy: 46% · 3 cold-plunge slots open',
  },
  editorial: {
    priceFactor: 1.05,
    scheduleShift: 'Quiet Room',
    statExtra: { label: 'Cap Per Room', value: '14 Max' },
    tierLabels: ['Foundations', 'Atelier Monthly', 'Private Residency', 'Single Visit'],
    eventMsg: 'Evening restorative class capped at 14 guests',
  },
  visual: {
    priceFactor: 1.18,
    scheduleShift: 'Arena Stage',
    statExtra: { label: 'Recovery', value: 'Cryo + Sauna' },
    tierLabels: ['Arena Access', 'Black Card', 'Private Suite', 'Weekend Pass'],
    eventMsg: 'Evening lights & sound session starts at 6:00 PM',
  },
  'app-style': {
    priceFactor: 0.9,
    scheduleShift: '1-Tap Check-In',
    statExtra: { label: 'QR Entry', value: '< 3 sec' },
    tierLabels: ['Pocket Flex', 'Unlimited Tap', 'Buddy Pass', 'Drop-In'],
    eventMsg: '2 spots remaining for tonight’s express session',
  },
};

export const FITNESS25_CONFIGS: Record<string, FitnessTemplateConfig> = (() => {
  const out: Record<string, FitnessTemplateConfig> = {};
  (Object.keys(FIT_DOMAINS) as FitnessDomainId[]).forEach((domainId) => {
    const d = FIT_DOMAINS[domainId];
    (['corporate', 'dashboard', 'editorial', 'visual', 'app-style'] as BaseLayoutId[]).forEach((layoutId, idx) => {
      const n = idx + 1;
      const lt = LAYOUT_THEMES[layoutId];
      const v = d.variants[layoutId];
      const fl = FIT_EDITION_FLAVOR[layoutId];
      const id = `${domainId}-${layoutId}`;
      const shortBrand = v.brandName.split(' ')[0];
      out[id] = {
        id,
        domainId,
        layoutId,
        brandName: v.brandName,
        badge: v.badge,
        tagline: v.subheadline,
        headline: v.headline,
        subheadline: v.subheadline,
        ctaLabel: v.ctaLabel,
        palette: { bg: lt.bg, surface: lt.surface, text: lt.text, muted: lt.muted, primary: d.primary, accent: d.accent, border: lt.border },
        fontHeading: lt.fontH,
        fontBody: lt.fontB,
        heroImage: `/images/open-source/${domainId}/${((n - 1) % 6) + 1}.jpg`,
        showcaseImage: `/images/open-source/${domainId}/${(n % 6) + 1}.jpg`,
        stats: [...d.stats.slice(0, 3), fl.statExtra],
        schedule: d.schedule.map((s, sIdx) => ({
          ...s,
          session: `${shortBrand} ${s.session}`,
          coach: `${s.coach} (${fl.scheduleShift})`,
          spots: sIdx === 0 ? `${Math.max(1, 6 - idx)} spots left` : s.spots,
        })),
        calcTitle: `${v.brandName} · ${d.calcTitle}`,
        calcSubtitle: d.calcSubtitle,
        liveEvents: [
          `${v.brandName}: ${fl.eventMsg}`,
          `Next session: ${d.schedule[0].session} at ${d.schedule[0].time}`,
          `Member passes active with ${fl.statExtra.label}: ${fl.statExtra.value}`,
        ],
        offerings: d.baseOfferings.map((o, i) => ({
          ...o,
          id: `${id}-${o.id}`,
          title: `${shortBrand} ${fl.tierLabels[i] || o.title}`,
          price: Math.max(15, Math.round(o.price * fl.priceFactor + idx * 5)),
          meta: `${fl.scheduleShift} · ${o.meta}`,
          description: `${v.brandName}: ${o.description}`,
          image: `/images/open-source/${domainId}/${((i + n) % 6) + 1}.jpg`,
        })),
      };
    });
  });
  return out;
})();
