import { FdAccount, FdDatabase, FdPageId, FdRole } from './fdTypes';

export interface FdSession {
  email: string;
  name: string;
  role: FdRole;
  restaurantId?: string;
  issuedAt: string;
}

export async function hashFdPassword(password: string, salt: string): Promise<string> {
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

export function readFdSession(): FdSession | null {
  try {
    const raw = localStorage.getItem('th_fd_session_zestdash');
    if (!raw) return null;
    const p = JSON.parse(raw) as FdSession;
    return p?.email && p?.role ? p : null;
  } catch {
    return null;
  }
}

export function writeFdSession(session: FdSession | null): void {
  try {
    if (!session) localStorage.removeItem('th_fd_session_zestdash');
    else localStorage.setItem('th_fd_session_zestdash', JSON.stringify(session));
  } catch {}
}

export function canAccessFdPage(session: FdSession | null, page: FdPageId): { ok: boolean; reason?: string } {
  if (page !== 'partner-rest' && page !== 'partner-delivery' && page !== 'admin') return { ok: true };
  if (!session) return { ok: false, reason: 'Please sign in to access this workspace.' };
  if (page === 'partner-rest' && session.role !== 'restaurant' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Restaurant Partner role required.' };
  }
  if (page === 'partner-delivery' && session.role !== 'partner' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Delivery Partner role required.' };
  }
  if (page === 'admin' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Admin role required.' };
  }
  return { ok: true };
}

export function assertFdRole(session: FdSession | null, allowed: FdRole[], action: string): void {
  if (!session || !allowed.includes(session.role)) {
    throw new Error(`403 Forbidden: Role "${session?.role ?? 'guest'}" cannot perform "${action}".`);
  }
}

export async function authenticateFdUser(
  db: FdDatabase,
  email: string,
  password: string,
): Promise<{ ok: true; session: FdSession } | { ok: false; error: string }> {
  const norm = email.trim().toLowerCase();
  const acc = db.accounts.find((a) => a.email.toLowerCase() === norm);
  if (!acc) return { ok: false, error: 'Account not found.' };
  if (!acc.active) return { ok: false, error: 'Account suspended by Admin.' };
  const hash = await hashFdPassword(password, acc.salt);
  if (hash !== acc.passwordHash) return { ok: false, error: 'Incorrect password.' };
  return {
    ok: true,
    session: {
      email: acc.email,
      name: acc.name,
      role: acc.role,
      restaurantId: acc.restaurantId,
      issuedAt: new Date().toISOString(),
    },
  };
}

export async function registerFdCustomer(
  db: FdDatabase,
  name: string,
  email: string,
  password: string,
): Promise<{ ok: true; account: FdAccount; session: FdSession } | { ok: false; error: string }> {
  const cleanName = name.trim();
  const norm = email.trim().toLowerCase();
  if (cleanName.length < 2) return { ok: false, error: 'Enter full name (min 2 chars).' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(norm)) return { ok: false, error: 'Enter valid email.' };
  if (password.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' };
  if (db.accounts.some((a) => a.email.toLowerCase() === norm)) {
    return { ok: false, error: 'Email already exists. Please sign in.' };
  }
  const salt = `fd_user_${Date.now()}`;
  const passwordHash = await hashFdPassword(password, salt);
  const account: FdAccount = {
    id: `FD-U-${Date.now().toString().slice(-4)}`,
    name: cleanName,
    email: norm,
    role: 'customer',
    salt,
    passwordHash,
    active: true,
    addresses: ['42 Residency Road, Indiranagar, Bengaluru'],
    favourites: [],
  };
  return {
    ok: true,
    account,
    session: { email: norm, name: cleanName, role: 'customer', issuedAt: new Date().toISOString() },
  };
}
