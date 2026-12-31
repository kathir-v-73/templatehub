import { hashIntPassword } from './intAuthService';
import { IntSharedState, IntTemplateConfig } from './intTypes';

export const DEMO_INT_ACCOUNTS = [
  { role: 'client' as const, label: 'Client', email: 'client@demo.interiors', password: 'ClientInt!1', name: 'Ananya Sen (Sample Client)' },
  { role: 'designer' as const, label: 'Interior Designer', email: 'designer@demo.interiors', password: 'DesignerInt!1', name: 'Kabir Mehta (Lead Designer)' },
  { role: 'admin' as const, label: 'Studio Admin', email: 'admin@demo.interiors', password: 'AdminInt!1', name: 'Nandini Rao (Studio Admin)' },
];

export function getIntSharedKey(templateId: string): string {
  return `th_int_shared_${templateId}`;
}

export async function createInitialIntState(cfg: IntTemplateConfig): Promise<IntSharedState> {
  const accounts = await Promise.all(
    DEMO_INT_ACCOUNTS.map(async (d, idx) => {
      const salt = `int_demo_${idx + 1}`;
      const passwordHash = await hashIntPassword(d.password, salt);
      return { id: `INT-A-${idx + 1}`, name: d.name, email: d.email, role: d.role, salt, passwordHash, active: true };
    }),
  );

  const p0 = cfg.projects[0];

  return {
    projects: cfg.projects.map((p) => ({ ...p })),
    quotations: [
      {
        id: 'QT-INT-101',
        clientEmail: 'client@demo.interiors',
        clientName: 'Ananya Sen (Sample Client)',
        title: `${p0.title} — Concept Scope`,
        estimatedAmount: p0.budget,
        status: 'Quotation Draft',
        createdAt: '2026-12-28',
      },
    ],
    // Empty until the client approves a quotation! (A quotation never records a received amount.)
    payments: [],
    leads: [
      { id: 'INQ-201', name: 'Ananya Sen (Sample)', email: 'client@demo.interiors', roomScope: p0.room, floorPlanFile: 'sample-2bhk-plan.pdf (Simulated)', status: 'New', createdAt: '2026-12-28' },
    ],
    updates: [
      { id: 'UP-1', projectTitle: p0.title, stage: '3D Concept Render & Material Board', pct: 25, conceptNote: 'Design concept only (not completed site work)', updatedAt: '2026-12-28' },
    ],
    packages: cfg.packages.map((pk) => ({ ...pk })),
    accounts,
  };
}

export function loadIntSharedSync(cfg: IntTemplateConfig): IntSharedState | null {
  try {
    const raw = localStorage.getItem(getIntSharedKey(cfg.id));
    return raw ? (JSON.parse(raw) as IntSharedState) : null;
  } catch {
    return null;
  }
}

export function saveIntShared(templateId: string, state: IntSharedState): void {
  try {
    localStorage.setItem(getIntSharedKey(templateId), JSON.stringify(state));
  } catch {}
}
