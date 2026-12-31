import { CateringDatabase, CateringEventRecord, CateringQuoteCalc, CateringRole, CateringStatus } from './cateringTypes';

export function calculateCateringServerBill(params: {
  guests: number;
  ratePerGuest: number;
  counterFee: number;
  staffFee: number;
  discountPct: number;
  transportFee: number;
}): { ok: true; calc: CateringQuoteCalc } | { ok: false; error: string } {
  const guests = Math.floor(params.guests);
  if (!Number.isFinite(guests) || guests <= 0) {
    return { ok: false, error: 'Guest count must be greater than zero.' };
  }
  const rate = Math.max(100, params.ratePerGuest);
  const plateTotal = guests * rate;
  const counterFee = Math.max(0, params.counterFee);
  const staffFee = Math.max(0, params.staffFee);
  const grossSubtotal = plateTotal + counterFee + staffFee;
  const discountAmt = Math.round((grossSubtotal * Math.max(0, params.discountPct)) / 100);
  const discountedSubtotal = grossSubtotal - discountAmt;
  const taxAmt = Math.round(discountedSubtotal * 0.05);
  const transportFee = Math.max(0, params.transportFee);
  const grandTotal = discountedSubtotal + taxAmt + transportFee;
  const advance30 = Math.round(grandTotal * 0.30);
  const balance70 = grandTotal - advance30;

  return {
    ok: true,
    calc: {
      guests,
      ratePerGuest: rate,
      plateTotal,
      counterFee,
      staffFee,
      grossSubtotal,
      discountAmt,
      discountedSubtotal,
      taxAmt,
      transportFee,
      grandTotal,
      advance30,
      balance70,
    },
  };
}

export function validateEventDateCapacity(db: CateringDatabase, eventDate: string, todayIso: string): { ok: true } | { ok: false; error: string } {
  if (!eventDate || eventDate < todayIso) {
    return { ok: false, error: 'Past event dates are not allowed. Choose today or a future date.' };
  }
  if (db.unavailableDates.includes(eventDate)) {
    return { ok: false, error: `Date ${eventDate} is marked unavailable by the catering team.` };
  }
  const bookedCount = db.events.filter(
    (e) => e.eventDate === eventDate && (e.status === 'Confirmed' || e.status === 'Preparing' || e.status === 'Delivered'),
  ).length;
  if (bookedCount >= db.dailyMaxEvents) {
    return { ok: false, error: `Date ${eventDate} is overbooked (${bookedCount}/${db.dailyMaxEvents} events reached).` };
  }
  return { ok: true };
}

export function canAcceptQuotation(ev: CateringEventRecord, todayIso: string): { ok: true } | { ok: false; error: string } {
  if (ev.status !== 'Quoted' && ev.status !== 'Enquiry') {
    return { ok: false, error: `Event ${ev.id} is already ${ev.status}.` };
  }
  if (ev.validUntil < todayIso) {
    return { ok: false, error: `Quotation ${ev.id} expired on ${ev.validUntil}. Request a fresh quotation.` };
  }
  return { ok: true };
}

export function transitionCateringStatus(
  current: CateringStatus,
  next: CateringStatus,
  role: CateringRole,
): { ok: true; next: CateringStatus } | { ok: false; error: string } {
  if (next === 'Lost/Cancelled') {
    if (role === 'admin' || (role === 'customer' && (current === 'Enquiry' || current === 'Quoted'))) {
      return { ok: true, next };
    }
    return { ok: false, error: 'Only Admin can cancel confirmed events, or Customer before confirmation.' };
  }
  if (role === 'admin') return { ok: true, next };
  if (role === 'kitchen' && ((current === 'Confirmed' && next === 'Preparing') || (current === 'Preparing' && next === 'Delivered'))) {
    return { ok: true, next };
  }
  if (role === 'service' && current === 'Delivered' && next === 'Completed') {
    return { ok: true, next };
  }
  return { ok: false, error: `Role "${role}" cannot move ${current} to ${next}.` };
}

export function getCateringEventsForRole(db: CateringDatabase, role: CateringRole, email: string): CateringEventRecord[] {
  if (role === 'admin') return db.events;
  if (role === 'customer') return db.events.filter((e) => e.customerEmail.toLowerCase() === email.toLowerCase());
  if (role === 'kitchen') return db.events.filter((e) => ['Confirmed', 'Preparing', 'Delivered'].includes(e.status));
  return db.events.filter((e) => ['Confirmed', 'Preparing', 'Delivered', 'Completed'].includes(e.status));
}
