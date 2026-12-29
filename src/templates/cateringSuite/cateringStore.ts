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
  return `th_ct_db_${templateId}_v1`;
}

export async function createInitialCateringDb(cfg: CateringThemeConfig): Promise<CateringDatabase> {
  const accounts = await Promise.all(
    DEMO_CATERING_ACCOUNTS.map(async (d, idx) => {
      const salt = `ct_demo_${idx + 1}`;
      const passwordHash = await hashCateringPassword(d.password, salt);
      return { id: `CT-A-${idx + 1}`, name: d.name, email: d.email, role: d.role, salt, passwordHash, active: true };
    }),
  );

  const dishes = [
    { id: 'd-wd1', course: 'Welcome Drink' as const, name: 'Kesar Badam Thandai', veg: true, image: cfg.images[2] },
    { id: 'd-wd2', course: 'Welcome Drink' as const, name: 'Mint Kokum Cooler', veg: true, image: cfg.images[3] },
    { id: 'd-st1', course: 'Starters' as const, name: 'Paneer Pasanda Tikka', veg: true, image: cfg.images[5] },
    { id: 'd-st2', course: 'Starters' as const, name: 'Crispy Corn & Pepper', veg: true, image: cfg.images[3] },
    { id: 'd-mn1', course: 'Mains' as const, name: 'Awadhi Dum Biryani', veg: false, image: cfg.images[4] },
    { id: 'd-mn2', course: 'Mains' as const, name: 'Saffron Veg Pulao & Dal', veg: true, image: cfg.images[2] },
    { id: 'd-ds1', course: 'Dessert' as const, name: 'Kesar Rasmalai Bowl', veg: true, image: cfg.images[6] },
    { id: 'd-ds2', course: 'Dessert' as const, name: 'Warm Moong Dal Halwa', veg: true, image: cfg.images[6] },
  ];

  const packages = [
    { id: 'pkg-royal', name: 'Royal Banquet Feast', pricePerGuest: 350, description: '4-Course signature menu with welcome drink, 2 starters, 2 mains & dessert.', maxSwaps: 3, dishIds: ['d-wd1', 'd-st1', 'd-mn2', 'd-ds1'] },
    { id: 'pkg-grand', name: 'Grand Imperial Spread', pricePerGuest: 480, description: 'Deluxe multi-cuisine banquet with artisanal chaat & desserts.', maxSwaps: 4, dishIds: ['d-wd2', 'd-st1', 'd-mn1', 'd-ds2'] },
    { id: 'pkg-exec', name: 'Executive Celebration', pricePerGuest: 290, description: 'Focused 3-course menu ideal for intimate functions & office lunches.', maxSwaps: 2, dishIds: ['d-wd1', 'd-st2', 'd-mn2', 'd-ds1'] },
  ];

  const sampleCalc = calculateCateringServerBill({ guests: 150, ratePerGuest: 350, counterFee: 8000, staffFee: 6000, discountPct: 5, transportFee: 1500 });
  const c = sampleCalc.ok ? sampleCalc.calc : { guests: 150, ratePerGuest: 350, plateTotal: 52500, counterFee: 8000, staffFee: 6000, grossSubtotal: 66500, discountAmt: 3325, discountedSubtotal: 63175, taxAmt: 3159, transportFee: 1500, grandTotal: 67834, advance30: 20350, balance70: 47484 };

  return {
    packages,
    dishes,
    events: [
      {
        id: 'EVT-EXP-99',
        customerEmail: 'customer@demo.cater',
        customerName: 'Meera & Karthik (Host)',
        eventType: 'Wedding Reception',
        eventDate: '2027-03-10',
        eventTime: '07:30 PM',
        venue: 'Palace Grounds Pavilion',
        dietMode: 'Pure Veg',
        guests: 150,
        packageName: 'Royal Banquet Feast',
        selectedDishes: ['Kesar Badam Thandai', 'Paneer Pasanda Tikka', 'Saffron Veg Pulao & Dal', 'Kesar Rasmalai Bowl'],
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
