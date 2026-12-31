import { hashRePassword } from './reAuthService';
import { ReSharedState, ReTemplateConfig } from './reTypes';

export const DEMO_RE_ACCOUNTS = [
  { role: 'customer' as const, label: 'Buyer / Tenant (User)', email: 'user@demo.realty', password: 'UserRealty!1', name: 'Rohan Kapoor (Sample Buyer)' },
  { role: 'agent' as const, label: 'Property Agent', email: 'agent@demo.realty', password: 'AgentRealty!1', name: 'Ananya Verma (Sample Agent)' },
  { role: 'admin' as const, label: 'Portal Admin', email: 'admin@demo.realty', password: 'AdminRealty!1', name: 'Siddharth Rao (Portal Admin)' },
];

export function getReSharedKey(templateId: string): string {
  return `th_re_shared_${templateId}`;
}

export async function createInitialReState(cfg: ReTemplateConfig): Promise<ReSharedState> {
  const accounts = await Promise.all(
    DEMO_RE_ACCOUNTS.map(async (d, i) => {
      const salt = `re_demo_${i + 1}`;
      const passwordHash = await hashRePassword(d.password, salt);
      return {
        id: `RE-ACC-${i + 1}`,
        name: d.name,
        email: d.email,
        role: d.role,
        salt,
        passwordHash,
        active: true,
      };
    }),
  );

  const p0 = cfg.properties[0];

  return {
    properties: cfg.properties.map((p) => ({ ...p })),
    enquiries: [
      {
        id: 'ENQ-301',
        propertyId: p0.id,
        propertyTitle: p0.title,
        customerEmail: 'user@demo.realty',
        customerName: 'Rohan Kapoor (Sample Buyer)',
        message: 'Is weekend private walkthrough available? (Sample Enquiry)',
        status: 'New',
        createdAt: '2026-12-27',
      },
    ],
    visits: [
      {
        id: 'VST-201',
        propertyId: p0.id,
        propertyTitle: p0.title,
        customerEmail: 'user@demo.realty',
        customerName: 'Rohan Kapoor (Sample Buyer)',
        date: '2027-01-05',
        slot: '11:00 AM',
        status: 'Scheduled',
      },
    ],
    accounts,
  };
}

export function loadReSharedSync(cfg: ReTemplateConfig): ReSharedState | null {
  try {
    const raw = localStorage.getItem(getReSharedKey(cfg.id));
    return raw ? (JSON.parse(raw) as ReSharedState) : null;
  } catch {
    return null;
  }
}

export function saveReShared(templateId: string, state: ReSharedState): void {
  try {
    localStorage.setItem(getReSharedKey(templateId), JSON.stringify(state));
  } catch {}
}
