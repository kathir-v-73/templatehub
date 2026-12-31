import React, { useState } from 'react';
import { BldSession, assertBldRole, authenticateBldUser, registerBldCustomer } from './bldAuthService';
import { DEMO_BLD_ACCOUNTS } from './bldStore';
import { BldPageId, BldRole, BldSharedState, BldTemplateConfig } from './bldTypes';

interface AuthProps {
  cfg: BldTemplateConfig;
  state: BldSharedState;
  onUpdateState: (next: BldSharedState) => void;
  onLoginSuccess: (sess: BldSession) => void;
  onNavigate: (page: BldPageId) => void;
}

export const BldAuthScreen: React.FC<AuthProps> = ({ cfg, state, onUpdateState, onLoginSuccess, onNavigate }) => {
  const [mode, setMode] = useState<'signin' | 'signup' | 'forgot'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setErr(null);
    setInfo(null);
    if (mode === 'forgot') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setErr('Enter valid email.');
      setInfo(`Demo Reset Link Sent to ${email.trim()}.`);
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 120));
    try {
      if (mode === 'signin') {
        const res = await authenticateBldUser(state, email, password);
        if (!res.ok) setErr(res.error);
        else onLoginSuccess(res.session);
      } else {
        const res = await registerBldCustomer(state, name, email, password);
        if (!res.ok) setErr(res.error);
        else {
          onUpdateState({ ...state, accounts: [...state.accounts, res.account] });
          onLoginSuccess(res.session);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 520, margin: '0 auto', background: cfg.theme.surface, border: `1px solid ${cfg.theme.border}`, borderRadius: cfg.theme.radius, padding: 24 }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {(['signin', 'signup', 'forgot'] as const).map((m) => (
          <button key={m} type="button" className="bld-btn" onClick={() => { setMode(m); setErr(null); setInfo(null); }} style={{ flex: 1, background: mode === m ? cfg.theme.primary : cfg.theme.surfaceAlt, color: mode === m ? '#FFFFFF' : cfg.theme.text, borderRadius: 8 }}>
            {m === 'signin' ? 'Sign In' : m === 'signup' ? 'Sign Up' : 'Forgot'}
          </button>
        ))}
      </div>
      <h1 style={{ fontFamily: cfg.theme.headingFont, margin: '0 0 8px', fontSize: 24 }}>{cfg.brandName} Portal</h1>
      <p style={{ fontSize: 13, color: cfg.theme.muted, margin: '0 0 14px' }}>Demo Auth Mode (salted SHA-256). Public sign-up creates Homebuyer (Customer) accounts only.</p>
      {err && <div role="alert" style={{ padding: 10, marginBottom: 12, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontWeight: 600 }}>{err}</div>}
      {info && <div role="status" style={{ padding: 10, marginBottom: 12, borderRadius: 8, background: '#DCFCE7', color: '#166534', fontWeight: 600 }}>{info}</div>}

      <form onSubmit={onSubmit} noValidate style={{ display: 'grid', gap: 12 }}>
        {mode === 'signup' && <input type="text" className="bld-input" placeholder="Full Name *" value={name} onChange={(e) => setName(e.target.value)} style={{ border: `1px solid ${cfg.theme.border}` }} />}
        <input type="email" className="bld-input" placeholder="Email Address *" value={email} onChange={(e) => setEmail(e.target.value)} style={{ border: `1px solid ${cfg.theme.border}` }} />
        {mode !== 'forgot' && (
          <div style={{ display: 'flex', gap: 8 }}>
            <input type={showPwd ? 'text' : 'password'} className="bld-input" placeholder="Password *" value={password} onChange={(e) => setPassword(e.target.value)} style={{ border: `1px solid ${cfg.theme.border}` }} />
            <button type="button" className="bld-btn" onClick={() => setShowPwd((v) => !v)} style={{ border: `1px solid ${cfg.theme.border}`, background: cfg.theme.surfaceAlt, color: cfg.theme.text, borderRadius: 8 }}>{showPwd ? 'Hide' : 'Show'}</button>
          </div>
        )}
        <button type="submit" disabled={loading} className="bld-btn" style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>
          {loading ? 'Verifying...' : mode === 'signin' ? 'Sign In' : mode === 'signup' ? 'Create Buyer Account' : 'Send Reset Link (Demo)'}
        </button>
      </form>

      <div style={{ marginTop: 18, padding: 12, borderRadius: 8, background: cfg.theme.surfaceAlt, display: 'grid', gap: 8 }}>
        <strong style={{ fontSize: 13 }}>Demo Accounts (Click to Fill):</strong>
        {DEMO_BLD_ACCOUNTS.map((d) => (
          <button key={d.role} type="button" className="bld-btn" onClick={() => { setMode('signin'); setEmail(d.email); setPassword(d.password); setErr(null); }} style={{ justifyContent: 'space-between', background: cfg.theme.surface, color: cfg.theme.text, border: `1px solid ${cfg.theme.border}`, borderRadius: 8, fontSize: 13 }}>
            <span><strong>{d.label}</strong> ({d.email})</span><span>{d.password}</span>
          </button>
        ))}
      </div>
      <button type="button" className="bld-btn" onClick={() => onNavigate('home')} style={{ width: '100%', marginTop: 10, background: 'transparent', color: cfg.theme.muted }}>← Back to Home</button>
    </div>
  );
};

