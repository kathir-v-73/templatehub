import { BaseLayoutId, TemplateThemeTokens } from '../types/template';

export interface TemplateVariantIdentity {
  brandName: string;
  tagline: string;
  headline: string;
  heroImage: string;
  themeOverrides?: Partial<TemplateThemeTokens>;
}

interface VariantSpec {
  name: string;
  tagline: string;
  headline: string;
}

const LAYOUT_INDEX: Record<BaseLayoutId, number> = {
  corporate: 1,
  dashboard: 2,
  editorial: 3,
  visual: 4,
  'app-style': 5,
};

const VARIANT_PALETTES: Record<BaseLayoutId, Partial<TemplateThemeTokens>> = {
  corporate: {
    background: '#f8fafc',
    surface: '#ffffff',
    text: '#0f172a',
    muted: '#475569',
    radius: 10,
  },
  dashboard: {
    primary: '#0f766e',
    secondary: '#134e4a',
    accent: '#14b8a6',
    background: '#f0fdfa',
    surface: '#ffffff',
    text: '#0f172a',
    muted: '#475569',
    radius: 12,
  },
  editorial: {
    primary: '#7c2d12',
    secondary: '#431407',
    accent: '#d97706',
    background: '#fffcf7',
    surface: '#ffffff',
    text: '#1c1917',
    muted: '#57534e',
    fontHeading: "'Playfair Display', Georgia, serif",
    radius: 4,
  },
  visual: {
    primary: '#e11d48',
    secondary: '#18181b',
    accent: '#f59e0b',
    background: '#111827',
    surface: '#1f2937',
    text: '#f9fafb',
    muted: '#d1d5db',
    border: '#374151',
    fontHeading: "'Space Grotesk', system-ui, sans-serif",
    radius: 16,
  },
  'app-style': {
    primary: '#4f46e5',
    secondary: '#312e81',
    accent: '#06b6d4',
    background: '#f5f3ff',
    surface: '#ffffff',
    text: '#1e1b4b',
    muted: '#4c1d95',
    fontHeading: "'Outfit', system-ui, sans-serif",
    radius: 20,
  },
};

