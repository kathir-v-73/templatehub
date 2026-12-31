import { BldAccount, BldPageId, BldRole, BldSharedState } from './bldTypes';

export interface BldSession {
  email: string;
  name: string;
  role: BldRole;
  issuedAt: string;
}

export async function hashBldPassword(password: string, salt: string): Promise<string> {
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

export function getBldSessionKey(templateId: string): string {
  return `th_bld_session_${templateId}`;
}

export function readBldSession(templateId: string): BldSession | null {
  try {
    const raw = localStorage.getItem(getBldSessionKey(templateId));
    if (!raw) return null;
    const p = JSON.parse(raw) as BldSession;
    return p?.email && p?.role ? p : null;
  } catch {
    return null;
  }
}

export function writeBldSession(templateId: string, session: BldSession | null): void {
  try {
    if (!session) localStorage.removeItem(getBldSessionKey(templateId));
    else localStorage.setItem(getBldSessionKey(templateId), JSON.stringify(session));
  } catch {}
}

export function canAccessBldPanel(session: BldSession | null, page: BldPageId): { ok: boolean; reason?: string } {
  if (page !== 'customer' && page !== 'staff' && page !== 'admin') return { ok: true };
  if (!session) return { ok: false, reason: 'Authentication required. Please sign in to access your panel.' };
  if (page === 'customer' && session.role !== 'customer' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Buyer/Customer account required for Customer Panel.' };
  }
  if (page === 'staff' && session.role !== 'staff' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Staff or Admin role required for Site Staff Panel.' };
  }
  if (page === 'admin' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Admin role required to manage projects, unit inventory, staff, and reports.' };
  }
  return { ok: true };
}

export function assertBldRole(session: BldSession | null, allowed: BldRole[], action: string): void {
  if (!session || !allowed.includes(session.role)) {
    throw new Error(`403 Forbidden: Role "${session?.role ?? 'guest'}" cannot perform "${action}".`);
  }
}

export async function authenticateBldUser(
  state: BldSharedState,
  email: string,
  password: string,
): Promise<{ ok: true; session: BldSession } | { ok: false; error: string }> {
  const norm = email.trim().toLowerCase();
  if (!norm || !password) return { ok: false, error: 'Email and password are required.' };
  const acc = state.accounts.find((a) => a.email.toLowerCase() === norm);
  if (!acc) return { ok: false, error: 'No account found for that email address.' };
  if (!acc.active) return { ok: false, error: 'Account deactivated by Admin.' };
  const h = await hashBldPassword(password, acc.salt);
  if (h !== acc.passwordHash) return { ok: false, error: 'Incorrect password. Please try again.' };
  return { ok: true, session: { email: acc.email, name: acc.name, role: acc.role, issuedAt: new Date().toISOString() } };
}

export async function registerBldCustomer(
  state: BldSharedState,
  name: string,
  email: string,
  password: string,
): Promise<{ ok: true; account: BldAccount; session: BldSession } | { ok: false; error: string }> {
  const cleanName = name.trim();
  const norm = email.trim().toLowerCase();
  if (cleanName.length < 2) return { ok: false, error: 'Enter full name (min 2 chars).' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(norm)) return { ok: false, error: 'Enter valid email address.' };
  if (password.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' };
  if (state.accounts.some((a) => a.email.toLowerCase() === norm)) {
    return { ok: false, error: 'Account already exists. Please sign in.' };
  }
  const salt = `bld_s_${Math.random().toString(36).slice(2, 10)}`;
  const passwordHash = await hashBldPassword(password, salt);
  const account: BldAccount = { id: `BLD-U-${Date.now()}`, name: cleanName, email: norm, role: 'customer', salt, passwordHash, active: true };
  return { ok: true, account, session: { email: account.email, name: account.name, role: 'customer', issuedAt: new Date().toISOString() } };
}
