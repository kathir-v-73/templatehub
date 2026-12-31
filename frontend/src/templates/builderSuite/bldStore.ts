import { hashBldPassword } from './bldAuthService';
import { BldSharedState, BldTemplateConfig } from './bldTypes';

export const DEMO_BLD_ACCOUNTS = [
  { role: 'customer' as const, label: 'Homebuyer (Customer)', email: 'buyer@demo.builder', password: 'BuyerBuild!1', name: 'Karan Malhotra (Sample Buyer)' },
  { role: 'staff' as const, label: 'Site Staff / Sales', email: 'staff@demo.builder', password: 'StaffBuild!1', name: 'Neha Joshi (Site Engineer)' },
  { role: 'admin' as const, label: 'Developer Admin', email: 'admin@demo.builder', password: 'AdminBuild!1', name: 'Rajiv Menon (Director)' },
];

export function getBldSharedKey(templateId: string): string {
  return `th_bld_shared_${templateId}`;
}

export async function createInitialBldState(cfg: BldTemplateConfig): Promise<BldSharedState> {
  const accounts = await Promise.all(
    DEMO_BLD_ACCOUNTS.map(async (d, idx) => {
      const salt = `bld_demo_${idx + 1}`;
      const passwordHash = await hashBldPassword(d.password, salt);
      return { id: `BLD-A-${idx + 1}`, name: d.name, email: d.email, role: d.role, salt, passwordHash, active: true };
    }),
  );

  const p0 = cfg.projects[0];

  return {
    projects: cfg.projects.map((p) => ({ ...p })),
    leads: [
      { id: 'LD-101', name: 'Karan Malhotra (Sample)', email: 'buyer@demo.builder', projectInterest: p0.name, type: 'Enquiry', status: 'New', createdAt: '2026-12-28' },
    ],
    visits: [
      { id: 'BV-201', projectId: p0.id, projectName: p0.name, customerEmail: 'buyer@demo.builder', customerName: 'Karan Malhotra (Sample)', date: '2027-01-12', slot: '11:00 AM', status: 'Scheduled' },
    ],
    progressLogs: [
      { id: 'PRG-1', projectId: p0.id, projectName: p0.name, milestone: 'Superstructure & Facade Glazing', pct: p0.completionPct, photoLabel: 'Site Inspection Milestone (Demo)', updatedAt: '2026-12-27' },
    ],
    accounts,
    bookings: [
      { id: 'BK-901', customerEmail: 'buyer@demo.builder', unitLabel: 'Tower A · Floor 14 · Unit 1402', projectName: p0.name, milestonePaid: '₹24,00,000 (Demo Booking + Plinth)', nextDue: '₹12,00,000 on Slab 15 (Simulated)' },
    ],
  };
}

export function loadBldSharedSync(cfg: BldTemplateConfig): BldSharedState | null {
  try {
    const raw = localStorage.getItem(getBldSharedKey(cfg.id));
    return raw ? (JSON.parse(raw) as BldSharedState) : null;
  } catch {
    return null;
  }
}

export function saveBldShared(templateId: string, state: BldSharedState): void {
  try {
    localStorage.setItem(getBldSharedKey(templateId), JSON.stringify(state));
  } catch {}
}