interface PanelProps {
  cfg: BldTemplateConfig;
  session: BldSession;
  state: BldSharedState;
  panelRole: BldRole;
  onUpdateState: (next: BldSharedState) => void;
  onSignOut: () => void;
  onToast: (msg: string) => void;
}

export const BldRolePanels: React.FC<PanelProps> = ({ cfg, session, state, panelRole, onUpdateState, onSignOut, onToast }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [tab, setTab] = useState<string>(panelRole === 'customer' ? 'booking' : panelRole === 'staff' ? 'leads' : 'projects');
  const [milestoneText, setMilestoneText] = useState('Slab 18 Casting Complete');
  const [milestonePct, setMilestonePct] = useState('72');

  const navButtons =
    panelRole === 'customer'
      ? [
          { id: 'booking', label: 'My Booking & Payments' },
          { id: 'docs', label: 'Documents (Demo)' },
          { id: 'progress', label: 'Progress Updates' },
        ]
      : panelRole === 'staff'
      ? [
          { id: 'leads', label: 'Customer Leads' },
          { id: 'visits', label: 'Site Visits' },
          { id: 'uploads', label: 'Progress Photo Upload' },
        ]
      : [
          { id: 'projects', label: 'Projects & Units' },
          { id: 'customers', label: 'Customers' },
          { id: 'staff', label: 'Staff & Roles' },
          { id: 'reports', label: 'Reports' },
        ];

  const sidebar = (
    <div style={{ background: cfg.theme.surface, border: `1px solid ${cfg.theme.border}`, borderRadius: cfg.theme.radius, padding: 14, display: 'grid', gap: 6 }}>
      <div style={{ paddingBottom: 8, borderBottom: `1px solid ${cfg.theme.border}` }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: cfg.theme.primary, textTransform: 'uppercase' }}>{panelRole} Panel</div>
        <div style={{ fontWeight: 700, fontSize: 14 }}>{session.name}</div>
      </div>
      {navButtons.map((b) => (
        <button key={b.id} type="button" className="bld-btn" onClick={() => { setTab(b.id); setDrawerOpen(false); }} style={{ justifyContent: 'flex-start', background: tab === b.id ? cfg.theme.primary : 'transparent', color: tab === b.id ? '#FFFFFF' : cfg.theme.text, borderRadius: 8 }}>
          {b.label}
        </button>
      ))}
      <button type="button" className="bld-btn" onClick={onSignOut} style={{ background: '#FEE2E2', color: '#991B1B', borderRadius: 8, marginTop: 6 }}>Sign Out</button>
    </div>
  );

  const myBookings = state.bookings.filter((b) => b.customerEmail.toLowerCase() === session.email.toLowerCase());

  return (
    <div className="bld-panel-shell">
      <div className="bld-panel-mobile-bar">
        <button type="button" className="bld-btn" onClick={() => setDrawerOpen(true)} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>☰ {panelRole.toUpperCase()} Menu</button>
        <button type="button" className="bld-btn" onClick={onSignOut} style={{ background: '#FEE2E2', color: '#991B1B', borderRadius: 8 }}>Sign Out</button>
      </div>
      {drawerOpen && (
        <div className="bld-sheet-backdrop" onClick={() => setDrawerOpen(false)}>
          <div className="bld-sheet-card" style={{ background: cfg.theme.bg }} onClick={(e) => e.stopPropagation()}>{sidebar}</div>
        </div>
      )}
      <aside className="bld-panel-sidebar">{sidebar}</aside>

      <div style={{ background: cfg.theme.surface, border: `1px solid ${cfg.theme.border}`, borderRadius: cfg.theme.radius, padding: 20, display: 'grid', gap: 14 }}>
        {panelRole === 'customer' && tab === 'booking' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>My Unit Booking &amp; Payment Schedule (Demo)</h2>
            {myBookings.length === 0 ? <p>No unit bookings recorded for {session.email} yet.</p> : myBookings.map((b) => (
              <div key={b.id} style={{ padding: 14, borderRadius: 10, border: `1px solid ${cfg.theme.border}`, display: 'grid', gap: 6 }}>
                <strong>{b.projectName} · {b.unitLabel}</strong>
                <div>Paid: {b.milestonePaid}</div>
                <div style={{ color: cfg.theme.primary, fontWeight: 700 }}>Next Due: {b.nextDue}</div>
              </div>
            ))}
          </>
        )}

        {panelRole === 'customer' && tab === 'docs' && (
          <div>
            <h2 style={{ marginTop: 0, fontFamily: cfg.theme.headingFont }}>Allotment &amp; RERA Sample Documents</h2>
            <p style={{ color: cfg.theme.muted }}>Demo Only — Do not upload real Aadhaar, PAN, or property deed PDFs.</p>
            <button type="button" className="bld-btn" onClick={() => onToast('Downloaded Sample Allotment Summary (Demo).')} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Download Sample Allotment Letter</button>
          </div>
        )}

        {panelRole === 'customer' && tab === 'progress' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Site Progress Updates</h2>
            {state.progressLogs.map((l) => (
              <div key={l.id} style={{ padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                <strong>{l.projectName}</strong> — {l.milestone} ({l.pct}%) · {l.updatedAt}
              </div>
            ))}
          </>
        )}

        {panelRole === 'staff' && tab === 'leads' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Enquiry &amp; Callback Leads ({state.leads.length})</h2>
            {state.leads.map((ld) => (
              <div key={ld.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
                <div><strong>{ld.name}</strong> ({ld.email}) · {ld.projectInterest} · <strong>{ld.status}</strong></div>
                <button type="button" className="bld-btn" onClick={() => { assertBldRole(session, ['staff', 'admin'], 'markLeadContacted'); onUpdateState({ ...state, leads: state.leads.map((x) => (x.id === ld.id ? { ...x, status: 'Contacted' } : x)) }); onToast('Lead marked Contacted.'); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Mark Contacted</button>
              </div>
            ))}
          </>
        )}

        {panelRole === 'staff' && tab === 'visits' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Scheduled Site Visits ({state.visits.length})</h2>
            {state.visits.map((v) => (
              <div key={v.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
                <div><strong>{v.projectName}</strong> · {v.customerName} · {v.date} ({v.slot}) · <strong>{v.status}</strong></div>
                <button type="button" className="bld-btn" onClick={() => { assertBldRole(session, ['staff', 'admin'], 'completeVisit'); onUpdateState({ ...state, visits: state.visits.map((x) => (x.id === v.id ? { ...x, status: 'Completed' } : x)) }); onToast('Site visit completed.'); }} style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Complete</button>
              </div>
            ))}
          </>
        )}

        {panelRole === 'staff' && tab === 'uploads' && (
          <div style={{ display: 'grid', gap: 12 }}>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Simulated Construction Progress Photo Upload</h2>
            <input type="text" className="bld-input" value={milestoneText} onChange={(e) => setMilestoneText(e.target.value)} placeholder="Milestone description *" style={{ border: `1px solid ${cfg.theme.border}` }} />
            <input type="number" className="bld-input" value={milestonePct} onChange={(e) => setMilestonePct(e.target.value)} placeholder="Completion %" style={{ border: `1px solid ${cfg.theme.border}` }} />
            <button
              type="button"
              className="bld-btn"
              onClick={() => {
                assertBldRole(session, ['staff', 'admin'], 'uploadProgress');
                const p0 = state.projects[0];
                const nextLog = { id: `PRG-${Date.now()}`, projectId: p0.id, projectName: p0.name, milestone: milestoneText.trim() || 'Site Milestone', pct: Math.min(100, Math.max(0, Number(milestonePct) || 50)), photoLabel: 'Simulated Drone Photo Attached', updatedAt: new Date().toISOString().slice(0, 10) };
                onUpdateState({ ...state, progressLogs: [nextLog, ...state.progressLogs] });
                onToast('Simulated progress photo & milestone published!');
              }}
              style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}
            >
              Simulate Progress Photo Upload
            </button>
          </div>
        )}

        {panelRole === 'admin' && tab === 'projects' && (
          <>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Projects &amp; Unit Availability (Admin Only)</h2>
            {state.projects.map((p) => (
              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
                <div><strong>{p.name}</strong> ({p.phaseStatus}) · RERA: {p.reraApprovalNo} · Units: <strong>{p.unitsAvailable}</strong></div>
                <button
                  type="button"
                  className="bld-btn"
                  onClick={() => {
                    assertBldRole(session, ['admin'], 'adjustUnits');
                    onUpdateState({ ...state, projects: state.projects.map((x) => (x.id === p.id ? { ...x, unitsAvailable: Math.max(0, x.unitsAvailable - 1) } : x)) });
                    onToast(`Updated inventory for ${p.name}.`);
                  }}
                  style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}
                >
                  Mark 1 Unit Booked
                </button>
              </div>
            ))}
          </>
        )}

        {panelRole === 'admin' && tab === 'customers' && (
          <div>
            <h2 style={{ marginTop: 0, fontFamily: cfg.theme.headingFont }}>Customer Directory</h2>
            {state.accounts.filter((a) => a.role === 'customer').map((c) => <div key={c.id} style={{ padding: 10, borderBottom: `1px solid ${cfg.theme.border}` }}><strong>{c.name}</strong> · {c.email}</div>)}
          </div>
        )}

        {panelRole === 'admin' && tab === 'staff' && (
          <div style={{ display: 'grid', gap: 10 }}>
            <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Staff &amp; Role Management</h2>
            {state.accounts.map((a) => (
              <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 10, borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}>
                <span><strong>{a.name}</strong> ({a.email})</span>
                <select aria-label={`Role for ${a.email}`} className="bld-select" style={{ width: 140, border: `1px solid ${cfg.theme.border}` }} value={a.role} onChange={(e) => { assertBldRole(session, ['admin'], 'changeRole'); onUpdateState({ ...state, accounts: state.accounts.map((x) => (x.id === a.id ? { ...x, role: e.target.value as BldRole } : x)) }); onToast(`Updated role for ${a.email}.`); }}>
                  <option value="customer">customer</option><option value="staff">staff</option><option value="admin">admin</option>
                </select>
              </div>
            ))}
          </div>
        )}

        {panelRole === 'admin' && tab === 'reports' && (
          <div>
            <h2 style={{ marginTop: 0, fontFamily: cfg.theme.headingFont }}>Developer Reports</h2>
            <p>Projects: {state.projects.length} · Leads: {state.leads.length} · Visits: {state.visits.length}</p>
            <button
              type="button"
              className="bld-btn"
              onClick={() => {
                const txt = `${cfg.brandName} Developer Report\nProjects: ${state.projects.length}\nLeads: ${state.leads.length}\nVisits: ${state.visits.length}\n`;
                const blob = new Blob([txt], { type: 'text/plain' });
                const u = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = u;
                a.download = `${cfg.id}-report.txt`;
                a.click();
                URL.revokeObjectURL(u);
                onToast('Downloaded sample developer report.');
              }}
              style={{ background: cfg.theme.primary, color: '#FFFFFF', borderRadius: 8 }}
            >
              Download Report (.txt)
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
