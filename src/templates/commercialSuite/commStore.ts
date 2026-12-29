import { hashCommPassword } from './commAuthService';
import { CommSharedState, CommTemplateConfig } from './commTypes';

export const DEMO_COMM_ACCOUNTS = [
  { role: 'tenant' as const, label: 'Commercial Tenant', email: 'tenant@demo.comm', password: 'TenantComm!1', name: 'Aarav Patel (Sample Tenant)' },
  { role: 'owner' as const, label: 'Property Owner', email: 'owner@demo.comm', password: 'OwnerComm!1', name: 'Devika Rao (Asset Owner)' },
  { role: 'agent' as const, label: 'Leasing Agent', email: 'agent@demo.comm', password: 'AgentComm!1', name: 'Rohan Nair (Leasing Agent)' },
  { role: 'admin' as const, label: 'Portal Admin', email: 'admin@demo.comm', password: 'AdminComm!1', name: 'Kavita Shah (Portal Admin)' },
];

export function getCommSharedKey(templateId: string): string {
  return `th_comm_shared_${templateId}`;
}

export async function createInitialCommState(cfg: CommTemplateConfig): Promise<CommSharedState> {
  const accounts = await Promise.all(
    DEMO_COMM_ACCOUNTS.map(async (d, idx) => {
      const salt = `comm_demo_${idx + 1}`;
      const passwordHash = await hashCommPassword(d.password, salt);
      return { id: `CM-A-${idx + 1}`, name: d.name, email: d.email, role: d.role, salt, passwordHash, active: true };
    }),
  );

  const s0 = cfg.spaces[0];

  return {
    spaces: cfg.spaces.map((s) => ({ ...s })),
    bookings: [
      {
        id: 'CBK-101',
        spaceId: s0.id,
        spaceTitle: s0.title,
        tenantEmail: 'tenant@demo.comm',
        tenantName: 'Aarav Patel (Sample Tenant)',
        startDate: '2027-02-01',
        totalEstimate: s0.price + s0.maintenance,
        status: 'Approved',
        createdAt: '2026-12-28',
      },
    ],
    visits: [
      { id: 'CV-101', spaceId: s0.id, spaceTitle: s0.title, visitorEmail: 'tenant@demo.comm', visitorName: 'Aarav Patel (Sample Tenant)', date: '2027-01-12', slot: '11:00 AM', status: 'Scheduled' },
    ],
    invoices: [
      { id: 'CINV-201', tenantEmail: 'tenant@demo.comm', spaceTitle: s0.title, label: 'January 2027 Lease + CAM (Demo)', amount: s0.price + s0.maintenance, status: 'Due' },
    ],
    coworkSlots: [
      { unit: 'Meeting Pod A (12-Seat)', date: '2027-01-15', slot: '10:00 AM – 12:00 PM', userName: 'Sample Team Hold' },
    ],
    eventSlots: [
      { hall: 'Main Atrium Hall', date: '2027-01-20', startHour: 10, hours: 4, hostName: 'Sample Launch Hold' },
    ],
    accounts,
  };
}

export function loadCommSharedSync(cfg: CommTemplateConfig): CommSharedState | null {
  try {
    const raw = localStorage.getItem(getCommSharedKey(cfg.id));
    return raw ? (JSON.parse(raw) as CommSharedState) : null;
  } catch {
    return null;
  }
}

export function saveCommShared(templateId: string, state: CommSharedState): void {
  try {
    localStorage.setItem(getCommSharedKey(templateId), JSON.stringify(state));
  } catch {}
}
