import { BakeryAccount, BakeryPageId, BakeryRole, BakerySharedState } from './bakeryTypes';

export interface BakerySession {
  email: string;
  name: string;
  role: BakeryRole;
  issuedAt: string;
}

export async function hashBakeryPassword(password: string, salt: string): Promise<string> {
  const input = `${salt}:${password}`;
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i++) {
    const c = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193);
    h2 = Math.imul(h2 ^ (c + i), 0x85ebca6b);
  }
  return `${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
}

export function readBakerySession(templateId: string): BakerySession | null {
  try {
    const raw = localStorage.getItem(`th_bk_session_${templateId}`);
    if (!raw) return null;
    const p = JSON.parse(raw) as BakerySession;
    return p?.email && p?.role ? p : null;
  } catch {
    return null;
  }
}

export function writeBakerySession(templateId: string, session: BakerySession | null): void {
  try {
    if (!session) localStorage.removeItem(`th_bk_session_${templateId}`);
    else localStorage.setItem(`th_bk_session_${templateId}`, JSON.stringify(session));
  } catch {}
}

export function canAccessBakeryPanel(session: BakerySession | null, page: BakeryPageId): { ok: boolean; reason?: string } {
  if (page !== 'customer' && page !== 'staff' && page !== 'admin') return { ok: true };
  if (!session) return { ok: false, reason: 'Authentication required. Please sign in to open this panel.' };
  if (page === 'customer' && session.role !== 'customer' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Customer account required for Customer Panel.' };
  }
  if (page === 'staff' && session.role !== 'staff' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Staff account required for Baking Queue.' };
  }
  if (page === 'admin' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Admin role required for Bakery Admin Panel.' };
  }
  return { ok: true };
}

export function assertBakeryRole(session: BakerySession | null, allowed: BakeryRole[], action: string): void {
  if (!session || !allowed.includes(session.role)) {
    throw new Error(`403 Forbidden: Role "${session?.role ?? 'guest'}" cannot perform "${action}".`);
  }
}

export async function authenticateBakeryUser(
  state: BakerySharedState,
  email: string,
  password: string,
): Promise<{ ok: true; session: BakerySession } | { ok: false; error: string }> {
  const norm = email.trim().toLowerCase();
  if (!norm || !password) return { ok: false, error: 'Email and password are required.' };
  const acc = state.accounts.find((a) => a.email.toLowerCase() === norm);
  if (!acc) return { ok: false, error: 'No account found for that email.' };
  if (!acc.active) return { ok: false, error: 'Account disabled by Admin.' };
  const h = await hashBakeryPassword(password, acc.salt);
  if (h !== acc.passwordHash) return { ok: false, error: 'Incorrect password.' };
  return { ok: true, session: { email: acc.email, name: acc.name, role: acc.role, issuedAt: new Date().toISOString() } };
}

export async function registerBakeryCustomer(
  state: BakerySharedState,
  name: string,
  email: string,
  password: string,
): Promise<{ ok: true; account: BakeryAccount; session: BakerySession } | { ok: false; error: string }> {
  const cleanName = name.trim();
  const norm = email.trim().toLowerCase();
  if (cleanName.length < 2) return { ok: false, error: 'Enter full name (min 2 chars).' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(norm)) return { ok: false, error: 'Enter valid email.' };
  if (password.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' };
  if (state.accounts.some((a) => a.email.toLowerCase() === norm)) {
    return { ok: false, error: 'Account already exists. Please sign in.' };
  }
  const salt = `bk_user_${Date.now()}`;
  const passwordHash = await hashBakeryPassword(password, salt);
  const account: BakeryAccount = {
    id: `BK-U-${Date.now().toString().slice(-4)}`,
    name: cleanName,
    email: norm,
    role: 'customer',
    salt,
    passwordHash,
    active: true,
    savedDates: [],
  };
  return { ok: true, account, session: { email: norm, name: cleanName, role: 'customer', issuedAt: new Date().toISOString() } };
}
