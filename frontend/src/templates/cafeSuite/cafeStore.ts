import { hashCafePassword } from './cafeAuthService';
import { CafeSharedState, CafeTemplateConfig } from './cafeTypes';

export const DEMO_CAFE_ACCOUNTS = [
  { role: 'customer' as const, label: 'Cafe Guest', email: 'customer@demo.cafe', password: 'CustCafe!1', name: 'Ananya Verma (Guest)', stamps: 5 },
  { role: 'staff' as const, label: 'Barista Staff', email: 'staff@demo.cafe', password: 'StaffCafe!1', name: 'Kabir Sen (Head Barista)', stamps: 0 },
  { role: 'admin' as const, label: 'Cafe Admin', email: 'admin@demo.cafe', password: 'AdminCafe!1', name: 'Neha Kulkarni (Owner)', stamps: 0 },
];

export function getCafeSharedKey(templateId: string): string {
  return `th_cafe_shared_${templateId}`;
}

export async function createInitialCafeState(cfg: CafeTemplateConfig): Promise<CafeSharedState> {
  const accounts = await Promise.all(
    DEMO_CAFE_ACCOUNTS.map(async (d, idx) => {
      const salt = `cafe_demo_${idx + 1}`;
      const passwordHash = await hashCafePassword(d.password, salt);
      return {
        id: `CF-A-${idx + 1}`,
        name: d.name,
        email: d.email,
        role: d.role,
        salt,
        passwordHash,
        active: true,
        stamps: d.stamps,
      };
    }),
  );

  const m0 = cfg.menu[0];

  return {
    menu: cfg.menu.map((m) => ({ ...m })),
    orders: [
      {
        id: 'ORD-301',
        customerEmail: 'customer@demo.cafe',
        customerName: 'Ananya Verma (Guest)',
        mode: 'Dine-In',
        items: [{ name: m0.name, size: 'Medium', addOns: ['Oat Milk'], qty: 1, lineTotal: m0.basePrice + 40 + 45 }],
        subtotal: m0.basePrice + 85,
        discount: 0,
        total: m0.basePrice + 85,
        status: 'Preparing',
        createdAt: '2026-12-29',
      },
    ],
    seatBookings: [
      {
        id: 'SB-101',
        seatLabel: 'Quiet Window Desk W1',
        plugInfo: '2x 16A AC + USB-C',
        wifiInfo: '300 Mbps Fiber',
        customerEmail: 'customer@demo.cafe',
        customerName: 'Ananya Verma (Guest)',
        date: '2027-01-18',
        slot: '09:00 AM – 12:00 PM',
        guests: 1,
        status: 'Confirmed',
      },
    ],
    cakePreorders: [],
    eventBookings: [],
    offers: [
      { code: 'CAFE10', title: '10% Off Any Order', discountType: 'percent', value: 10, minSubtotal: 150, active: true },
      { code: 'BREW50', title: 'Flat ₹50 Off Orders ₹300+', discountType: 'flat', value: 50, minSubtotal: 300, active: true },
    ],
    accounts,
    reviews: [
      { id: 'REV-1', author: 'Siddharth M.', rating: 5, comment: 'Consistently dialled-in espresso and warm service.' },
      { id: 'REV-2', author: 'Priya R.', rating: 5, comment: 'Clear allergen tags and great seasonal bakery items.' },
    ],
  };
}

export function loadCafeSharedSync(cfg: CafeTemplateConfig): CafeSharedState | null {
  try {
    const raw = localStorage.getItem(getCafeSharedKey(cfg.id));
    return raw ? (JSON.parse(raw) as CafeSharedState) : null;
  } catch {
    return null;
  }
}

export function saveCafeShared(templateId: string, state: CafeSharedState): void {
  try {
    localStorage.setItem(getCafeSharedKey(templateId), JSON.stringify(state));
  } catch {}
}