const DOMAIN_VARIANTS: Record<string, Record<BaseLayoutId, VariantSpec>> = {
  // 1. HEALTH CARE
  hospital: {
    corporate: { name: 'ApexCare Medical Center', tagline: '24/7 multispecialty care, doctor directory & online appointments', headline: 'Trusted Multispecialty Hospital & Emergency Care' },
    dashboard: { name: 'SuryaMed Command Clinic', tagline: 'OPD live queue, multilingual care & diagnostic coordination', headline: 'Real-Time Clinical Triage & Specialist Booking' },
    editorial: { name: 'Velora Heart & Neuro Institute', tagline: 'Calm patient-first specialty center with health records timeline', headline: 'Precision Tertiary Care Built Around Patients' },
    visual: { name: 'PulseOne Trauma & ICU', tagline: 'Instant video triage, WhatsApp desk & emergency response', headline: 'Immediate Critical Care When Every Second Counts' },
    'app-style': { name: 'CareBridge International Hospital', tagline: 'Mobile patient portal, overseas care & report uploads', headline: 'Seamless Hospital Visits & Digital Health Records' },
  },
  'dental-clinic': {
    corporate: { name: 'PearlSmile Dental Studio', tagline: 'Family dentistry, implants & preventive membership plans', headline: 'Gentle Family Dentistry & Cosmetic Smiles' },
    dashboard: { name: 'AlignCraft Ortho Center', tagline: 'Interactive treatment cost estimator & instant booking', headline: 'Clear Aligners & Transparent Dental Pricing' },
    editorial: { name: 'IvoryLine Aesthetic Dentistry', tagline: 'Porcelain veneers, smile gallery & specialist profiles', headline: 'Architectural Smile Design & Restorative Care' },
    visual: { name: 'BrightBite Kids & Family', tagline: 'EMI dental plans, insurance check & painless laser care', headline: 'Stress-Free Dental Visits With Flexible EMI Plans' },
    'app-style': { name: 'SmileSync Dental Care', tagline: 'Before/after smile preview & overseas dental planner', headline: 'Book Your Dental Chair in Under 60 Seconds' },
  },
  pharmacy: {
    corporate: { name: 'MedVault Pharmacy', tagline: 'Verified prescriptions, medicine info & substitute guide', headline: 'Trusted Neighbourhood Pharmacy Delivered Fast' },
    dashboard: { name: 'CureLink Rx Hub', tagline: 'Doctor tele-consults leading to instant e-prescriptions', headline: 'Digital Prescriptions & Lab Order Tracking' },
    editorial: { name: 'Herb & Rx Wellness', tagline: 'Monthly pill reminders & automated refill subscriptions', headline: 'Never Miss a Daily Dose With Smart Refills' },
    visual: { name: 'QuickDose Express', tagline: 'Scheduled monthly medicine boxes & doorstep tracking', headline: 'Same-Day Medicine Delivery With Rx Safety' },
    'app-style': { name: 'PharmaPick Local Store', tagline: 'Click-and-pick branch stock search & reward points', headline: 'Check Local Pharmacy Stock & Pick Up Nearby' },
  },
  'diagnostic-lab': {
    corporate: { name: 'TrueLab Diagnostics', tagline: 'NABL-style test catalog & longitudinal health trend charts', headline: 'Accurate Blood Panels & Preventive Checkups' },
    dashboard: { name: 'ClarityPath Smart Reports', tagline: 'Color-coded digital lab reports with plain explanations', headline: 'Understand Every Biomarker at a Glance' },
    editorial: { name: 'HomeDraw Sample Care', tagline: 'Live phlebotomist tracking & morning home collection', headline: 'Comfort-First Home Blood Collection' },
    visual: { name: 'FamilyVitals Wellness Lab', tagline: 'Multi-member family profiles & annual retest reminders', headline: 'One Diagnostic Portal for the Whole Family' },
    'app-style': { name: 'PrimeCheck Health Labs', tagline: 'Concern-based test finder & package comparison', headline: 'Compare Full-Body Panels & Book Home Slots' },
  },
  telemedicine: {
    corporate: { name: 'SwiftDoc Instant Care', tagline: 'Live virtual waiting room with queue position', headline: 'See a Verified Doctor Online in Minutes' },
    dashboard: { name: 'KinCare Family Telehealth', tagline: 'Shared family health profiles & prescription archive', headline: 'Continuous Virtual Care for Parents & Kids' },
    editorial: { name: 'ConsultPro Second Opinion', tagline: 'Specialist second-opinion review & medical report upload', headline: 'Senior Specialist Opinions From Home' },
    visual: { name: 'Continuum Care Planner', tagline: 'Post-visit follow-up timelines & medication reminders', headline: 'Structured Follow-Up Care After Every Consult' },
    'app-style': { name: 'GramHealth Audio Connect', tagline: 'High-contrast Tamil/Hindi/English & low-data audio mode', headline: 'Accessible Doctor Consults in Your Language' },
  },

  // 2. EDUCATION
  school: {
    corporate: { name: 'Oakridge Classic Academy', tagline: 'House system, merit leaderboard & K-12 admissions', headline: 'Academic Excellence & Character Leadership' },
    dashboard: { name: 'LittleSteps Primary School', tagline: 'Parent daily activity diary, attendance & homework', headline: 'Joyful Early & Primary Learning Every Day' },
    editorial: { name: 'Beacon Smart School', tagline: 'Online classes, assignment portal & digital library', headline: 'Modern STEM & Humanities Campus' },
    visual: { name: 'Olympia Sports & Arts High', tagline: 'Club & varsity sports registration with event calendar', headline: 'Balancing Athletics, Arts & Board Results' },
    'app-style': { name: 'GlobalRoots International', tagline: 'Virtual campus tour & English/Tamil/Hindi switcher', headline: 'Global Curriculum With Local Values' },
  },
  college: {
    corporate: { name: 'Meridian Engineering College', tagline: 'Placement tracker by year & top recruiting companies', headline: 'Industry-Ready Degrees & Proven Placements' },
    dashboard: { name: 'Vanguard Arts & Science', tagline: 'Department & course explorer with eligibility filters', headline: 'Explore 40+ Undergraduate & PG Programs' },
    editorial: { name: 'CampusLife Residential University', tagline: 'Interactive hostel room booking & campus facilities', headline: 'Vibrant Residential Learning Community' },
    visual: { name: 'AlumniConnect Institute', tagline: 'Verified alumni directory & 1-on-1 mentor requests', headline: 'Learn Directly From Global Alumni Mentors' },
    'app-style': { name: 'ScholarFirst University', tagline: 'Merit scholarship eligibility checker & online apply', headline: 'Calculate Your Scholarship & Apply Online' },
  },
  'online-courses': {
    corporate: { name: 'SkillStream Video Academy', tagline: 'HD video lessons with saved chapter progress', headline: 'Master In-Demand Tech & Design Skills' },
    dashboard: { name: 'QuizMaster Prep Hub', tagline: 'Timed mock quizzes with instant score explanations', headline: 'Practice With Real-Time Assessments' },
    editorial: { name: 'CertifyPro Learning', tagline: 'Verified completion certificates with lookup ID', headline: 'Earn Shareable Industry Certificates' },
    visual: { name: 'CohortLive Classroom', tagline: 'Live cohort calendar with session reminders', headline: 'Interactive Live Workshops With Mentors' },
    'app-style': { name: 'PathFinder Career Tracks', tagline: 'Guided career milestones from beginner to hired', headline: 'Structured Roadmaps for Your Next Role' },
  },
  'coaching-center': {
    corporate: { name: 'ApexRank Exam Coaching', tagline: 'Timed mock test engine with question palette', headline: 'Crack Competitive Exams With Precision' },
    dashboard: { name: 'ScorePulse Analytics Center', tagline: 'Subject-wise percentile & rank analysis charts', headline: 'Turn Weak Topics Into Top Scores' },
    editorial: { name: 'BatchSelect Academy', tagline: 'Side-by-side batch comparison & seat reservation', headline: 'Small-Batch Mentorship & Proven Results' },
    visual: { name: 'DoubtDesk Study Center', tagline: 'Photo doubt posting with faculty reply tracking', headline: '24-Hour Faculty Doubt Resolution' },
    'app-style': { name: 'TargetDaily Study Planner', tagline: 'Daily study targets, attendance & parent portal', headline: 'Stay Consistent Every Day Until Exam Day' },
  },
  preschool: {
    corporate: { name: 'SunnySprout Preschool', tagline: 'Parent daily activity diary & Montessori routine', headline: 'Safe, Playful First Steps for Ages 2–5' },
    dashboard: { name: 'WarmNest Daycare & Pre-K', tagline: 'Live meal, nutrition & nap schedule log', headline: 'Caring Early Years With Live Parent Updates' },
    editorial: { name: 'SafeHands Early Learning', tagline: 'Verified authorised pickup list & CCTV safety', headline: 'Peace of Mind for Working Parents' },
    visual: { name: 'WonderYears Kindergarten', tagline: 'Child milestone journal & creative portfolio', headline: 'Celebrate Every Early Learning Milestone' },
    'app-style': { name: 'TinyTrails Play School', tagline: 'Instant school tour & visit slot booking', headline: 'Book a Campus Visit & Meet Our Teachers' },
  },

  // 3. FINANCE
  bank: {
    corporate: { name: 'TrustVault Commercial Bank', tagline: 'Checking, deposits & smart spending insights', headline: 'Modern Banking Built on Clarity & Security' },
    dashboard: { name: 'GoalSave Digital Bank', tagline: 'Automated savings goals & instant transfers', headline: 'Grow Your Savings With Visual Goals' },
    editorial: { name: 'ShieldCard Private Banking', tagline: 'Instant card freeze, spend limits & alerts', headline: 'Total Control Over Every Card & Rupee' },
    visual: { name: 'PayFlow Everyday Bank', tagline: 'Recurring bill scheduler & statement downloads', headline: 'Automate Bills & Track Every Transaction' },
    'app-style': { name: 'SaralBank Senior Friendly', tagline: 'Large-text accessible mode & Tamil/Hindi/English', headline: 'Simple, Accessible Banking for Everyone' },
  },
  insurance: {
    corporate: { name: 'SafeHarbor Insurance', tagline: 'Instant life, health & motor premium estimator', headline: 'Transparent Coverage Without Fine Print' },
    dashboard: { name: 'CompareCover Plans', tagline: 'Side-by-side policy comparison & rider checks', headline: 'Compare Health & Term Plans in Seconds' },
    editorial: { name: 'QuickClaim Protection', tagline: 'Live claim tracker with digital document upload', headline: 'Fast, Trackable Cashless Claims' },
    visual: { name: 'FamilyShield Cover', tagline: 'Multi-member family floater cover planner', headline: 'Protect Your Entire Family Under One Policy' },
    'app-style': { name: 'CareNet Cashless Finder', tagline: 'Network hospital & garage locator with renewal', headline: 'Find Cashless Hospitals & Garages Nearby' },
  },
  investment: {
    corporate: { name: 'WealthCraft SIP Studio', tagline: 'Interactive SIP wealth calculator & mutual funds', headline: 'Disciplined Long-Term Wealth Creation' },
    dashboard: { name: 'GoalMap Financial Planner', tagline: 'Retirement, home & education goal planner', headline: 'Align Every Rupee With Your Life Goals' },
    editorial: { name: 'AssetMix Portfolio Lab', tagline: 'Equity, debt & gold allocation charts', headline: 'Balanced Asset Allocation Made Simple' },
    visual: { name: 'FundScope Research', tagline: 'Side-by-side mutual fund & ETF comparison', headline: 'Compare Expense Ratios & Rolling Returns' },
    'app-style': { name: 'PaperTrade Market Sim', tagline: 'Practice investing with virtual portfolio money', headline: 'Learn Market Investing Risk-Free' },
  },
  accounting: {
    corporate: { name: 'LedgerPro GST Billing', tagline: 'Automated CGST, SGST & IGST invoicing', headline: 'GST-Ready Accounting for Growing Businesses' },
    dashboard: { name: 'QuoteToCash Books', tagline: 'Convert approved quotations directly into sales', headline: 'From Client Quote to Paid Invoice Smoothly' },
    editorial: { name: 'StockWatch Inventory', tagline: 'Real-time SKU stock & low-stock alerts', headline: 'Never Run Out of Best-Selling Inventory' },
    visual: { name: 'ProfitPulse P&L', tagline: 'Live profit & loss dashboard and expense logs', headline: 'Know Your Margins & Cashflow Daily' },
    'app-style': { name: 'DueAlert Receivables', tagline: 'Automated payment due reminders & client ledger', headline: 'Collect Customer Payments Faster' },
  },
  'loan-services': {
    corporate: { name: 'ClearRate Home & Auto Loans', tagline: 'EMI calculator with full amortization schedule', headline: 'Predictable EMIs & Zero Hidden Charges' },
    dashboard: { name: 'InstantCheck Eligibility', tagline: '30-second loan eligibility & rate estimator', headline: 'Check Your Loan Eligibility Without Impact' },
    editorial: { name: 'LendCompare Hub', tagline: 'Compare personal, home & business loan offers', headline: 'Pick the Lowest APR for Your Need' },
    visual: { name: 'DocReady Business Loans', tagline: 'Interactive document checklist & status tracker', headline: 'Fast Working Capital for Growing Teams' },
    'app-style': { name: 'SmartPrepay Loan Saver', tagline: 'Prepayment interest savings calculator', headline: 'See How Extra Payments Cut Years Off Your Loan' },
  },

  // 4. E-COMMERCE
  fashion: {
    corporate: { name: 'Atelier Vera — Luxury Couture', tagline: 'Tailored outerwear, cashmere knitwear & flagship storefront', headline: 'Architectural Silhouettes Crafted in Organic Textiles' },
    dashboard: { name: 'Moda Studio — Outfit Builder', tagline: 'Modular street tailoring with interactive outfit pairing', headline: 'Build Your Complete Look With Modular Streetwear' },
    editorial: { name: 'Maison Solene — Quiet Luxury', tagline: 'Minimalist silks, linen drapery & instant quick view', headline: 'Understated Elegance in Natural Silks & Linen' },
    visual: { name: 'DropZero — Limited Street Drop', tagline: 'Live drop countdown timer, hoodies & sneaker capsules', headline: 'Limited-Edition Capsules Dropping This Friday' },
    'app-style': { name: 'ThreadMuse — Style Quiz Store', tagline: 'Personalized style quiz & mobile-first shopping', headline: 'Curated Wardrobe Picks Matched to Your Style' },
  },
  electronics: {
    corporate: { name: 'VoltEdge Flagship Tech', tagline: 'Side-by-side spec comparison & audio gear', headline: 'Precision Audio & Workstations Engineered to Last' },
    dashboard: { name: 'SpecGrid Pro Hardware', tagline: 'Deep hardware spec filters & benchmark tags', headline: 'Filter Laptops, Monitors & Gear by Exact Specs' },
    editorial: { name: 'Cable & Dock Compatibility', tagline: 'Built-in device & charger compatibility checker', headline: 'Guaranteed Compatibility Before You Buy' },
    visual: { name: 'PulseTech EMI Store', tagline: 'No-cost EMI calculator & festive tech bundles', headline: 'Upgrade Today With Zero-Cost Monthly EMIs' },
    'app-style': { name: 'ShieldGadget Warranty Hub', tagline: 'Instant serial warranty registration & support', headline: 'Shop Smart Devices With 1-Tap Warranty Care' },
  },
  grocery: {
    corporate: { name: 'HarvestBasket Organic', tagline: 'Weekly farm box subscriptions & fresh produce', headline: 'Certified Organic Harvest Delivered Every Morning' },
    dashboard: { name: 'FreshSlot Express Market', tagline: '2-hour delivery slot picker & chilled cold-chain', headline: 'Pick Your Exact 2-Hour Grocery Delivery Slot' },
    editorial: { name: 'ChefPantry Recipe Cart', tagline: '1-click recipe ingredients added straight to cart', headline: 'Shop Complete Dinner Recipes in One Tap' },
    visual: { name: 'OriginFarm Direct', tagline: 'Transparent farm source story for every batch', headline: 'Know the Exact Farm Behind Your Produce' },
    'app-style': { name: 'QuickPantry Reorder', tagline: '1-tap pantry essentials reorder & daily staples', headline: 'Restock Milk, Bread & Staples in 10 Seconds' },
  },
  furniture: {
    corporate: { name: 'NordicForm Living', tagline: 'Room fit dimension checker & solid oak pieces', headline: 'Timeless Timber Furniture Sized for Your Room' },
    dashboard: { name: 'TimberCraft Customizer', tagline: 'Live wood finish & upholstery material switcher', headline: 'Configure Fabric, Leather & Walnut Finishes' },
    editorial: { name: 'AtelierRoom Curated Sets', tagline: 'Shop complete living & dining room ensembles', headline: 'Cohesive Room Sets Designed by Architects' },
    visual: { name: 'HomeAssemble Studio', tagline: 'White-glove delivery & assembly slot booking', headline: 'Delivered & Assembled Inside Your Home' },
    'app-style': { name: 'BlueprintMeasure Furniture', tagline: 'Detailed CAD-style dimension diagrams on every item', headline: 'Check Doorway & Wall Clearances Before Ordering' },
  },
  beauty: {
    corporate: { name: 'SOLIS Botanicals', tagline: 'Interactive 60-second skin type quiz & regimens', headline: 'Clean Botanical Skincare Matched to Your Skin' },
    dashboard: { name: 'VelvetHue Shade Finder', tagline: 'Undertone & foundation shade matcher', headline: 'Find Your True Undertone Match Effortlessly' },
    editorial: { name: 'PureLab Actives', tagline: 'Transparent active ingredient percentages & explainer', headline: 'Clinical Actives Explained Without Jargon' },
    visual: { name: 'GlowRoutine Builder', tagline: 'AM/PM 4-step skincare routine bundler', headline: 'Build Your Morning & Evening Glow Ritual' },
    'app-style': { name: 'RefillDrop Beauty', tagline: 'Eco-refill pods & auto-replenish reminders', headline: 'Sustainable Refills Delivered Right on Time' },
  },

  // 5. REAL ESTATE
  'property-listings': {
    corporate: { name: 'Crestline Luxury Villas', tagline: 'Black & gold villa showcase with virtual floor plans', headline: 'Private Gated Villas & Signature Estates' },
    dashboard: { name: 'MetroNest City Apartments', tagline: 'Map search with sample office commute times', headline: 'Find Apartments Ranked by Daily Commute' },
    editorial: { name: 'VerdantRent Homes', tagline: 'Site visit booking & rent affordability checker', headline: 'Verified Rental Homes With Clear Budgets' },
    visual: { name: 'AxisSquare Commercial', tagline: 'Property comparison ranked by cost per sq ft', headline: 'Compare Offices & Retail by Price per Sq Ft' },
    'app-style': { name: 'TerraPlot Land & Estates', tagline: 'Interactive clickable plot layout & availability', headline: 'Inspect Corner Plots & Facing Availability' },
  },
  builder: {
    corporate: { name: 'Sovereign Towers', tagline: 'Interactive unit selector by tower & floor', headline: 'Iconic High-Rise Living With Live Unit Maps' },
    dashboard: { name: 'GreenAcres Townships', tagline: 'Clickable master plan with parks & clubhouses', headline: '100-Acre Integrated Green Townships' },
    editorial: { name: 'Ironworks Commercial Hub', tagline: 'Office space planner & Grade-A specifications', headline: 'Future-Ready Business Parks & IT Towers' },
    visual: { name: 'BuildRight Custom Homes', tagline: 'Turnkey construction cost calculator with editable rates', headline: 'Plan Your Custom Home Budget Per Sq Ft' },
    'app-style': { name: 'RenewSpace Renovations', tagline: 'Before/after transformation slider & packages', headline: 'Complete Structural & Interior Makeovers' },
  },
  rentals: {
    corporate: { name: 'NestLease Family Homes', tagline: 'Sample nearby schools, hospitals & metro stops', headline: 'Move-In Ready Family Apartments & Villas' },
    dashboard: { name: 'HivePG & Hostels', tagline: 'Live bed availability & daily meal plan options', headline: 'Safe, Furnished Student & Pro PGs' },
    editorial: { name: 'Kinship Co-Living', tagline: 'Lifestyle-based roommate matching & shared lounges', headline: 'Community Living With Transparent Rent' },
    visual: { name: 'Coastline Vacation Stays', tagline: 'Overlap-safe booking calendar for weekend stays', headline: 'Curated Holiday Villas With Instant Dates' },
    'app-style': { name: 'WorkSpace Lease', tagline: 'Commercial lease & CAM cost calculator', headline: 'Flexible Office & Studio Leases Without Surprises' },
  },
  'interior-design': {
    corporate: { name: 'Oakhouse Modern Homes', tagline: 'Room-wise cost estimator with editable sq ft rates', headline: 'Warm Minimalist Interiors Priced Transparently' },
    dashboard: { name: 'Verdant Luxury Atelier', tagline: '360-degree interior concept walkthrough', headline: 'Bespoke Brass, Stone & Timber Residences' },
    editorial: { name: 'Terra Modular Kitchens', tagline: 'L-shaped, parallel & island finish configurator', headline: 'Ergonomic Modular Kitchens Built to Last' },
    visual: { name: 'SlateWork Office Interiors', tagline: 'Workspace planner sized by team headcount', headline: 'Acoustic, Productive Offices for Growing Teams' },
    'app-style': { name: 'PastelNest Budget Makeover', tagline: 'Quick style quiz & curated mood board generator', headline: 'Refresh Your Apartment on a Clear Budget' },
  },
  'commercial-space': {
    corporate: { name: 'Meridian Grade-A Offices', tagline: 'Editable sq ft/person workstation capacity calculator', headline: 'Institutional Office Floorplates Built for Scale' },
    dashboard: { name: 'HighStreet Retail Grid', tagline: 'Sample footfall & nearby co-tenant comparison', headline: 'Prime Retail Frontages Backed by Footfall' },
    editorial: { name: 'HiveWork Coworking Studios', tagline: 'Overlap-safe desk & meeting pod reservations', headline: 'Acoustic Coworking Pods & Team Studios' },
    visual: { name: 'IronDock Logistics Parks', tagline: 'Warehouse matcher by area, height, power & docks', headline: 'High-Clearance Logistics & 3PL Warehouses' },
    'app-style': { name: 'VelvetHall Event Showrooms', tagline: 'Hourly showroom calendar with overlap protection', headline: 'Architectural Launch Venues Priced Hourly' },
  },

  // 6. FOOD & RESTAURANT
  'fine-dining': {
    corporate: { name: 'Maison Sorel Gastronomy', tagline: 'Seasonal tasting menus & sommelier cellar pairings', headline: 'Intimate Candlelit Tasting Menus & Cellar' },
    dashboard: { name: 'Osteria Nero Woodfire', tagline: 'Chef table reservations & live kitchen pass', headline: 'Handmade Pasta & Hearth-Fired Mains' },
    editorial: { name: 'Kaze Kaiseki Bar', tagline: 'Omakase counter seatings & sake flights', headline: 'Precision Japanese Tasting Counter' },
    visual: { name: 'Terrace Botanica', tagline: 'Farm-to-table conservatory & private dining', headline: 'Botanical Tasting Plates Under Glass' },
    'app-style': { name: 'Saffron & Gold Heritage', tagline: 'Royal thali reservations & chef showcase', headline: 'Heirloom Regional Cuisine Reimagined' },
  },
  cafe: {
    corporate: { name: 'Roast & Crumb Coffee House', tagline: 'Interactive coffee builder with live price', headline: 'Single-Origin Espresso & Artisan Viennoiserie' },
    dashboard: { name: 'DeskBrew Work Cafe', tagline: 'Work seat booking with plug & 300 Mbps Wi-Fi specs', headline: 'Ergonomic Focus Desks & Craft Cold Brew' },
    editorial: { name: 'SugarBloom Patisserie Cafe', tagline: 'Custom cake pre-order with 48h notice rule', headline: 'Floral Lattes & Handcrafted Entremets' },
    visual: { name: 'Leaf & Spine Book Cafe', tagline: 'Curated reading shelf & poetry event booking', headline: 'Slow Coffee, Quiet Shelves & Literary Nights' },
    'app-style': { name: 'BoltCup Quick Grab', tagline: 'Order-ahead pickup windows & 8-stamp loyalty card', headline: 'Skip the Line & Collect Loyalty Stamps' },
  },
  bakery: {
    corporate: { name: 'Velvet & Cocoa Cake Studio', tagline: 'Live illustrative cake designer & custom inscriptions', headline: 'Celebration Cakes Built Around Your Story' },
    dashboard: { name: 'Golden Crumb Bread House', tagline: 'Daily stone-deck baking schedule & batch alerts', headline: '36-Hour Slow-Fermented Artisan Sourdough' },
    editorial: { name: 'Lavande Sweet Boutique', tagline: 'Custom 4, 8 & 12-piece macaron gift box builder', headline: 'French Macarons & Ribboned Gift Hampers' },
    visual: { name: 'Oat & Olive Wholesome', tagline: 'Vegan, gluten-free & full ingredient transparency', headline: 'Whole-Grain & Plant-Based Daily Bakes' },
    'app-style': { name: 'Crimson Crown Bulk Orders', tagline: 'Tiered bulk quantity calculator & formal quotes', headline: 'Corporate Hampers & Wedding Boxes at Scale' },
  },
  'food-delivery': {
    corporate: { name: 'ZestDash Kitchens', tagline: '12 local kitchens, live order tracking & server billing', headline: 'Chef-Cooked Meals Delivered Piping Hot' },
    dashboard: { name: 'SpiceRoute Express', tagline: 'Multi-cuisine delivery with live rider dispatch', headline: '25-Minute Neighbourhood Kitchen Delivery' },
    editorial: { name: 'FreshBowl Daily', tagline: 'Curated healthy bowls & subscription lunches', headline: 'Wholesome Bowls From Kitchen to Desk' },
    visual: { name: 'NightOwl Cravings', tagline: 'Late-night burgers, pizza & dessert drops', headline: 'Hot Late-Night Classics Delivered Fast' },
    'app-style': { name: 'TiffinBox Homestyle', tagline: 'One-tap daily home meals & group ordering', headline: 'Homestyle Meals Ordered in Three Taps' },
  },
  catering: {
    corporate: { name: 'SaffronLeaf Royal Catering', tagline: 'Multi-step event planner, quotations & 30% advance', headline: 'Bespoke Weddings & Heritage Banquets' },
    dashboard: { name: 'Maharaja Heritage Weddings', tagline: '3-day wedding planner (Mehendi, Sangeet, Reception)', headline: 'Multi-Day Royal Wedding Hospitality' },
    editorial: { name: 'Boardroom Table Corporate', tagline: 'Recurring corporate meal scheduler & team billing', headline: 'Reliable Office Lunches & Townhall Buffets' },
    visual: { name: 'Confetti & Crumb Birthdays', tagline: 'Interactive birthday theme & live waffle add-ons', headline: 'Playful Party Buffets & Dessert Carts' },
    'app-style': { name: 'GrihaBhojan Home Functions', tagline: 'Per-plate eco banana-leaf meal box builder', headline: 'Traditional Home Puja & Family Meal Boxes' },
  },

  // 7. TRAVEL
  'tour-agency': {
    corporate: { name: 'CompassPeak Journeys', tagline: 'Guided group tours & custom itinerary builder', headline: 'Curated International & Domestic Guided Tours' },
    dashboard: { name: 'VisaTrail Travel Desk', tagline: 'Live trip tracker, visa checklist & departures', headline: 'Stress-Free Group Departures & Visa Help' },
    editorial: { name: 'NomadJournal Escapes', tagline: 'Slow cultural itineraries & boutique stays', headline: 'Authentic Cultural Trails Off the Map' },
    visual: { name: 'HorizonPass Holidays', tagline: 'All-inclusive scenic packages & photo stories', headline: 'Unforgettable Journeys Across 30+ Countries' },
    'app-style': { name: 'RoamQuick Weekend Trips', tagline: 'Mobile itinerary pocket pass & instant booking', headline: 'Book Curated Weekend Escapes in Minutes' },
  },
  hotel: {
    corporate: { name: 'GrandHarbour Suites', tagline: 'Executive rooms, banquet halls & direct booking', headline: 'Refined Urban Hospitality in the City Heart' },
    dashboard: { name: 'MetroStay Business Hotel', tagline: 'Room availability grid & corporate rates', headline: 'High-Speed Workspaces & Restful Suites' },
    editorial: { name: 'MaisonBel Boutique Hotel', tagline: 'Heritage architecture, courtyard dining & spa', headline: 'Intimate Boutique Stays With Local Soul' },
    visual: { name: 'SkylineLoft Hotel', tagline: 'Rooftop pool, panoramic suites & night views', headline: 'Elevated City Stays Above the Skyline' },
    'app-style': { name: 'KeylessInn Express', tagline: 'Mobile check-in, room upgrade & instant stay', headline: 'Smart Keyless Stays for Modern Travelers' },
  },
  resort: {
    corporate: { name: 'AzureCove Beach Resort', tagline: 'Oceanfront villas, wellness spa & family clubs', headline: 'All-Inclusive Coastal Sanctuary & Spa' },
    dashboard: { name: 'PineCrest Mountain Retreat', tagline: 'Cabins, activity schedule & bonfire bookings', headline: 'Misty Highland Villas & Nature Trails' },
    editorial: { name: 'SereneLagoon Sanctuary', tagline: 'Overwater villas, Ayurveda & silent mornings', headline: 'Restorative Luxury Surrounded by Water' },
    visual: { name: 'Solara Desert Camp', tagline: 'Stargazing tents, dune safaris & sunset dining', headline: 'Golden Dunes & Private Starlit Pavilions' },
    'app-style': { name: 'SplashBay Family Resort', tagline: 'Waterpark pass, kid club & villa selector', headline: 'Effortless Family Holidays Under One Roof' },
  },
  'flight-booking': {
    corporate: { name: 'SkyBridge Corporate Air', tagline: 'Multi-city fare search & business class perks', headline: 'Smart Flight Search With Transparent Fares' },
    dashboard: { name: 'FareRadar Live Matrix', tagline: 'Lowest fare calendar & instant seat map', headline: 'Track & Lock the Lowest Airfares Today' },
    editorial: { name: 'FirstWing Lounge Travel', tagline: 'Cabin comparison, baggage & lounge passes', headline: 'Fly Comfortably With Zero Hidden Fees' },
    visual: { name: 'JetHopper Deals', tagline: 'Flash weekend flight deals & multi-stop routes', headline: 'Discover Spontaneous Flight Deals Worldwide' },
    'app-style': { name: 'BoardingPass Mobile Air', tagline: '1-tap web check-in & live gate alerts', headline: 'Book Flights & Manage Boarding on Mobile' },
  },
  'adventure-trips': {
    corporate: { name: 'SummitLine Expeditions', tagline: 'Certified trek leaders, gear list & elevation map', headline: 'Guided Himalayan & Alpine Expeditions' },
    dashboard: { name: 'TrailLog Basecamp', tagline: 'Difficulty grades, batch dates & weather briefs', headline: 'Pick Your Next Trek by Altitude & Season' },
    editorial: { name: 'WildRiver Rafting & Camp', tagline: 'White-water rapids, eco camps & safety gear', headline: 'Raw River & Forest Adventures With Pros' },
    visual: { name: 'PeakChaser Outdoor Club', tagline: 'Full-bleed summit reels & weekend treks', headline: 'Push Your Limits on Scenic Mountain Trails' },
    'app-style': { name: 'TrailPack Pocket Guide', tagline: 'Offline trail map, packing list & spot booking', headline: 'Join Verified Weekend Adventure Batches' },
  },

  // 8. TECHNOLOGY
  saas: {
    corporate: { name: 'CloudPulse Enterprise SaaS', tagline: 'SOC-2 analytics, ROI calculator & demo booking', headline: 'Unified Revenue Operations for Modern Teams' },
    dashboard: { name: 'MetricBoard Live Workspace', tagline: 'Interactive KPI dashboard & cohort explorer', headline: 'Turn Product Telemetry Into Actionable Growth' },
    editorial: { name: 'MinimalDocs Knowledge Cloud', tagline: 'Clean typography, changelog & API walkthrough', headline: 'Calm Software Built for High-Focus Teams' },
    visual: { name: 'FlowMotion Automation', tagline: 'Visual workflow builder & integration showcase', headline: 'Automate Repetitive Ops in Minutes' },
    'app-style': { name: 'SyncPocket Team App', tagline: 'Mobile-first approvals, Slack alerts & pricing', headline: 'Approve Workflows & Track KPIs Anywhere' },
  },
  'it-services': {
    corporate: { name: 'NexaCore IT Consulting', tagline: 'Cloud migration, ERP modernization & SLAs', headline: 'Enterprise Cloud & Digital Transformation' },
    dashboard: { name: 'OpsGuard Managed NOC', tagline: '99.99% uptime SLA tracker & ticket portal', headline: '24/7 Infrastructure Monitoring & Support' },
    editorial: { name: 'CraftCode Studio', tagline: 'Dedicated engineering squads & case studies', headline: 'Senior Full-Stack Teams Embedded With Yours' },
    visual: { name: 'ScaleStack Cloud Partners', tagline: 'AWS/GCP architecture sprints & DevOps', headline: 'Ship Faster With Automated Cloud Pipelines' },
    'app-style': { name: 'HelpDesk365 Mobile IT', tagline: 'Instant IT ticket triage & asset management', headline: 'Zero-Friction IT Support for Hybrid Teams' },
  },
  'ai-startup': {
    corporate: { name: 'SynapseAI Enterprise', tagline: 'Private LLM workflows, evals & security compliance', headline: 'Production AI Agents With Human Guardrails' },
    dashboard: { name: 'PromptLab Studio', tagline: 'Live token playground, latency & model bench', headline: 'Test, Compare & Deploy Custom AI Pipelines' },
    editorial: { name: 'Lumina Research AI', tagline: 'Safety papers, benchmarks & vision mission', headline: 'Interpretable Intelligence for Real Science' },
    visual: { name: 'NovaGen Creative AI', tagline: 'Interactive media synthesis & studio showcase', headline: 'Generate Studio-Grade Visuals at Speed' },
    'app-style': { name: 'CopilotPocket Assistant', tagline: 'Voice & chat productivity assistant on mobile', headline: 'Your Smart Work Companion in Your Pocket' },
  },
  cybersecurity: {
    corporate: { name: 'AegisZero Trust Security', tagline: 'SOC-2 readiness, pentesting & compliance audit', headline: 'Zero-Trust Defense for Cloud Enterprises' },
    dashboard: { name: 'ThreatWatch SIEM', tagline: 'Live posture score & incident response feed', headline: 'Detect & Contain Threats in Under 60 Seconds' },
    editorial: { name: 'CipherVault Advisory', tagline: 'Executive threat briefings & CISO playbooks', headline: 'Quiet Precision in Endpoint & Identity Defense' },
    visual: { name: 'RedTeam Shield', tagline: 'Continuous attack surface mapping & bug bounty', headline: 'Find Vulnerabilities Before Attackers Do' },
    'app-style': { name: 'PassKey Mobile Auth', tagline: 'Biometric SSO & 2FA team authenticator', headline: 'Passwordless Access Across Every Device' },
  },
  'mobile-app': {
    corporate: { name: 'OrbitPay Fintech App', tagline: 'App Store showcase, QR demo & security specs', headline: 'Fast Everyday Payments & Smart Budgeting' },
    dashboard: { name: 'HabitGrid Tracker App', tagline: 'Interactive streak preview & widget gallery', headline: 'Build Daily Habits With Clean Analytics' },
    editorial: { name: 'ReadLeaf Reader App', tagline: 'Distraction-free reading & offline highlights', headline: 'Save Articles & Books for Calm Reading' },
    visual: { name: 'BeatWave Audio App', tagline: 'Spatial audio preview, playlists & creator tools', headline: 'Studio-Quality Sound in Your Pocket' },
    'app-style': { name: 'SnapTask Quick App', tagline: 'Interactive mobile screens & 1-tap waitlist', headline: 'Organize Your Day in Thirty Seconds' },
  },

  // 9. FITNESS
  gym: {
    corporate: { name: 'IronPeak Strength Club', tagline: 'Membership tiers, class timetable & free trial pass', headline: 'Olympic Lifting, Turf Conditioning & Recovery' },
    dashboard: { name: 'PulseTrack Performance Gym', tagline: 'PR leaderboard, body scan & WOD schedule', headline: 'Data-Driven Strength & Conditioning' },
    editorial: { name: 'Forma Movement Studio', tagline: 'Minimalist equipment, small groups & coaching', headline: 'Intentional Strength Training Without Crowds' },
    visual: { name: 'ApexBox Cross-Training', tagline: 'High-energy HIIT, sled lanes & 7-day pass', headline: 'Train Harder With Coach-Led Group Sessions' },
    'app-style': { name: 'FlexPass 24/7 Gym', tagline: 'QR gym entry, live crowd meter & class book', headline: '24/7 Access & Instant Class Reservations' },
  },
  'yoga-studio': {
    corporate: { name: 'PranaFlow Yoga Shala', tagline: 'Vinyasa, Ashtanga & breathwork class schedule', headline: 'Traditional Yoga & Mindful Breathwork' },
    dashboard: { name: 'AsanaTrack Studio', tagline: 'Teacher bios, mat booking & workshop calendar', headline: 'Reserve Your Mat for Morning & Sunset Flows' },
    editorial: { name: 'Stillness Loft Yoga', tagline: 'Restorative yin, sound baths & teacher training', headline: 'Quiet Sanctuary for Mobility & Calm' },
    visual: { name: 'SunSalute Outdoor Yoga', tagline: 'Rooftop flows, retreats & beginner packs', headline: 'Reconnect With Movement in Natural Light' },
    'app-style': { name: 'MindMat Pocket Yoga', tagline: 'On-demand 20-min flows & studio check-in', headline: 'Practice at the Studio or Stream From Home' },
  },
  'personal-trainer': {
    corporate: { name: 'CoachArjun 1-on-1 Training', tagline: 'Custom hypertrophy plans, macros & client results', headline: 'Personal Coaching Built Around Your Schedule' },
    dashboard: { name: 'MacroFit Client Portal', tagline: 'Weekly check-in tracker & progressive overload', headline: 'Track Lifts, Steps & Nutrition in One Place' },
    editorial: { name: 'KineticRehab Coaching', tagline: 'Post-injury mobility & pain-free strength', headline: 'Evidence-Based Strength & Joint Longevity' },
    visual: { name: 'Transform90 Athletics', tagline: '12-week transformation showcase & video form', headline: '90-Day Guided Fat Loss & Muscle Gain' },
    'app-style': { name: 'PocketCoach Daily', tagline: 'Chat check-ins, workout logs & quick booking', headline: 'Daily Accountability Right on Your Phone' },
  },
  'sports-club': {
    corporate: { name: 'MetroRacquet & Swim Club', tagline: 'Tennis, badminton, Olympic pool & memberships', headline: 'Premier Multi-Sport Club & Academy' },
    dashboard: { name: 'CourtBook Sports Arena', tagline: 'Live hourly turf, padel & badminton court grid', headline: 'Book Floodlit Courts & Tournaments Online' },
    editorial: { name: 'Heritage Turf & Cricket', tagline: 'Coaching academies, nets & weekend leagues', headline: 'Pro-Grade Surfaces & Youth Coaching' },
    visual: { name: 'Velocity Athletics Hub', tagline: 'Sprint track, basketball & league standings', headline: 'Compete Every Weekend in City Leagues' },
    'app-style': { name: 'PlayMatch Club App', tagline: 'Find sparring partners & split court fees', headline: 'Book Courts & Join Local Matches Fast' },
  },
  'wellness-center': {
    corporate: { name: 'AyuBalance Holistic Spa', tagline: 'Ayurvedic therapies, sauna & stress recovery', headline: 'Restorative Wellness & Integrative Therapies' },
    dashboard: { name: 'Cryo & Recovery Lab', tagline: 'Ice bath, red-light & physio slot booking', headline: 'Modern Recovery Science for Peak Energy' },
    editorial: { name: 'TerraSpa Sanctuary', tagline: 'Botanical massages, hydrotherapy & day retreats', headline: 'Unplug With Slow Holistic Treatments' },
    visual: { name: 'Vitality Retreat House', tagline: 'Detox programs, sleep clinics & nutrition', headline: 'Reset Sleep, Gut Health & Daily Energy' },
    'app-style': { name: 'CalmDay Spa Booking', tagline: 'Instant therapist selection & gift vouchers', headline: 'Book Same-Day Massage & Recovery Slots' },
  },

  // 10. MANUFACTURING
  'automobile-parts': {
    corporate: { name: 'TorqueForge Precision', tagline: 'IATF 16949 CNC powertrain & EV thermal parts', headline: 'Precision Automotive Components at OEM Scale' },
    dashboard: { name: 'AutoSpec Tier-1 Supply', tagline: 'PPM quality metrics, tolerance matrix & RFQ', headline: 'Zero-Defect Machining With Live QC Telemetry' },
    editorial: { name: 'AxisDrive Castings', tagline: 'Aluminium die-casting & metallurgy whitepapers', headline: 'Lightweight EV Chassis & Structural Castings' },
    visual: { name: 'VeloGear Forgings', tagline: '5-axis robotic cells & global OEM export', headline: 'High-Torque Gears & Forged Assemblies' },
    'app-style': { name: 'PartLink OEM Portal', tagline: 'Instant CAD upload, MOQ lookup & RFQ desk', headline: 'Upload STEP Drawings & Get Quotes in 24h' },
  },
  textiles: {
    corporate: { name: 'LoomCraft Technical Mills', tagline: 'GOTS-certified organic weaves & low-water dye', headline: 'Sustainable Fabrics Woven for Global Brands' },
    dashboard: { name: 'WeaveMatrix Mill Portal', tagline: 'GSM, shrinkage specs & 5-day Pantone lab dips', headline: 'Track Mill Runs From 300 Yards to Container' },
    editorial: { name: 'Indigo & Khadi Atelier', tagline: 'Heritage natural indigo & regenerative cotton', headline: 'Traceable Natural Fibres With QR Provenance' },
    visual: { name: 'TechKnit Performance', tagline: 'Moisture-wicking athleisure & recycled nylon', headline: 'Engineered Performance Knits for Sportswear' },
    'app-style': { name: 'SwatchOrder Express', tagline: 'Order physical hanger swatches & lab dips fast', headline: 'Request Mill Sample Yardage on Mobile' },
  },
  machinery: {
    corporate: { name: 'Kinetics Heavy Systems', tagline: '5-axis CNC centers & industrial laser cutters', headline: 'Industrial Automation Built for 24/7 Duty' },
    dashboard: { name: 'RoboCell Telemetry', tagline: 'Spindle specs, fleet uptime & factory demo', headline: 'Robotic Palletizers & Predictive Maintenance' },
    editorial: { name: 'PrecisionMill Engineering', tagline: 'Turnkey machine tools & 5-year spindle care', headline: 'German-Grade Rigidity for Heavy Fabrication' },
    visual: { name: 'LaserCut Pro Systems', tagline: '12kW fiber laser cutting speed & showcase', headline: 'High-Speed Sheet & Tube Laser Processing' },
    'app-style': { name: 'PlantService Parts App', tagline: 'Spare parts lookup & field engineer dispatch', headline: 'Order Machine Spares & Book Service Visits' },
  },
  chemicals: {
    corporate: { name: 'ChemPure Industrial', tagline: 'High-purity specialty polymers & lab reagents', headline: 'ISO-Certified Specialty Chemicals & Solvents' },
    dashboard: { name: 'ReagentSpec Portal', tagline: 'COA/MSDS downloads, purity grades & bulk RFQ', headline: 'Instant Batch COA & Safety Data Sheets' },
    editorial: { name: 'BioCoatings Research', tagline: 'Low-VOC sustainable resins & waterborne coats', headline: 'Safer Industrial Coatings Without Compromise' },
    visual: { name: 'SynthLab Bulk Supply', tagline: 'Tanker & drum logistics across 20+ ports', headline: 'Reliable Bulk Chemical Supply Chain' },
    'app-style': { name: 'ChemOrder Compliance', tagline: 'Hazard compliance checks & drum reorder', headline: 'Compliant Chemical Procurement in 3 Steps' },
  },
  packaging: {
    corporate: { name: 'EcoBox & Pack Solutions', tagline: 'FSC corrugated mailers & molded pulp trays', headline: 'Custom-Printed Sustainable Packaging at Scale' },
    dashboard: { name: 'PackCalc Volume Estimator', tagline: 'Live unit cost by MOQ, flute & print finish', headline: 'Calculate Box Pricing & Lead Times Instantly' },
    editorial: { name: 'PurePulp Compostables', tagline: 'Plastic-free food containers & barrier pouches', headline: '100% Home-Compostable Brand Packaging' },
    visual: { name: 'BrandWrap Luxury Boxes', tagline: 'Magnetic rigid boxes, foil stamping & inserts', headline: 'Unboxing Experiences Built for D2C Brands' },
    'app-style': { name: 'SampleBox Quick Print', tagline: '3D dieline upload & 5-day prototype run', headline: 'Order Custom Printed Sample Boxes Fast' },
  },
};

export function getTemplateVariantIdentity(domainId: string, layoutId: BaseLayoutId): TemplateVariantIdentity {
  const idx = LAYOUT_INDEX[layoutId] ?? 1;
  const spec = DOMAIN_VARIANTS[domainId]?.[layoutId];
  const heroImage = `/images/open-source/${domainId}/${idx}.jpg`;
  const themeOverrides = VARIANT_PALETTES[layoutId];

  if (spec) {
    return {
      brandName: spec.name,
      tagline: spec.tagline,
      headline: spec.headline,
      heroImage,
      themeOverrides,
    };
  }

  return {
    brandName: `${domainId} (${layoutId})`,
    tagline: `Professional ${layoutId} template`,
    headline: `Modern ${domainId} Experience`,
    heroImage,
    themeOverrides,
  };
}
