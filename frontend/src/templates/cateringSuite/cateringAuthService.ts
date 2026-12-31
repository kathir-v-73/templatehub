import { CateringAccount, CateringDatabase, CateringPageId, CateringRole } from './cateringTypes';

export interface CateringSession {
  email: string;
  name: string;
  role: CateringRole;
  issuedAt: string;
}

export async function hashCateringPassword(password: string, salt: string): Promise<string> {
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

export function readCateringSession(templateId: string): CateringSession | null {
  try {
    const raw = localStorage.getItem(`th_ct_session_${templateId}`);
    if (!raw) return null;
    const p = JSON.parse(raw) as CateringSession;
    return p?.email && p?.role ? p : null;
  } catch { return null; }
}

export function writeCateringSession(templateId: string, session: CateringSession | null): void {
  try {
    if (!session) localStorage.removeItem(`th_ct_session_${templateId}`);
    else localStorage.setItem(`th_ct_session_${templateId}`, JSON.stringify(session));
  } catch {}
}

export function canAccessCateringPanel(session: CateringSession | null, page: CateringPageId): { ok: boolean; reason?: string } {
  if (page !== 'customer' && page !== 'admin' && page !== 'kitchen' && page !== 'service') return { ok: true };
  if (!session) return { ok: false, reason: 'Please sign in to access this catering panel.' };
  if (page === 'customer' && session.role !== 'customer' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Customer account required.' };
  }
  if (page === 'kitchen' && session.role !== 'kitchen' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Kitchen Staff role required.' };
  }
  if (page === 'service' && session.role !== 'service' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Service Staff role required.' };
  }
  if (page === 'admin' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Admin role required.' };
  }
  return { ok: true };
}

export function assertCateringRole(session: CateringSession | null, allowed: CateringRole[], action: string): void {
  if (!session || !allowed.includes(session.role)) {
    throw new Error(`403 Forbidden: Role "${session?.role ?? 'guest'}" cannot perform "${action}".`);
  }
}

export async function authenticateCateringUser(
  db: CateringDatabase,
  email: string,
  password: string,
): Promise<{ ok: true; session: CateringSession } | { ok: false; error: string }> {
  const norm = email.trim().toLowerCase();
  const acc = db.accounts.find((a) => a.email.toLowerCase() === norm);
  if (!acc) return { ok: false, error: 'Account not found.' };
  if (!acc.active) return { ok: false, error: 'Account deactivated.' };
  const h = await hashCateringPassword(password, acc.salt);
  if (h !== acc.passwordHash) return { ok: false, error: 'Incorrect password.' };
  return { ok: true, session: { email: acc.email, name: acc.name, role: acc.role, issuedAt: new Date().toISOString() } };
}

export async function registerCateringCustomer(
  db: CateringDatabase,
  name: string,
  email: string,
  password: string,
): Promise<{ ok: true; account: CateringAccount; session: CateringSession } | { ok: false; error: string }> {
  const cleanName = name.trim();
  const norm = email.trim().toLowerCase();
  if (cleanName.length < 2) return { ok: false, error: 'Enter full name.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(norm)) return { ok: false, error: 'Enter valid email.' };
  if (password.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' };
  if (db.accounts.some((a) => a.email.toLowerCase() === norm)) return { ok: false, error: 'Email already exists.' };
  const salt = `ct_u_${Date.now()}`;
  const passwordHash = await hashCateringPassword(password, salt);
  const account: CateringAccount = { id: `CT-U-${Date.now().toString().slice(-4)}`, name: cleanName, email: norm, role: 'customer', salt, passwordHash, active: true };
  return { ok: true, account, session: { email: norm, name: cleanName, role: 'customer', issuedAt: new Date().toISOString() } };
}
