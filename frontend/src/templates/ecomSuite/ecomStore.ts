import { hashPasswordSalted } from './ecomAuthService';
import { EcomSharedState, EcomTemplateConfig } from './ecomTypes';

export const DEMO_ACCOUNTS_INFO = [
  { role: 'customer' as const, label: 'Customer (User)', email: 'user@demo.store', password: 'UserDemo!1', name: 'Aarav Sharma (Demo User)' },
  { role: 'staff' as const, label: 'Store Staff', email: 'staff@demo.store', password: 'StaffDemo!1', name: 'Meera Nair (Demo Staff)' },
  { role: 'admin' as const, label: 'Store Admin', email: 'admin@demo.store', password: 'AdminDemo!1', name: 'Vikram Rao (Demo Admin)' },
];

export function getSharedStoreKey(templateId: string): string {
  return `th_ecom_shared_${templateId}`;
}

export async function createInitialSharedState(cfg: EcomTemplateConfig): Promise<EcomSharedState> {
  const accounts = await Promise.all(
    DEMO_ACCOUNTS_INFO.map(async (d, idx) => {
      const salt = `demo_salt_${idx + 1}`;
      const passwordHash = await hashPasswordSalted(d.password, salt);
      return {
        id: `ACC-${idx + 101}`,
        name: d.name,
        email: d.email,
        role: d.role,
        salt,
        passwordHash,
        active: true,
        addresses: d.role === 'customer' ? ['18 Residency Road, Apt 302, Bengaluru 560025'] : undefined,
      };
    }),
  );

  const p0 = cfg.products[0];
  const p1 = cfg.products[1] || cfg.products[0];

  return {
    products: cfg.products.map((p) => ({ ...p })),
    orders: [
      {
        id: 'ORD-2026-101',
        customerEmail: 'user@demo.store',
        customerName: 'Aarav Sharma (Demo User)',
        isGuest: false,
        items: [{ productId: p0.id, title: p0.title, variant: p0.variants[0], qty: 1, price: p0.price }],
        subtotal: p0.price,
        discount: 0,
        total: p0.price,
        status: 'Delivered',
        createdAt: '2026-12-20',
        shippingAddress: '18 Residency Road, Apt 302, Bengaluru 560025',
        assignedStaffEmail: 'staff@demo.store',
      },
      {
        id: 'ORD-2026-102',
        customerEmail: 'user@demo.store',
        customerName: 'Aarav Sharma (Demo User)',
        isGuest: false,
        items: [{ productId: p1.id, title: p1.title, variant: p1.variants[0], qty: 1, price: p1.price }],
        subtotal: p1.price,
        discount: 0,
        total: p1.price,
        status: 'Packed',
        createdAt: '2026-12-27',
        shippingAddress: '18 Residency Road, Apt 302, Bengaluru 560025',
        assignedStaffEmail: 'staff@demo.store',
      },
    ],
    returns: [
      {
        id: 'RET-901',
        orderId: 'ORD-2026-101',
        customerEmail: 'user@demo.store',
        reason: 'Size/variant exchange check (Sample)',
        status: 'Requested',
        createdAt: '2026-12-26',
      },
    ],
    queries: [
      {
        id: 'QRY-401',
        customerEmail: 'user@demo.store',
        subject: 'Express dispatch timing (Sample)',
        message: 'Can ORD-2026-102 arrive before weekend?',
        status: 'Open',
        createdAt: '2026-12-27',
      },
    ],
    coupons: [
      { code: 'SAVE10', pct: 10, active: true },
      { code: 'WELCOME15', pct: 15, active: true },
    ],
    accounts,
    storeSettings: {
      storeName: cfg.brandName,
      freeShippingAbove: 1999,
      taxPct: 12,
      maintenanceBanner: 'Demo Storefront · All payments, orders & auth roles are simulated locally.',
    },
  };
}

export function loadSharedStateSync(cfg: EcomTemplateConfig): EcomSharedState | null {
  try {
    const raw = localStorage.getItem(getSharedStoreKey(cfg.id));
    if (!raw) return null;
    return JSON.parse(raw) as EcomSharedState;
  } catch {
    return null;
  }
}

export function saveSharedState(templateId: string, state: EcomSharedState): void {
  try {
    localStorage.setItem(getSharedStoreKey(templateId), JSON.stringify(state));
  } catch {}
}
