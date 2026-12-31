import { hashRntPassword } from './rntAuthService';
import { RntSharedState, RntTemplateConfig } from './rntTypes';

export const DEMO_RNT_ACCOUNTS = [
  { role: 'tenant' as const, label: 'Tenant', email: 'tenant@demo.rent', password: 'TenantRent!1', name: 'Meera Nair (Sample Tenant)' },
  { role: 'owner' as const, label: 'Property Owner', email: 'owner@demo.rent', password: 'OwnerRent!1', name: 'Arjun Verma (Sample Owner)' },
  { role: 'staff' as const, label: 'Operations Staff', email: 'staff@demo.rent', password: 'StaffRent!1', name: 'Ravi Kumar (Field Staff)' },
  { role: 'admin' as const, label: 'Portal Admin', email: 'admin@demo.rent', password: 'AdminRent!1', name: 'Priya Menon (Portal Admin)' },
];

export function getRntSharedKey(templateId: string): string {
  return `th_rnt_shared_${templateId}`;
}

export async function createInitialRntState(cfg: RntTemplateConfig): Promise<RntSharedState> {
  const accounts = await Promise.all(
    DEMO_RNT_ACCOUNTS.map(async (d, idx) => {
      const salt = `rnt_demo_${idx + 1}`;
      const passwordHash = await hashRntPassword(d.password, salt);
      return { id: `RNT-A-${idx + 1}`, name: d.name, email: d.email, role: d.role, salt, passwordHash, active: true };
    }),
  );

  const p0 = cfg.properties[0];
  const monthlyTotal = p0.monthlyRent + p0.maintenanceFee + p0.utilityEstimate;

  return {
    properties: cfg.properties.map((p) => ({ ...p })),
    applications: [
      {
        id: 'APP-401',
        propertyId: p0.id,
        propertyTitle: p0.title,
        tenantEmail: 'tenant@demo.rent',
        tenantName: 'Meera Nair (Sample Tenant)',
        moveInDate: '2027-01-05',
        monthlyTotal,
        initialMoveInTotal: monthlyTotal + p0.deposit,
        status: 'Approved',
        createdAt: '2026-12-26',
      },
    ],
    rentDues: [
      {
        id: 'DUE-JAN-27',
        tenantEmail: 'tenant@demo.rent',
        propertyTitle: p0.title,
        monthLabel: 'January 2027 (Rent + Maint + Util)',
        amount: monthlyTotal,
        status: 'Due',
      },
    ],
    maintenance: [
      {
        id: 'MNT-201',
        tenantEmail: 'tenant@demo.rent',
        propertyTitle: p0.title,
        issue: 'Kitchen sink tap washer drip (Sample)',
        status: 'Open',
        createdAt: '2026-12-28',
      },
    ],
    visits: [
      {
        id: 'RV-101',
        propertyId: p0.id,
        propertyTitle: p0.title,
        visitorEmail: 'tenant@demo.rent',
        visitorName: 'Meera Nair (Sample Tenant)',
        date: '2027-01-10',
        slot: '11:00 AM',
        status: 'Scheduled',
      },
    ],
    disputes: [
      {
        id: 'DSP-101',
        partyEmail: 'tenant@demo.rent',
        subject: 'Sample deposit deduction clarification (Demo)',
        status: 'Open',
      },
    ],
    vacationBookings: [
      { propertyId: p0.id, startDate: '2027-01-10', endDate: '2027-01-14', guestName: 'Sample Guest Hold' },
    ],
    accounts,
  };
}

export function loadRntSharedSync(cfg: RntTemplateConfig): RntSharedState | null {
  try {
    const raw = localStorage.getItem(getRntSharedKey(cfg.id));
    return raw ? (JSON.parse(raw) as RntSharedState) : null;
  } catch {
    return null;
  }
}

export function saveRntShared(templateId: string, state: RntSharedState): void {
  try {
    localStorage.setItem(getRntSharedKey(templateId), JSON.stringify(state));
  } catch {}
}
