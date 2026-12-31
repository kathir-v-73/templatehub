import { hashFdPassword } from './fdAuthService';
import { FD5_CONFIGS, FD_RESTAURANTS } from './fdData';
import { FdDatabase, FdVariantConfig } from './fdTypes';

export const FD_DB_KEY = 'th_fd_db_zestdash_v1';

export function getFdDbKey(templateId: string): string {
  return `th_fd_db_${templateId}_v2`;
}

export const DEMO_FD_ACCOUNTS = [
  { role: 'customer' as const, label: 'Customer', email: 'customer@demo.zest', password: 'CustZest!1', name: 'Aarav Mehta' },
  { role: 'restaurant' as const, label: 'Restaurant Partner', email: 'partner@demo.zest', password: 'RestZest!1', name: 'Chef Vikram (Partner)' },
  { role: 'partner' as const, label: 'Delivery Partner', email: 'rider@demo.zest', password: 'RiderZest!1', name: 'Karthik S. (Rider)' },
  { role: 'admin' as const, label: 'Platform Admin', email: 'admin@demo.zest', password: 'AdminZest!1', name: 'Nandini Rao (Admin)' },
];

export async function createInitialFdDatabase(cfg?: FdVariantConfig): Promise<FdDatabase> {
  const activeCfg = cfg || FD5_CONFIGS['food-delivery-corporate'];
  const firstRest = activeCfg.restaurants[0] || FD_RESTAURANTS[0];
  const firstDish = firstRest.dishes[0];

  const accounts = await Promise.all(
    DEMO_FD_ACCOUNTS.map(async (d, idx) => {
      const salt = `fd_demo_${idx + 1}`;
      const passwordHash = await hashFdPassword(d.password, salt);
      return {
        id: `FD-A-${idx + 1}`,
        name: d.role === 'restaurant' ? `Chef Lead (${firstRest.name})` : d.name,
        email: d.email,
        role: d.role,
        restaurantId: d.role === 'restaurant' ? firstRest.id : undefined,
        salt,
        passwordHash,
        active: true,
        addresses: idx === 0 ? ['18 Church Street, Apt 4B, Bengaluru', '904 Tech Park Tower B, Whitefield'] : [],
        favourites: idx === 0 ? [firstRest.id] : [],
      };
    }),
  );

  const itemTotal = firstDish.price;
  const tax = Math.round(itemTotal * 0.05 * 100) / 100;

  return {
    restaurants: activeCfg.restaurants.map((r) => ({ ...r, dishes: r.dishes.map((d) => ({ ...d })) })),
    orders: [
      {
        id: `${activeCfg.layoutId.slice(0, 2).toUpperCase()}-1001`,
        customerEmail: 'customer@demo.zest',
        customerName: 'Aarav Mehta',
        restaurantId: firstRest.id,
        restaurantName: firstRest.name,
        partnerEmail: 'rider@demo.zest',
        partnerName: 'Karthik S. (Rider)',
        address: '18 Church Street, Apt 4B, Bengaluru',
        instructions: 'Leave at reception desk',
        paymentMethod: 'UPI (Demo)',
        items: [{ dishId: firstDish.id, name: firstDish.name, qty: 1, unitPrice: itemTotal, addOns: [], lineTotal: itemTotal }],
        bill: { itemTotal, discount: 0, discountedSubtotal: itemTotal, tax, deliveryFee: 40, platformFee: 5, total: itemTotal + tax + 45 },
        status: 'Delivered',
        prepMins: firstRest.prepMins,
        rating: 5,
        refundStatus: 'None',
        createdAt: '2026-12-28',
      },
    ],
    coupons: activeCfg.coupons.map((c) => ({ ...c })),
    accounts,
  };
}

export function loadFdDatabaseSync(templateId = 'food-delivery-corporate'): FdDatabase | null {
  try {
    const raw = localStorage.getItem(getFdDbKey(templateId));
    return raw ? (JSON.parse(raw) as FdDatabase) : null;
  } catch {
    return null;
  }
}

export function saveFdDatabase(db: FdDatabase, templateId = 'food-delivery-corporate'): void {
  try {
    localStorage.setItem(getFdDbKey(templateId), JSON.stringify(db));
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel('zestdash_live_db');
      ch.postMessage({ type: 'DB_UPDATED', templateId, at: Date.now() });
      ch.close();
    }
  } catch {}
}
