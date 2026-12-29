import { hashFdPassword } from './fdAuthService';
import { FD_RESTAURANTS } from './fdData';
import { FdDatabase } from './fdTypes';

export const FD_DB_KEY = 'th_fd_db_zestdash_v1';

export const DEMO_FD_ACCOUNTS = [
  { role: 'customer' as const, label: 'Customer', email: 'customer@demo.zest', password: 'CustZest!1', name: 'Aarav Mehta' },
  { role: 'restaurant' as const, label: 'Restaurant (Saffron & Flame)', email: 'partner@demo.zest', password: 'RestZest!1', name: 'Chef Vikram (Saffron & Flame)', restaurantId: 'r1' },
  { role: 'partner' as const, label: 'Delivery Partner', email: 'rider@demo.zest', password: 'RiderZest!1', name: 'Karthik S. (Rider)' },
  { role: 'admin' as const, label: 'Platform Admin', email: 'admin@demo.zest', password: 'AdminZest!1', name: 'Nandini Rao (Admin)' },
];

export async function createInitialFdDatabase(): Promise<FdDatabase> {
  const accounts = await Promise.all(
    DEMO_FD_ACCOUNTS.map(async (d, idx) => {
      const salt = `fd_demo_${idx + 1}`;
      const passwordHash = await hashFdPassword(d.password, salt);
      return {
        id: `FD-A-${idx + 1}`,
        name: d.name,
        email: d.email,
        role: d.role,
        restaurantId: d.restaurantId,
        salt,
        passwordHash,
        active: true,
        addresses: idx === 0 ? ['18 Church Street, Apt 4B, Bengaluru', '904 Tech Park Tower B, Whitefield'] : [],
        favourites: idx === 0 ? ['r1', 'r2'] : [],
      };
    }),
  );

  return {
    restaurants: FD_RESTAURANTS.map((r) => ({ ...r, dishes: r.dishes.map((d) => ({ ...d })) })),
    orders: [
      {
        id: 'ZD-1001',
        customerEmail: 'customer@demo.zest',
        customerName: 'Aarav Mehta',
        restaurantId: 'r1',
        restaurantName: 'Saffron & Flame',
        partnerEmail: 'rider@demo.zest',
        partnerName: 'Karthik S. (Rider)',
        address: '18 Church Street, Apt 4B, Bengaluru',
        instructions: 'Leave at reception desk',
        paymentMethod: 'UPI (Demo)',
        items: [{ dishId: 'r1-d1', name: 'Paneer Tikka Bowl', qty: 1, unitPrice: 180, addOns: [], lineTotal: 180 }],
        bill: { itemTotal: 180, discount: 0, discountedSubtotal: 180, tax: 9, deliveryFee: 40, platformFee: 5, total: 234 },
        status: 'Delivered',
        prepMins: 22,
        rating: 5,
        refundStatus: 'None',
        createdAt: '2026-12-28',
      },
    ],
    coupons: [
      { code: 'ZEST10', title: '10% Off Any Order (Sample)', discountType: 'percent', value: 10, minItemTotal: 150, active: true },
      { code: 'FEAST50', title: 'Flat ₹50 Off Orders ₹350+', discountType: 'flat', value: 50, minItemTotal: 350, active: true },
    ],
    accounts,
  };
}

export function loadFdDatabaseSync(): FdDatabase | null {
  try {
    const raw = localStorage.getItem(FD_DB_KEY);
    return raw ? (JSON.parse(raw) as FdDatabase) : null;
  } catch {
    return null;
  }
}

export function saveFdDatabase(db: FdDatabase): void {
  try {
    localStorage.setItem(FD_DB_KEY, JSON.stringify(db));
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel('zestdash_live_db');
      ch.postMessage({ type: 'DB_UPDATED', at: Date.now() });
      ch.close();
    }
  } catch {}
}
