import { ReAccount, RePageId, ReRole, ReSharedState } from './reTypes';

export interface ReSession {
  email: string;
  name: string;
  role: ReRole;
  issuedAt: string;
}

export async function hashRePassword(password: string, salt: string): Promise<string> {
  const input = `${salt}:${password}`;
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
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

export function getReSessionKey(templateId: string): string {
  return `th_re_session_${templateId}`;
}

export function readReSession(templateId: string): ReSession | null {
  try {
    const raw = localStorage.getItem(getReSessionKey(templateId));
    if (!raw) return null;
    const p = JSON.parse(raw) as ReSession;
    return p?.email && p?.role ? p : null;
  } catch {
    return null;
  }
}

export function writeReSession(templateId: string, session: ReSession | null): void {
  try {
    if (!session) localStorage.removeItem(getReSessionKey(templateId));
    else localStorage.setItem(getReSessionKey(templateId), JSON.stringify(session));
  } catch {}
}

export function canAccessRePanel(session: ReSession | null, page: RePageId): { ok: boolean; reason?: string } {
  if (page !== 'user' && page !== 'agent' && page !== 'admin') return { ok: true };
  if (!session) return { ok: false, reason: 'Authentication required. Please sign in to view your panel.' };
  if (page === 'user' && session.role !== 'customer' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Customer account required for User Panel.' };
  }
  if (page === 'agent' && session.role !== 'agent' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Agent or Admin role required for Agent Panel.' };
  }
  if (page === 'admin' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Admin role required to approve listings, manage roles, and view reports.' };
  }
  return { ok: true };
}

export function assertReRole(session: ReSession | null, allowed: ReRole[], action: string): void {
  if (!session || !allowed.includes(session.role)) {
    throw new Error(`403 Forbidden: Role "${session?.role ?? 'guest'}" cannot perform "${action}".`);
  }
}

export async function authenticateReUser(
  state: ReSharedState,
  email: string,
  password: string,
): Promise<{ ok: true; session: ReSession } | { ok: false; error: string }> {
  const norm = email.trim().toLowerCase();
  if (!norm || !password) return { ok: false, error: 'Email and password are required.' };
  const acc = state.accounts.find((a) => a.email.toLowerCase() === norm);
  if (!acc) return { ok: false, error: 'No account found for that email address.' };
  if (!acc.active) return { ok: false, error: 'This account has been deactivated by an administrator.' };
  const h = await hashRePassword(password, acc.salt);
  if (h !== acc.passwordHash) return { ok: false, error: 'Incorrect password. Please try again.' };
  return {
    ok: true,
    session: { email: acc.email, name: acc.name, role: acc.role, issuedAt: new Date().toISOString() },
  };
}

export async function registerReCustomer(
  state: ReSharedState,
  name: string,
  email: string,
  password: string,
): Promise<{ ok: true; account: ReAccount; session: ReSession } | { ok: false; error: string }> {
  const cleanName = name.trim();
  const norm = email.trim().toLowerCase();
  if (cleanName.length < 2) return { ok: false, error: 'Enter full name (min 2 chars).' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(norm)) return { ok: false, error: 'Enter a valid email address.' };
  if (password.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' };
  if (state.accounts.some((a) => a.email.toLowerCase() === norm)) {
    return { ok: false, error: 'An account with this email already exists.' };
  }
  const salt = `re_s_${Math.random().toString(36).slice(2, 10)}`;
  const passwordHash = await hashRePassword(password, salt);
  const account: ReAccount = {
    id: `REA-${Date.now()}`,
    name: cleanName,
    email: norm,
    role: 'customer',
    salt,
    passwordHash,
    active: true,
  };
  return {
    ok: true,
    account,
    session: { email: account.email, name: account.name, role: 'customer', issuedAt: new Date().toISOString() },
  };
}
