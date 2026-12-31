import { FdBillBreakdown, FdCartLine, FdDatabase, FdOrder, FdOrderStatus, FdRole } from './fdTypes';

const round2 = (n: number): number => Math.round(n * 100) / 100;

export function calculateServerBill(
  db: FdDatabase,
  restaurantId: string,
  lines: FdCartLine[],
  couponCode?: string,
): { ok: true; bill: FdBillBreakdown; resolvedItems: FdOrder['items']; appliedCode?: string } | { ok: false; error: string } {
  const rest = db.restaurants.find((r) => r.id === restaurantId);
  if (!rest) return { ok: false, error: 'Restaurant not found.' };
  if (!rest.open) return { ok: false, error: `${rest.name} is currently closed.` };
  if (lines.length === 0) return { ok: false, error: 'Cart is empty.' };

  let itemTotal = 0;
  const resolvedItems: FdOrder['items'] = [];

  for (const line of lines) {
    if (line.restaurantId !== restaurantId) {
      return { ok: false, error: 'Cart can only contain items from one restaurant at a time.' };
    }
    const dish = rest.dishes.find((d) => d.id === line.dishId);
    if (!dish) return { ok: false, error: 'Dish not found in restaurant menu.' };
    if (dish.soldOut) return { ok: false, error: `${dish.name} is currently Sold Out.` };
    const qty = Math.max(1, Math.min(20, Math.floor(line.qty)));
    const pickedAddOns = dish.addOns.filter((a) => line.addOnIds.includes(a.id));
    const unitPrice = round2(dish.price + pickedAddOns.reduce((s, a) => s + a.price, 0));
    const lineTotal = round2(unitPrice * qty);
    itemTotal = round2(itemTotal + lineTotal);
    resolvedItems.push({
      dishId: dish.id,
      name: dish.name,
      qty,
      unitPrice,
      addOns: pickedAddOns.map((a) => a.name),
      lineTotal,
    });
  }

  let discount = 0;
  let appliedCode: string | undefined;
  if (couponCode && couponCode.trim()) {
    const code = couponCode.trim().toUpperCase();
    const c = db.coupons.find((cp) => cp.active && cp.code === code);
    if (!c) return { ok: false, error: `Coupon "${code}" is invalid or inactive.` };
    if (itemTotal < c.minItemTotal) {
      return { ok: false, error: `Minimum item total of ₹${c.minItemTotal} required for ${code}.` };
    }
    discount = c.discountType === 'percent' ? round2((itemTotal * c.value) / 100) : round2(Math.min(itemTotal, c.value));
    appliedCode = c.code;
  }

  const discountedSubtotal = round2(Math.max(0, itemTotal - discount));
  const tax = round2(discountedSubtotal * 0.05);
  const deliveryFee = 40;
  const platformFee = 5;
  const total = round2(discountedSubtotal + tax + deliveryFee + platformFee);

  return {
    ok: true,
    bill: { itemTotal, discount, discountedSubtotal, tax, deliveryFee, platformFee, total },
    resolvedItems,
    appliedCode,
  };
}

export function transitionOrderStatus(
  order: FdOrder,
  nextStatus: FdOrderStatus,
  actorRole: FdRole,
  actorEmail: string,
): { ok: true; next: FdOrderStatus } | { ok: false; error: string } {
  if (nextStatus === 'Cancelled') {
    if (actorRole === 'customer') {
      if (order.customerEmail !== actorEmail) return { ok: false, error: '403 Forbidden: Cannot cancel another user order.' };
      if (order.status !== 'Placed') return { ok: false, error: 'Cancellation is only allowed before the restaurant accepts the order.' };
      return { ok: true, next: 'Cancelled' };
    }
    if (actorRole === 'restaurant' && order.status === 'Placed') {
      return { ok: true, next: 'Cancelled' };
    }
    if (actorRole === 'admin') return { ok: true, next: 'Cancelled' };
    return { ok: false, error: 'Cannot cancel order in current state.' };
  }

  if (actorRole === 'restaurant' || actorRole === 'admin') {
    if (order.status === 'Placed' && nextStatus === 'Accepted') return { ok: true, next: 'Accepted' };
    if (order.status === 'Accepted' && nextStatus === 'Preparing') return { ok: true, next: 'Preparing' };
    if (order.status === 'Preparing' && nextStatus === 'Ready') return { ok: true, next: 'Ready' };
  }

  if (actorRole === 'partner' || actorRole === 'admin') {
    if (order.status === 'Ready' && nextStatus === 'Picked up') return { ok: true, next: 'Picked up' };
    if (order.status === 'Picked up' && nextStatus === 'Delivered') return { ok: true, next: 'Delivered' };
  }

  return { ok: false, error: `Invalid transition from ${order.status} to ${nextStatus} for role ${actorRole}.` };
}

export function getVisibleOrdersForRole(db: FdDatabase, role: FdRole, email: string, restaurantId?: string): FdOrder[] {
  if (role === 'admin') return db.orders;
  if (role === 'customer') return db.orders.filter((o) => o.customerEmail.toLowerCase() === email.toLowerCase());
  if (role === 'restaurant') return db.orders.filter((o) => !restaurantId || o.restaurantId === restaurantId);
  // Delivery partner sees Ready jobs (unassigned) + their own Picked up / Delivered jobs
  return db.orders.filter((o) => o.status === 'Ready' || o.partnerEmail?.toLowerCase() === email.toLowerCase());
}
