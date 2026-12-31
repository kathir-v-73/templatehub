import { CommAccount, CommPageId, CommRole, CommSharedState } from './commTypes';

export interface CommSession {
  email: string;
  name: string;
  role: CommRole;
  issuedAt: string;
}

export async function hashCommPassword(password: string, salt: string): Promise<string> {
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

export function getCommSessionKey(templateId: string): string {
  return `th_comm_session_${templateId}`;
}

export function readCommSession(templateId: string): CommSession | null {
  try {
    const raw = localStorage.getItem(getCommSessionKey(templateId));
    if (!raw) return null;
    const p = JSON.parse(raw) as CommSession;
    return p?.email && p?.role ? p : null;
  } catch {
    return null;
  }
}

export function writeCommSession(templateId: string, session: CommSession | null): void {
  try {
    if (!session) localStorage.removeItem(getCommSessionKey(templateId));
    else localStorage.setItem(getCommSessionKey(templateId), JSON.stringify(session));
  } catch {}
}

export function canAccessCommPanel(session: CommSession | null, page: CommPageId): { ok: boolean; reason?: string } {
  if (page !== 'tenant' && page !== 'owner' && page !== 'agent' && page !== 'admin') return { ok: true };
  if (!session) return { ok: false, reason: 'Authentication required. Please sign in to access your panel.' };
  if (page === 'tenant' && session.role !== 'tenant' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Tenant account required for Tenant Panel.' };
  }
  if (page === 'owner' && session.role !== 'owner' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Owner account required for Owner Panel.' };
  }
  if (page === 'agent' && session.role !== 'agent' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Agent account required for Agent Panel.' };
  }
  if (page === 'admin' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Admin role required for Admin Panel.' };
  }
  return { ok: true };
}

export function assertCommRole(session: CommSession | null, allowed: CommRole[], action: string): void {
  if (!session || !allowed.includes(session.role)) {
    throw new Error(`403 Forbidden: Role "${session?.role ?? 'guest'}" cannot perform "${action}".`);
  }
}

export async function authenticateCommUser(
  state: CommSharedState,
  email: string,
  password: string,
): Promise<{ ok: true; session: CommSession } | { ok: false; error: string }> {
  const norm = email.trim().toLowerCase();
  if (!norm || !password) return { ok: false, error: 'Email and password are required.' };
  const acc = state.accounts.find((a) => a.email.toLowerCase() === norm);
  if (!acc) return { ok: false, error: 'No account found for that email.' };
  if (!acc.active) return { ok: false, error: 'Account deactivated by Admin.' };
  const h = await hashCommPassword(password, acc.salt);
  if (h !== acc.passwordHash) return { ok: false, error: 'Incorrect password. Please try again.' };
  return { ok: true, session: { email: acc.email, name: acc.name, role: acc.role, issuedAt: new Date().toISOString() } };
}

export async function registerCommTenant(
  state: CommSharedState,
  name: string,
  email: string,
  password: string,
): Promise<{ ok: true; account: CommAccount; session: CommSession } | { ok: false; error: string }> {
  const cleanName = name.trim();
  const norm = email.trim().toLowerCase();
  if (cleanName.length < 2) return { ok: false, error: 'Enter full name (min 2 chars).' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(norm)) return { ok: false, error: 'Enter valid email.' };
  if (password.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' };
  if (state.accounts.some((a) => a.email.toLowerCase() === norm)) {
    return { ok: false, error: 'Account already exists. Please sign in.' };
  }
  const salt = `comm_s_${Math.random().toString(36).slice(2, 10)}`;
  const passwordHash = await hashCommPassword(password, salt);
  const account: CommAccount = { id: `CM-U-${Date.now()}`, name: cleanName, email: norm, role: 'tenant', salt, passwordHash, active: true };
  return { ok: true, account, session: { email: account.email, name: account.name, role: 'tenant', issuedAt: new Date().toISOString() } };
}
