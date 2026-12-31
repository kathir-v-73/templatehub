import { hashBakeryPassword } from './bakeryAuthService';
import { BakerySharedState, BakeryTemplateConfig } from './bakeryTypes';

export const DEMO_BAKERY_ACCOUNTS = [
  { role: 'customer' as const, label: 'Bakery Customer', email: 'customer@demo.bakery', password: 'CustBakery!1', name: 'Riya Menon (Customer)' },
  { role: 'staff' as const, label: 'Pastry Staff', email: 'staff@demo.bakery', password: 'StaffBakery!1', name: 'Arjun Kapoor (Head Baker)' },
  { role: 'admin' as const, label: 'Bakery Admin', email: 'admin@demo.bakery', password: 'AdminBakery!1', name: 'Tara Singhania (Owner)' },
];

export function getBakerySharedKey(templateId: string): string {
  return `th_bk_shared_${templateId}`;
}

export async function createInitialBakeryState(cfg: BakeryTemplateConfig): Promise<BakerySharedState> {
  const accounts = await Promise.all(
    DEMO_BAKERY_ACCOUNTS.map(async (d, idx) => {
      const salt = `bk_demo_${idx + 1}`;
      const passwordHash = await hashBakeryPassword(d.password, salt);
      return {
        id: `BK-A-${idx + 1}`,
        name: d.name,
        email: d.email,
        role: d.role,
        salt,
        passwordHash,
        active: true,
        savedDates: idx === 0 ? ['2027-02-14 (Anniversary Cake)'] : [],
      };
    }),
  );

  const p0 = cfg.products[0];

  return {
    products: cfg.products.map((p) => ({ ...p })),
    orders: [
      {
        id: 'BKO-401',
        customerEmail: 'customer@demo.bakery',
        customerName: 'Riya Menon (Customer)',
        mode: 'Delivery',
        scheduledDate: '2027-01-25',
        scheduledSlot: '11:00 AM – 01:00 PM',
        items: [{ name: p0.name, weight: '1kg', eggless: true, qty: 1, lineTotal: p0.basePrice }],
        subtotal: p0.basePrice,
        discount: 0,
        total: p0.basePrice,
        status: 'Baking',
        createdAt: '2026-12-29',
      },
    ],
    customRequests: [
      {
        id: 'REQ-101',
        customerEmail: 'customer@demo.bakery',
        customerName: 'Riya Menon (Customer)',
        summary: '2-Tier Belgian Cocoa Cake (Eggless) · "Happy 25th"',
        pickupDate: '2027-02-14',
        estimatedPrice: 2850,
        status: 'Pending Review',
      },
    ],
    bulkQuotes: [
      {
        id: 'BQ-101',
        customerEmail: 'customer@demo.bakery',
        customerName: 'Riya Menon (Customer)',
        packageName: 'Corporate Hamper Box',
        quantity: 25,
        quotedTotal: 16250,
        receivedAmount: 0,
        status: 'Quotation (₹0 Received)',
        createdAt: '2026-12-29',
      },
    ],
    batchAlerts: [],
    deliverySlots: ['09:00 AM – 11:00 AM', '11:00 AM – 01:00 PM', '03:00 PM – 05:00 PM', '06:00 PM – 08:00 PM'],
    offers: [
      { code: 'SWEET10', title: '10% Off Bakery Orders', discountType: 'percent', value: 10, minSubtotal: 300, active: true },
      { code: 'CAKE100', title: 'Flat ₹100 Off Orders ₹900+', discountType: 'flat', value: 100, minSubtotal: 900, active: true },
    ],
    accounts,
    reviews: [
      { id: 'BREV-1', author: 'Kavya S.', rating: 5, comment: 'Moist sponge, clear allergen labels, and punctual delivery.' },
      { id: 'BREV-2', author: 'Nikhil D.', rating: 5, comment: 'Best crust and sourdough crumb in the city.' },
    ],
  };
}

export function loadBakerySharedSync(cfg: BakeryTemplateConfig): BakerySharedState | null {
  try {
    const raw = localStorage.getItem(getBakerySharedKey(cfg.id));
    return raw ? (JSON.parse(raw) as BakerySharedState) : null;
  } catch {
    return null;
  }
}

export function saveBakeryShared(templateId: string, state: BakerySharedState): void {
  try {
    localStorage.setItem(getBakerySharedKey(templateId), JSON.stringify(state));
  } catch {}
}
