import { EcomAccountRecord, EcomPageId, EcomRole, EcomSharedState } from './ecomTypes';

export interface EcomSession {
  email: string;
  name: string;
  role: EcomRole;
  issuedAt: string;
}

/**
 * Deterministic salted SHA-256 hex digest using Web Crypto with a pure-JS fallback
 * for non-secure contexts. Note: Client-side demo auth simulates server-side RBAC.
 */
export async function hashPasswordSalted(password: string, salt: string): Promise<string> {
  const input = `${salt}:${password}`;
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const bytes = new TextEncoder().encode(input);
    const buf = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Synchronous fallback FNV-1a 64-bit style hex if subtle is unavailable
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i++) {
    const c = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193);
    h2 = Math.imul(h2 ^ (c + i), 0x85ebca6b);
  }
  return `${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
}

export function getSessionKey(templateId: string): string {
  return `th_ecom_session_${templateId}`;
}

export function readSession(templateId: string): EcomSession | null {
  try {
    const raw = localStorage.getItem(getSessionKey(templateId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as EcomSession;
    if (!parsed || !parsed.email || !parsed.role) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeSession(templateId: string, session: EcomSession | null): void {
  try {
    if (!session) {
      localStorage.removeItem(getSessionKey(templateId));
    } else {
      localStorage.setItem(getSessionKey(templateId), JSON.stringify(session));
    }
  } catch {}
}

/**
 * Simulated server-side RBAC check enforced on every panel route and mutation.
 */
export function canAccessPanel(session: EcomSession | null, page: EcomPageId): { ok: boolean; reason?: string } {
  if (page !== 'user' && page !== 'staff' && page !== 'admin') return { ok: true };
  if (!session) {
    return { ok: false, reason: 'Authentication required. Please sign in to access your panel.' };
  }
  if (page === 'user' && session.role !== 'customer' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Customer account required for User Panel.' };
  }
  if (page === 'staff' && session.role !== 'staff' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Staff or Admin role required for Staff Operations Panel.' };
  }
  if (page === 'admin' && session.role !== 'admin') {
    return { ok: false, reason: '403 Forbidden: Admin role required. Staff and Customers cannot access Admin settings or roles.' };
  }
  return { ok: true };
}

export function assertMutationRole(session: EcomSession | null, allowed: EcomRole[], actionName: string): void {
  if (!session || !allowed.includes(session.role)) {
    throw new Error(`403 Forbidden: Role "${session?.role ?? 'guest'}" cannot perform "${actionName}".`);
  }
}

export async function authenticateDemoUser(
  state: EcomSharedState,
  email: string,
  password: string,
): Promise<{ ok: true; session: EcomSession } | { ok: false; error: string }> {
  const normEmail = email.trim().toLowerCase();
  if (!normEmail || !password) {
    return { ok: false, error: 'Email and password are required.' };
  }
  const account = state.accounts.find((a) => a.email.toLowerCase() === normEmail);
  if (!account) {
    return { ok: false, error: 'No account found for that email address.' };
  }
  if (!account.active) {
    return { ok: false, error: 'This account has been deactivated by an administrator.' };
  }
  const candidateHash = await hashPasswordSalted(password, account.salt);
  if (candidateHash !== account.passwordHash) {
    return { ok: false, error: 'Incorrect password. Please check your credentials and try again.' };
  }
  return {
    ok: true,
    session: {
      email: account.email,
      name: account.name,
      role: account.role,
      issuedAt: new Date().toISOString(),
    },
  };
}

export async function registerCustomerAccount(
  state: EcomSharedState,
  name: string,
  email: string,
  password: string,
): Promise<{ ok: true; account: EcomAccountRecord; session: EcomSession } | { ok: false; error: string }> {
  const cleanName = name.trim();
  const normEmail = email.trim().toLowerCase();
  if (cleanName.length < 2) return { ok: false, error: 'Please enter your full name (min 2 characters).' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normEmail)) return { ok: false, error: 'Please enter a valid email address.' };
  if (password.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' };
  if (state.accounts.some((a) => a.email.toLowerCase() === normEmail)) {
    return { ok: false, error: 'An account with this email already exists. Please sign in.' };
  }
  const salt = `s_${Math.random().toString(36).slice(2, 10)}`;
  const passwordHash = await hashPasswordSalted(password, salt);
  // Public sign-up strictly assigns 'customer' role only
  const account: EcomAccountRecord = {
    id: `USR-${Date.now()}`,
    name: cleanName,
    email: normEmail,
    role: 'customer',
    salt,
    passwordHash,
    active: true,
    addresses: ['42 Demo Boulevard, Suite 4B, Bengaluru 560001'],
  };
  return {
    ok: true,
    account,
    session: {
      email: account.email,
      name: account.name,
      role: 'customer',
      issuedAt: new Date().toISOString(),
    },
  };
}
