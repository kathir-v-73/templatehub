import { hashCateringPassword } from './cateringAuthService';
import { calculateCateringServerBill } from './cateringServerEngine';
import { CateringDatabase, CateringThemeConfig } from './cateringTypes';

export const DEMO_CATERING_ACCOUNTS = [
  { role: 'customer' as const, label: 'Customer', email: 'customer@demo.cater', password: 'CustCater!1', name: 'Meera & Karthik (Host)' },
  { role: 'admin' as const, label: 'Catering Admin', email: 'admin@demo.cater', password: 'AdminCater!1', name: 'Rajeshwari Iyer (Director)' },
  { role: 'kitchen' as const, label: 'Kitchen Staff', email: 'kitchen@demo.cater', password: 'KitchenCater!1', name: 'Chef Raghav (Kitchen Lead)' },
  { role: 'service' as const, label: 'Service Staff', email: 'service@demo.cater', password: 'ServiceCater!1', name: 'Suresh Menon (Banquet Captain)' },
];

export function getCateringDbKey(templateId: string): string {
  return `th_ct_db_${templateId}_v2`;
}

export async function createInitialCateringDb(cfg: CateringThemeConfig): Promise<CateringDatabase> {
  const accounts = await Promise.all(
    DEMO_CATERING_ACCOUNTS.map(async (d, idx) => {
      const salt = `ct_demo_${idx + 1}`;
      const passwordHash = await hashCateringPassword(d.password, salt);
      return { id: `CT-A-${idx + 1}`, name: d.name, email: d.email, role: d.role, salt, passwordHash, active: true };
    }),
  );

  const MENU_BY_MODE: Record<CateringThemeConfig['specialMode'], {
    dishes: CateringDatabase['dishes'];
    packages: CateringDatabase['packages'];
    sampleEvent: { eventType: string; venue: string; host: string; guests: number; pkg: string };
  }> = {
    flagship: {
      dishes: [
        { id: 'd-wd1', course: 'Welcome Drink', name: 'Kesar Badam Thandai', veg: true, image: cfg.images[2] },
        { id: 'd-wd2', course: 'Welcome Drink', name: 'Mint Kokum Cooler', veg: true, image: cfg.images[3] },
        { id: 'd-st1', course: 'Starters', name: 'Paneer Pasanda Tikka', veg: true, image: cfg.images[5] },
        { id: 'd-st2', course: 'Starters', name: 'Crispy Corn & Pepper', veg: true, image: cfg.images[3] },
        { id: 'd-mn1', course: 'Mains', name: 'Awadhi Dum Biryani', veg: false, image: cfg.images[4] },
        { id: 'd-mn2', course: 'Mains', name: 'Saffron Veg Pulao & Dal', veg: true, image: cfg.images[2] },
        { id: 'd-ds1', course: 'Dessert', name: 'Kesar Rasmalai Bowl', veg: true, image: cfg.images[6] },
        { id: 'd-ds2', course: 'Dessert', name: 'Warm Moong Dal Halwa', veg: true, image: cfg.images[6] },
      ],
      packages: [
        { id: 'pkg-royal', name: 'Royal Banquet Feast', pricePerGuest: 350, description: '4-Course signature menu with welcome drink, 2 starters, 2 mains & dessert.', maxSwaps: 3, dishIds: ['d-wd1', 'd-st1', 'd-mn2', 'd-ds1'] },
        { id: 'pkg-grand', name: 'Grand Imperial Spread', pricePerGuest: 480, description: 'Deluxe multi-cuisine banquet with artisanal chaat & desserts.', maxSwaps: 4, dishIds: ['d-wd2', 'd-st1', 'd-mn1', 'd-ds2'] },
        { id: 'pkg-exec', name: 'Executive Celebration', pricePerGuest: 290, description: 'Focused 3-course menu ideal for intimate functions & office lunches.', maxSwaps: 2, dishIds: ['d-wd1', 'd-st2', 'd-mn2', 'd-ds1'] },
      ],
      sampleEvent: { eventType: 'Wedding Reception', venue: 'Palace Grounds Pavilion', host: 'Meera & Karthik (Host)', guests: 150, pkg: 'Royal Banquet Feast' },
    },
    'royal-multi-day': {
      dishes: [
        { id: 'd-wd1', course: 'Welcome Drink', name: 'Royal Rose & Pistachio Sharbat', veg: true, image: cfg.images[2] },
        { id: 'd-wd2', course: 'Welcome Drink', name: 'Spiced Jamun & Lime Cooler', veg: true, image: cfg.images[3] },
        { id: 'd-st1', course: 'Starters', name: 'Galouti Kebab & Ulta Tawa Paratha', veg: false, image: cfg.images[5] },
        { id: 'd-st2', course: 'Starters', name: 'Rajwadi Paneer Tikka Trio', veg: true, image: cfg.images[3] },
        { id: 'd-mn1', course: 'Mains', name: 'Jodhpuri Dal Baati & Gatte', veg: true, image: cfg.images[4] },
        { id: 'd-mn2', course: 'Mains', name: 'Nizami Zafrani Dum Biryani', veg: false, image: cfg.images[2] },
        { id: 'd-ds1', course: 'Dessert', name: 'Shahi Rabri Malpua Live', veg: true, image: cfg.images[6] },
        { id: 'd-ds2', course: 'Dessert', name: 'Gulkand Pistachio Kulfi', veg: true, image: cfg.images[6] },
      ],
      packages: [
        { id: 'pkg-mandap', name: 'Maharaja 3-Day Wedding Saga', pricePerGuest: 650, description: 'Mehendi Chaat, Sangeet Cocktail & Grand Reception Mandap Feast.', maxSwaps: 5, dishIds: ['d-wd1', 'd-st2', 'd-mn1', 'd-ds1'] },
        { id: 'pkg-sangeet', name: 'Sangeet Live Counters Gala', pricePerGuest: 520, description: '12 live tawa, chaat, and tandoor counters for evening celebrations.', maxSwaps: 4, dishIds: ['d-wd2', 'd-st1', 'd-mn2', 'd-ds2'] },
        { id: 'pkg-haldi', name: 'Haldi Morning Brunch Spread', pricePerGuest: 340, description: 'Sattvic coastal & heritage breakfast buffet with brass filter coffee.', maxSwaps: 2, dishIds: ['d-wd1', 'd-st2', 'd-mn1', 'd-ds1'] },
      ],
      sampleEvent: { eventType: '3-Day Royal Wedding', venue: 'Udaipur Heritage Courtyard', host: 'Raghavendra & Diya', guests: 240, pkg: 'Maharaja 3-Day Wedding Saga' },
    },
    'corporate-recurring': {
      dishes: [
        { id: 'd-wd1', course: 'Welcome Drink', name: 'Cold-Pressed Valencia Citrus', veg: true, image: cfg.images[2] },
        { id: 'd-wd2', course: 'Welcome Drink', name: 'Iced Matcha Almond Latte', veg: true, image: cfg.images[3] },
        { id: 'd-st1', course: 'Starters', name: 'Mediterranean Mezze & Pita', veg: true, image: cfg.images[5] },
        { id: 'd-st2', course: 'Starters', name: 'Herb-Grilled Chicken Skewers', veg: false, image: cfg.images[3] },
        { id: 'd-mn1', course: 'Mains', name: 'Executive Quinoa & Teriyaki Bowl', veg: true, image: cfg.images[4] },
        { id: 'd-mn2', course: 'Mains', name: 'Artisanal Pasta & Sourdough Box', veg: true, image: cfg.images[2] },
        { id: 'd-ds1', course: 'Dessert', name: '70% Dark Chocolate Berry Tart', veg: true, image: cfg.images[6] },
        { id: 'd-ds2', course: 'Dessert', name: 'Greek Yogurt Granola Parfait', veg: true, image: cfg.images[6] },
      ],
      packages: [
        { id: 'pkg-townhall', name: 'Townhall All-Hands Buffet', pricePerGuest: 420, description: 'Allergen-labeled executive buffet with zero-plastic chafing setup.', maxSwaps: 3, dishIds: ['d-wd1', 'd-st1', 'd-mn1', 'd-ds1'] },
        { id: 'pkg-board', name: 'Boardroom Bento Series', pricePerGuest: 380, description: 'Individually plated warm ceramic-style executive meal boxes.', maxSwaps: 3, dishIds: ['d-wd2', 'd-st2', 'd-mn2', 'd-ds2'] },
        { id: 'pkg-sprint', name: 'Weekly Tech Sprint Fuel', pricePerGuest: 260, description: 'High-protein recurring lunch program with GST consolidated billing.', maxSwaps: 2, dishIds: ['d-wd1', 'd-st1', 'd-mn1', 'd-ds2'] },
      ],
      sampleEvent: { eventType: 'Quarterly Tech Townhall', venue: 'CyberHub Auditorium Level 4', host: 'Ananya Sen (Ops Lead)', guests: 180, pkg: 'Townhall All-Hands Buffet' },
    },
    'birthday-themes': {
      dishes: [
        { id: 'd-wd1', course: 'Welcome Drink', name: 'Cotton Candy Berry Fizz', veg: true, image: cfg.images[2] },
        { id: 'd-wd2', course: 'Welcome Drink', name: 'Mango Boba Sparkler', veg: true, image: cfg.images[3] },
        { id: 'd-st1', course: 'Starters', name: 'Loaded Cheesy Nachos Cone', veg: true, image: cfg.images[5] },
        { id: 'd-st2', course: 'Starters', name: 'Crispy Peri-Peri Sliders', veg: false, image: cfg.images[3] },
        { id: 'd-mn1', course: 'Mains', name: 'Wood-Fired Party Pizza Bar', veg: true, image: cfg.images[4] },
        { id: 'd-mn2', course: 'Mains', name: 'Mac & Cheese Truffle Cups', veg: true, image: cfg.images[2] },
        { id: 'd-ds1', course: 'Dessert', name: 'Live Belgian Waffle & Nutella Bar', veg: true, image: cfg.images[6] },
        { id: 'd-ds2', course: 'Dessert', name: 'Rainbow Cupcake & Gelato Tower', veg: true, image: cfg.images[6] },
      ],
      packages: [
        { id: 'pkg-carnival', name: 'Neon Carnival Buffet + Live Bar', pricePerGuest: 390, description: 'Sliders, wood-fired pizza station, live waffle bar & candy floss cart.', maxSwaps: 3, dishIds: ['d-wd1', 'd-st1', 'd-mn1', 'd-ds1'] },
        { id: 'pkg-milestone', name: 'Milestone Cocktail & Tapas', pricePerGuest: 460, description: 'Floating tapas, gourmet sliders, and signature mocktail mixology.', maxSwaps: 4, dishIds: ['d-wd2', 'd-st2', 'd-mn2', 'd-ds2'] },
        { id: 'pkg-kids', name: 'Junior Birthday Snack Box', pricePerGuest: 240, description: 'Kid-approved mini burgers, mac cups & rainbow cupcake boxes.', maxSwaps: 2, dishIds: ['d-wd1', 'd-st1', 'd-mn2', 'd-ds2'] },
      ],
      sampleEvent: { eventType: '30th Milestone Soirée', venue: 'Skyline Terrace Lounge', host: 'Riya & Kabir', guests: 90, pkg: 'Neon Carnival Buffet + Live Bar' },
    },
    'home-meal-boxes': {
      dishes: [
        { id: 'd-wd1', course: 'Welcome Drink', name: 'Traditional Panagam & Tulsi Cooler', veg: true, image: cfg.images[2] },
        { id: 'd-wd2', course: 'Welcome Drink', name: 'Elaneer Tender Coconut Nectar', veg: true, image: cfg.images[3] },
        { id: 'd-st1', course: 'Starters', name: 'Crispy Medu Vada & Bonda', veg: true, image: cfg.images[5] },
        { id: 'd-st2', course: 'Starters', name: 'Kaju Paneer Pakoda', veg: true, image: cfg.images[3] },
        { id: 'd-mn1', course: 'Mains', name: 'Banana-Leaf Sadya & Avial', veg: true, image: cfg.images[4] },
        { id: 'd-mn2', course: 'Mains', name: 'Ghee Bisibele Bath & Boondi', veg: true, image: cfg.images[2] },
        { id: 'd-ds1', course: 'Dessert', name: 'Ada Pradhaman Payasam', veg: true, image: cfg.images[6] },
        { id: 'd-ds2', course: 'Dessert', name: 'Pure Ghee Mysore Pak', veg: true, image: cfg.images[6] },
      ],
      packages: [
        { id: 'pkg-puja', name: 'Griha Pravesh Sattvic Sadya', pricePerGuest: 280, description: 'No-onion no-garlic 14-item traditional banana-leaf feast.', maxSwaps: 3, dishIds: ['d-wd1', 'd-st1', 'd-mn1', 'd-ds1'] },
        { id: 'pkg-ecobox', name: 'Areca-Leaf Puja Meal Box', pricePerGuest: 220, description: 'Compostable individual meal boxes for home functions & guests.', maxSwaps: 2, dishIds: ['d-wd2', 'd-st2', 'd-mn2', 'd-ds2'] },
        { id: 'pkg-family', name: 'Anniversary Home Buffet', pricePerGuest: 330, description: 'Full chafing-dish home setup with brass coffee & live counter.', maxSwaps: 3, dishIds: ['d-wd1', 'd-st2', 'd-mn1', 'd-ds2'] },
      ],
      sampleEvent: { eventType: 'Griha Pravesh Ceremony', venue: '14 Lotus Villa, Jayanagar', host: 'Subramanian Family', guests: 110, pkg: 'Griha Pravesh Sattvic Sadya' },
    },
  };

  const modeCfg = MENU_BY_MODE[cfg.specialMode] || MENU_BY_MODE.flagship;
  const dishes = modeCfg.dishes;
  const packages = modeCfg.packages;

  const sampleCalc = calculateCateringServerBill({ guests: modeCfg.sampleEvent.guests, ratePerGuest: packages[0].pricePerGuest, counterFee: 8000, staffFee: 6000, discountPct: 5, transportFee: 1500 });
  const c = sampleCalc.ok ? sampleCalc.calc : { guests: 150, ratePerGuest: 350, plateTotal: 52500, counterFee: 8000, staffFee: 6000, grossSubtotal: 66500, discountAmt: 3325, discountedSubtotal: 63175, taxAmt: 3159, transportFee: 1500, grandTotal: 67834, advance30: 20350, balance70: 47484 };

  return {
    packages,
    dishes,
    events: [
      {
        id: 'EVT-EXP-99',
        customerEmail: 'customer@demo.cater',
        customerName: modeCfg.sampleEvent.host,
        eventType: modeCfg.sampleEvent.eventType,
        eventDate: '2027-03-10',
        eventTime: '07:30 PM',
        venue: modeCfg.sampleEvent.venue,
        dietMode: 'Pure Veg',
        guests: modeCfg.sampleEvent.guests,
        packageName: modeCfg.sampleEvent.pkg,
        selectedDishes: dishes.slice(0, 4).map((d) => d.name),
        hasCounter: true,
        hasStaff: true,
        calc: c,
        validUntil: '2025-01-01',
        receivedAmount: 0,
        balanceAmount: c.grandTotal,
        status: 'Quoted',
        kitchenChecklist: [{ item: '150x Kesar Badam Thandai', done: false }, { item: '150x Paneer Pasanda Tikka', done: false }],
        assignedServiceStaff: 'Suresh Menon (Banquet Captain)',
        messages: ['Expired sample quotation for validation testing.'],
        createdAt: '2024-12-15',
      },
      {
        id: 'EVT-CAP-1',
        customerEmail: 'host2@demo.cater',
        customerName: 'Vikramaditya Rao',
        eventType: 'Corporate Gala',
        eventDate: '2027-02-20',
        eventTime: '01:00 PM',
        venue: 'Grand Ballroom A',
        dietMode: 'Pure Veg',
        guests: 120,
        packageName: 'Royal Banquet Feast',
        selectedDishes: ['Kesar Badam Thandai', 'Paneer Pasanda Tikka'],
        hasCounter: false,
        hasStaff: true,
        calc: c,
        validUntil: '2027-02-10',
        receivedAmount: c.advance30,
        balanceAmount: c.balance70,
        status: 'Confirmed',
        kitchenChecklist: [{ item: '120x Paneer Pasanda Tikka', done: true }],
        assignedServiceStaff: 'Suresh Menon (Banquet Captain)',
        messages: [],
        createdAt: '2026-12-20',
      },
      {
        id: 'EVT-CAP-2',
        customerEmail: 'host3@demo.cater',
        customerName: 'Anjali Deshmukh',
        eventType: 'Wedding',
        eventDate: '2027-02-20',
        eventTime: '07:00 PM',
        venue: 'Lotus Courtyard',
        dietMode: 'Veg + Non-Veg',
        guests: 180,
        packageName: 'Grand Imperial Spread',
        selectedDishes: ['Awadhi Dum Biryani', 'Kesar Rasmalai Bowl'],
        hasCounter: true,
        hasStaff: true,
        calc: c,
        validUntil: '2027-02-10',
        receivedAmount: c.advance30,
        balanceAmount: c.balance70,
        status: 'Confirmed',
        kitchenChecklist: [{ item: '180x Awadhi Dum Biryani', done: false }],
        assignedServiceStaff: 'Suresh Menon (Banquet Captain)',
        messages: [],
        createdAt: '2026-12-22',
      },
    ],
    unavailableDates: ['2027-01-26', '2027-02-14'],
    dailyMaxEvents: 2,
    tastingRequests: [
      { id: 'TST-1', customerName: 'Meera & Karthik', date: '2027-01-18', guests: 4, notes: 'Royal Banquet tasting', status: 'Scheduled (Demo)' },
    ],
    accounts,
  };
}

export function loadCateringDbSync(cfg: CateringThemeConfig): CateringDatabase | null {
  try {
    const raw = localStorage.getItem(getCateringDbKey(cfg.id));
    return raw ? (JSON.parse(raw) as CateringDatabase) : null;
  } catch { return null; }
}

export function saveCateringDb(templateId: string, db: CateringDatabase): void {
  try {
    localStorage.setItem(getCateringDbKey(templateId), JSON.stringify(db));
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel('catering_live_db');
      ch.postMessage({ templateId, at: Date.now() });
      ch.close();
    }
  } catch {}
}
